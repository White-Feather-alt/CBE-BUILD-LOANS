import { createAPIFileRoute } from "@tanstack/react-start/api";
import { getSupabaseAdmin } from "../../../../lib/supabase";
import { decisionPatch, SHORT_CODE_TO_STAGE } from "../../../../lib/stage";
import { syncApplicationToTelegram, tgCall, verifyTelegramSecret } from "../../../../lib/telegram.server";

export const APIRoute = createAPIFileRoute("/api/public/telegram/webhook")({
  POST: async ({ request }) => {
    const secretHeader = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
    if (!verifyTelegramSecret(secretHeader)) {
      return new Response("Unauthorized", { status: 401 });
    }

    const update = await request.json();
    const supabase = getSupabaseAdmin();

    // Handle /register command
    if (update.message?.text?.trim().startsWith("/register")) {
      const from = update.message.from;
      const chatId = update.message.chat.id;
      const { data: admin } = await supabase
        .from("telegram_admins")
        .select("*")
        .eq("telegram_user_id", from.id)
        .eq("is_active", true)
        .maybeSingle();

      if (admin) {
        await supabase
          .from("telegram_admins")
          .update({ chat_id: chatId, telegram_username: from.username ?? null })
          .eq("id", admin.id);
        await tgCall("sendMessage", {
          chat_id: chatId,
          text: "✅ Your Telegram chat is now linked to CBE LOANS CREDIT alerts."
        });
      }
      return new Response("OK");
    }

    // Handle inline button callback
    if (update.callback_query) {
      const cb = update.callback_query;
      const { data: admin } = await supabase
        .from("telegram_admins")
        .select("*")
        .eq("telegram_user_id", cb.from.id)
        .eq("is_active", true)
        .maybeSingle();

      if (!admin) {
        await tgCall("answerCallbackQuery", {
          callback_query_id: cb.id,
          text: "Unauthorized admin",
          show_alert: true
        });
        return new Response("OK");
      }

      const [actCode, appId, stageCode] = String(cb.data || "").split(":");
      const action = actCode === "a" ? "approve" : "reject";
      const expectedStage = SHORT_CODE_TO_STAGE[stageCode];

      if (!appId || !expectedStage) {
        await tgCall("answerCallbackQuery", { callback_query_id: cb.id, text: "Invalid action" });
        return new Response("OK");
      }

      const patch = decisionPatch(expectedStage, action);
      const { data: updated } = await supabase
        .from("applications")
        .update(patch)
        .eq("id", appId)
        .eq("current_stage", expectedStage)
        .select()
        .maybeSingle();

      if (!updated) {
        await tgCall("answerCallbackQuery", {
          callback_query_id: cb.id,
          text: "This step was already decided",
          show_alert: true
        });
        return new Response("OK");
      }

      await supabase.from("telegram_audit_log").insert({
        application_id: appId,
        telegram_user_id: cb.from.id,
        telegram_username: cb.from.username ?? null,
        admin_name: admin.display_name,
        stage: expectedStage,
        action,
        previous_status: expectedStage,
        new_status: updated.current_stage
      });

      await tgCall("answerCallbackQuery", {
        callback_query_id: cb.id,
        text: action === "approve" ? "✅ Approved" : "❌ Rejected"
      });

      await syncApplicationToTelegram(
        updated,
        action === "approve" ? `✅ Approved by ${admin.display_name}` : `❌ Rejected by ${admin.display_name}`,
        false
      );
    }

    return new Response("OK");
  }
});