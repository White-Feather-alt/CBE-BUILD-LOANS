import { defineEventHandler, setResponseHeader } from "h3";
import { getSupabaseAdmin } from "../../../../src/lib/supabase";

const APPROVED_STATUSES = ["APPROVED", "approved"];
const APPROVED_STAGES = ["approved", "completed", "disbursed"];

export default defineEventHandler(async (event) => {
  setResponseHeader(event, "Cache-Control", "public, max-age=30, s-maxage=30");

  try {
    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("applications")
      .select("id, full_name, loan_amount, loan_duration, application_status, current_stage, updated_at")
      .order("updated_at", { ascending: false })
      .limit(25);

    if (error) {
      console.error("[approved-notifications]", error.message);
      return { notifications: [] };
    }

    const notifications = (data ?? [])
      .filter((row: any) => {
        const status = String(row.application_status ?? "").trim();
        const stage = String(row.current_stage ?? "").trim().toLowerCase();
        const isRejectedOrCancelled =
          status.toLowerCase().includes("reject") ||
          status.toLowerCase().includes("cancel") ||
          status.toLowerCase().includes("pend") ||
          stage.includes("reject") ||
          stage.includes("cancel") ||
          stage.includes("waiting");

        if (isRejectedOrCancelled) return false;
        return (
          APPROVED_STATUSES.includes(status) ||
          APPROVED_STAGES.includes(stage)
        );
      })
      .slice(0, 12)
      .map((row: any) => ({
        id: String(row.id),
        fullName: String(row.full_name ?? "Applicant").trim(),
        loanAmount: Number(row.loan_amount ?? 0),
        loanDuration: Number(row.loan_duration ?? 0) || undefined,
        approvedAt: row.updated_at ? String(row.updated_at) : undefined,
      }))
      .filter((item) => item.fullName.length > 0 && Number.isFinite(item.loanAmount) && item.loanAmount > 0);

    return { notifications };
  } catch (err) {
    console.error("[approved-notifications:error]", err);
    return { notifications: [] };
  }
});