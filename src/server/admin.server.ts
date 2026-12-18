import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSupabaseAdmin } from "../lib/supabase";

/**
 * Verifies that the provided Supabase access token belongs to a user
 * with the `admin` role in `public.user_roles`.
 */
async function requireAdmin(accessToken: string) {
  const supabase = getSupabaseAdmin();
  const { data: userData, error: authErr } = await supabase.auth.getUser(accessToken);

  if (authErr || !userData.user) {
    throw new Error("UNAUTHORIZED");
  }

  const { data: isAdmin, error: roleErr } = await supabase.rpc("has_role", {
    _user_id: userData.user.id,
    _role: "admin"
  });

  if (roleErr || !isAdmin) {
    throw new Error("FORBIDDEN");
  }

  return { supabase, user: userData.user };
}

/**
 * Fetches the live admin review queue ordered by `priority_updated_at DESC`.
 */
export const listAdminApplications = createServerFn({ method: "POST" })
  .validator(
    z.object({
      accessToken: z.string().min(10),
      limit: z.number().int().min(1).max(300).default(300)
    })
  )
  .handler(async ({ data }) => {
    const { supabase } = await requireAdmin(data.accessToken);
    const { data: rows, error } = await supabase
      .from("applications")
      .select("*")
      .order("priority_updated_at", { ascending: false })
      .limit(data.limit);

    if (error) throw new Error(error.message);
    return rows ?? [];
  });

/**
 * Permanently deletes selected applications (cascades to status history,
 * Telegram message refs, and Telegram audit log).
 */
export const deleteApplications = createServerFn({ method: "POST" })
  .validator(
    z.object({
      accessToken: z.string().min(10),
      ids: z.array(z.string().uuid()).min(1)
    })
  )
  .handler(async ({ data }) => {
    const { supabase } = await requireAdmin(data.accessToken);
    const { error, count } = await supabase
      .from("applications")
      .delete({ count: "exact" })
      .in("id", data.ids);

    if (error) throw new Error(error.message);
    return { deleted: count ?? data.ids.length };
  });

/**
 * Lists all authorized Telegram administrators.
 */
export const listTelegramAdmins = createServerFn({ method: "POST" })
  .validator(z.object({ accessToken: z.string().min(10) }))
  .handler(async ({ data }) => {
    const { supabase } = await requireAdmin(data.accessToken);
    const { data: admins, error } = await supabase
      .from("telegram_admins")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return admins ?? [];
  });

/**
 * Authorizes a new Telegram user ID to receive alerts and use inline
 * Approve/Reject buttons. `chat_id` defaults to `telegram_user_id` until
 * the user runs `/register` in Telegram.
 */
export const addTelegramAdmin = createServerFn({ method: "POST" })
  .validator(
    z.object({
      accessToken: z.string().min(10),
      display_name: z.string().trim().min(2).max(80),
      telegram_user_id: z.string().regex(/^[0-9]{4,20}$/, "Must be a 4–20 digit Telegram User ID")
    })
  )
  .handler(async ({ data }) => {
    const { supabase } = await requireAdmin(data.accessToken);
    const tgId = Number(data.telegram_user_id);

    const { data: row, error } = await supabase
      .from("telegram_admins")
      .upsert(
        {
          telegram_user_id: tgId,
          chat_id: tgId,
          display_name: data.display_name,
          is_active: true
        },
        { onConflict: "telegram_user_id" }
      )
      .select()
      .single();

    if (error) throw new Error(error.message);
    return row;
  });

/**
 * Removes or deactivates an authorized Telegram administrator.
 */
export const toggleTelegramAdmin = createServerFn({ method: "POST" })
  .validator(
    z.object({
      accessToken: z.string().min(10),
      id: z.string().uuid(),
      is_active: z.boolean()
    })
  )
  .handler(async ({ data }) => {
    const { supabase } = await requireAdmin(data.accessToken);
    const { error } = await supabase
      .from("telegram_admins")
      .update({ is_active: data.is_active })
      .eq("id", data.id);

    if (error) throw new Error(error.message);
    return { ok: true };
  });

/**
 * Retrieves recent Telegram bot decision audit logs for compliance review.
 */
export const listTelegramAuditLogs = createServerFn({ method: "POST" })
  .validator(
    z.object({
      accessToken: z.string().min(10),
      limit: z.number().int().min(1).max(200).default(100)
    })
  )
  .handler(async ({ data }) => {
    const { supabase } = await requireAdmin(data.accessToken);
    const { data: logs, error } = await supabase
      .from("telegram_audit_log")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(data.limit);

    if (error) throw new Error(error.message);
    return logs ?? [];
  });