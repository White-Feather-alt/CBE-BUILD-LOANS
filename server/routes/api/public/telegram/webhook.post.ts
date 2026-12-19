import {
  defineEventHandler,
  getHeader,
  readBody,
  setResponseStatus,
  type H3Event,
} from "h3";
import { getSupabaseAdmin } from "../../../../../src/lib/supabase";
import { decisionPatch, SHORT_CODE_TO_STAGE } from "../../../../../src/lib/stage";
import {
  getConfiguredAdminChatIds,
  syncApplicationToTelegram,
  tgCall,
  verifyTelegramSecret,
} from "../../../../../src/lib/telegram.server";

const AUTHORIZED_TELEGRAM_ADMIN_ID = 8903376324;

async function readWebhookPayload(event: H3Event): Promise<{
  secretHeader: string | null;
  update: any;
}> {
  const maybeReq = (event as { req?: Request }).req;
  if (maybeReq && typeof maybeReq.json === "function") {
    const secretHeader = maybeReq.headers.get("X-Telegram-Bot-Api-Secret-Token");
    const update = await maybeReq.json();
    return { secretHeader, update };
  }

  const secretHeader = getHeader(event, "X-Telegram-Bot-Api-Secret-Token") ?? null;
  const update = await readBody(event);
  return { secretHeader, update };
}

function isAllowlistedAdminId(userId: unknown): boolean {
  const num = Number(userId);
  if (Number.isFinite(num) && num === AUTHORIZED_TELEGRAM_ADMIN_ID) {
    return true;
  }
  const str = String(userId ?? "").trim();
  return Boolean(str) && getConfiguredAdminChatIds().includes(str);
}

async function resolveAdmin(
  supabase: ReturnType<typeof getSupabaseAdmin>,
  userId: number,
  chatId?: string | number
) {
  const { data: admin } = await supabase
    .from("telegram_admins")
    .select("*")
    .eq("telegram_user_id", userId)
    .eq("is_active", true)
    .maybeSingle();

  if (admin) return admin;

  if (isAllowlistedAdminId(userId)) {
    const resolvedChatId = chatId != null ? String(chatId) : String(userId);
    const { data: upserted } = await supabase
      .from("telegram_admins")
      .upsert(
        {
          telegram_user_id: userId,
          chat_id: resolvedChatId,
          display_name: "CBE Admin",
          is_active: true,
        },
        { onConflict: "telegram_user_id" }
      )
      .select()
      .maybeSingle();

    return (
      upserted ?? {
        id: userId,
        telegram_user_id: userId,
        chat_id: resolvedChatId,
        display_name: "CBE Admin",
        is_active: true,
      }
    );
  }

  return null;
}

export default defineEventHandler(async (event) => {
  const { secretHeader, update } = await readWebhookPayload(event);
  if (!verifyTelegramSecret(secretHeader)) {
    console.warn("[tg-webhook] rejected invalid secret header");
    setResponseStatus(event, 401);
    return "Unauthorized";
  }

  if (!update || typeof update !== "object") {
    return "OK";
  }

  const supabase = getSupabaseAdmin();

  const msgText = String(update.message?.text ?? "").trim();
  if (msgText.startsWith("/register") || msgText.startsWith("/start")) {
    const from = update.message.from;
    const chatId = update.message.chat.id;
    const admin = await resolveAdmin(supabase, Number(from.id), chatId);

    if (!admin) {
      await tgCall("sendMessage", {
        chat_id: chatId,
        text: "⛔ Unauthorized admin account.",
      });
      return "OK";
    }

    await supabase
      .from("telegram_admins")
      .update({
        chat_id: String(chatId),
        telegram_username: from.username ?? null,
        is_active: true,
      })
      .eq("telegram_user_id", Number(from.id));

    await tgCall("sendMessage", {
      chat_id: chatId,
      text: "✅ Your Telegram chat is authorized and linked to CBE LOANS CREDIT alerts.",
    });
    return "OK";
  }

  if (update.callback_query) {
    const cb = update.callback_query;
    const fromId = Number(cb.from?.id);
    const chatId = cb.message?.chat?.id ?? fromId;
    console.log("[tg-webhook] callback", { fromId, chatId, data: cb.data });

    const admin = await resolveAdmin(supabase, fromId, chatId);
    if (!admin) {
      await tgCall("answerCallbackQuery", {
        callback_query_id: cb.id,
        text: "Unauthorized admin",
        show_alert: true,
      });
      return "OK";
    }

    const [actCode, appId, stageCode] = String(cb.data || "").split(":");
    const action = actCode === "a" ? "approve" : actCode === "r" ? "reject" : null;
    const expectedStage = SHORT_CODE_TO_STAGE[stageCode];

    if (!action || !appId || !expectedStage) {
      await tgCall("answerCallbackQuery", {
        callback_query_id: cb.id,
        text: "Invalid action",
        show_alert: true,
      });
      return "OK";
    }

    const patch = decisionPatch(expectedStage, action);
    const { data: updated, error: updateError } = await supabase
      .from("applications")
      .update(patch)
      .eq("id", appId)
      .eq("current_stage", expectedStage)
      .select()
      .maybeSingle();

    if (updateError || !updated) {
      console.error("[tg-webhook] update failed or stale", { appId, expectedStage, updateError });
      await tgCall("answerCallbackQuery", {
        callback_query_id: cb.id,
        text: "This step was already decided",
        show_alert: true,
      });
      return "OK";
    }

    const adminName = admin.display_name || `Admin ${fromId}`;

    await supabase.from("telegram_audit_log").insert({
      application_id: appId,
      telegram_user_id: fromId,
      telegram_username: cb.from?.username ?? null,
      admin_name: adminName,
      stage: expectedStage,
      action,
      previous_status: expectedStage,
      new_status: updated.current_stage,
    });

    await tgCall("answerCallbackQuery", {
      callback_query_id: cb.id,
      text: action === "approve" ? "✅ Approved" : "❌ Rejected",
    });

    await syncApplicationToTelegram(
      updated,
      action === "approve"
        ? `✅ Approved by ${adminName}`
        : `❌ Rejected by ${adminName}`,
      false
    );
  }

  return "OK";
});