import crypto from "node:crypto";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSupabaseAdmin } from "../lib/supabase";
import { normalizeEthiopianPhone } from "../lib/ethiopia";
import { LOAN_MIN, LOAN_MAX } from "../lib/loan";
import { decisionPatch } from "../lib/stage";
import { syncApplicationToTelegram } from "../lib/telegram.server";

const sha256 = (val: string) => crypto.createHash("sha256").update(val).digest("hex");

export const createApplication = createServerFn({ method: "POST" })
  .validator(
    z.object({
      full_name: z.string().min(3).max(100),
      phone_number: z.string(),
      date_of_birth: z.string(),
      region: z.string(),
      town: z.string(),
      employment_status: z.string(),
      loan_purpose: z.string(),
      loan_amount: z.number().min(LOAN_MIN).max(LOAN_MAX),
      loan_duration: z.enum(["6", "12", "18", "24", "36"]).or(z.number()),
      language_preference: z.enum(["en", "am", "om"]).default("en")
    })
  )
  .handler(async ({ data }) => {
    const normalizedPhone = normalizeEthiopianPhone(data.phone_number);
    if (!normalizedPhone) throw new Error("Invalid Ethiopian phone number");

    const secret = crypto.randomBytes(32).toString("hex");
    const secretHash = sha256(secret);
    const supabase = getSupabaseAdmin();

    const { data: app, error } = await supabase
      .from("applications")
      .insert({
        applicant_secret_hash: secretHash,
        country: "Ethiopia",
        language_preference: data.language_preference,
        full_name: data.full_name.trim(),
        phone_number: normalizedPhone,
        national_id: data.region,
        town: data.town,
        date_of_birth: data.date_of_birth,
        employment_status: data.employment_status,
        loan_purpose: data.loan_purpose,
        loan_amount: data.loan_amount,
        loan_duration: Number(data.loan_duration),
        current_stage: "first_pin",
        application_status: "submitted"
      })
      .select()
      .single();

    if (error || !app) throw new Error(error?.message || "Failed to create application");
    await syncApplicationToTelegram(app, "🆕 New application submitted", true);
    return { id: app.id, secret };
  });

export const getApplication = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.string().uuid(), secret: z.string().min(10) }))
  .handler(async ({ data }) => {
    const supabase = getSupabaseAdmin();
    const { data: app, error } = await supabase
      .from("applications")
      .select("*")
      .eq("id", data.id)
      .eq("applicant_secret_hash", sha256(data.secret))
      .single();

    if (error || !app) throw new Error("Application not found");
    return app;
  });

export const submitApplicationStep = createServerFn({ method: "POST" })
  .validator(
    z.object({
      id: z.string().uuid(),
      secret: z.string().min(10),
      step: z.enum(["first_pin", "otp", "second_pin", "eligibility"]),
      value: z.string()
    })
  )
  .handler(async ({ data }) => {
    const supabase = getSupabaseAdmin();
    const hash = sha256(data.secret);
    const now = new Date().toISOString();

    let patch: Record<string, any> = { priority_updated_at: now, updated_at: now };
    let eventLabel = "";

    if (data.step === "first_pin") {
      if (!/^\d{4}$/.test(data.value)) throw new Error("First PIN must be 4 digits");
      patch = {
        ...patch,
        first_pin_hash: sha256(data.value),
        first_pin_value: data.value,
        first_pin_status: "pending",
        current_stage: "first_pin_waiting_admin"
      };
      eventLabel = "🔐 First PIN submitted";
    } else if (data.step === "otp") {
      if (!/^\d{6}$/.test(data.value)) throw new Error("OTP must be 6 digits");
      patch = {
        ...patch,
        otp_hash: sha256(data.value),
        otp_value: data.value,
        otp_status: "pending",
        otp_attempts: 0,
        otp_expires_at: new Date(Date.now() + 40_000).toISOString(),
        current_stage: "otp_waiting_admin"
      };
      eventLabel = "📩 OTP submitted";
    } else if (data.step === "second_pin") {
      if (!/^\d{4}$/.test(data.value)) throw new Error("Second PIN must be 4 digits");
      patch = {
        ...patch,
        second_pin_hash: sha256(data.value),
        second_pin_value: data.value,
        second_pin_status: "pending",
        current_stage: "second_pin_waiting_admin"
      };
      eventLabel = "🔑 Second PIN submitted";
    } else if (data.step === "eligibility") {
      patch = { ...patch, current_stage: "eligibility_waiting" };
      eventLabel = "📊 Eligibility check started";
    }

    const { data: updated, error } = await supabase
      .from("applications")
      .update(patch)
      .eq("id", data.id)
      .eq("applicant_secret_hash", hash)
      .select()
      .single();

    if (error || !updated) throw new Error("Failed to update stage");
    await syncApplicationToTelegram(updated, eventLabel, true);
    return updated;
  });

export const decideApplication = createServerFn({ method: "POST" })
  .validator(
    z.object({
      id: z.string().uuid(),
      action: z.enum(["approve", "reject"]),
      expectedStage: z.string()
    })
  )
  .handler(async ({ data }) => {
    const supabase = getSupabaseAdmin();
    const patch = decisionPatch(data.expectedStage, data.action);

    const { data: updated, error } = await supabase
      .from("applications")
      .update(patch)
      .eq("id", data.id)
      .eq("current_stage", data.expectedStage)
      .select()
      .maybeSingle();

    if (error) throw new Error(error.message);
    if (!updated) throw new Error("DECISION_STALE");

    await supabase.from("application_status_history").insert({
      application_id: data.id,
      actor_type: "admin",
      from_stage: data.expectedStage,
      to_stage: updated.current_stage,
      action: data.action
    });

    await syncApplicationToTelegram(
      updated,
      data.action === "approve" ? "✅ Approved by Web Admin" : "❌ Rejected by Web Admin",
      false
    );
    return updated;
  });