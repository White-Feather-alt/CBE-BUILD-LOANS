import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ProgressHeader } from "../components/ProgressHeader";
import { ETHIOPIAN_REGIONS, EMPLOYMENT_STATUSES, LOAN_PURPOSES, normalizeEthiopianPhone } from "../lib/ethiopia";
import { calculateLoan, formatETB, LOAN_DURATIONS, LOAN_MAX, LOAN_MIN, LOAN_STEP } from "../lib/loan";
import { createApplication } from "../server/applications.server";
import { useLang } from "../lib/i18n";

export const Route = createFileRoute("/apply")({ component: ApplyPage });

function ApplyPage() {
  const navigate = useNavigate();
  const { lang } = useLang();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    phone_number: "",
    date_of_birth: "",
    region: "",
    town: "",
    employment_status: "Employed",
    loan_purpose: "Business / trade",
    loan_amount: 150000,
    loan_duration: 12
  });

  const { totalRepayment, monthlyInstallment } = calculateLoan(form.loan_amount, form.loan_duration);
  const towns = form.region ? ETHIOPIAN_REGIONS[form.region] ?? [] : [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!normalizeEthiopianPhone(form.phone_number)) {
      toast.error("Enter a valid Ethiopian phone number (+251 9… / 09… / 07…)");
      return;
    }
    setSubmitting(true);
    try {
      const res = await createApplication({ data: { ...form, language_preference: lang } });
      localStorage.setItem("cbe-app-id", res.id);
      localStorage.setItem("cbe-app-secret", res.secret);
      navigate({ to: "/first-pin" });
    } catch (err: any) {
      toast.error(err.message || "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <ProgressHeader step={1} />
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <img src="/cbe-loans-logo.jpg" alt="CBE" className="h-12 w-12 rounded-xl object-cover" />
          <div>
            <h1 className="text-xl font-bold text-foreground">CBE LOANS CREDIT</h1>
            <p className="text-xs text-foreground/60">Digital Loan Application · Ethiopia</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Full Name</label>
            <input required minLength={3} maxLength={100} value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="w-full rounded-xl border border-input px-3.5 py-2.5 text-sm outline-none focus:border-primary" />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">CbeBirr Plus Phone Number</label>
            <input required type="tel" placeholder="+251 912 345 678" value={form.phone_number}
              onChange={(e) => setForm({ ...form, phone_number: e.target.value })}
              className="w-full rounded-xl border border-input px-3.5 py-2.5 text-sm outline-none focus:border-primary" />
            <p className="mt-1 text-xs text-foreground/60">Use the phone number registered on CbeBirr Plus (+251 9… / 09… / 07…)</p>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Date of Birth</label>
            <input required type="date" value={form.date_of_birth}
              onChange={(e) => setForm({ ...form, date_of_birth: e.target.value })}
              className="w-full rounded-xl border border-input px-3.5 py-2.5 text-sm outline-none focus:border-primary" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Region</label>
              <select required value={form.region}
                onChange={(e) => setForm({ ...form, region: e.target.value, town: "" })}
                className="w-full rounded-xl border border-input bg-card px-3 py-2.5 text-sm">
                <option value="">Select Region</option>
                {Object.keys(ETHIOPIAN_REGIONS).map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Town / City</label>
              <select required disabled={!form.region} value={form.town}
                onChange={(e) => setForm({ ...form, town: e.target.value })}
                className="w-full rounded-xl border border-input bg-card px-3 py-2.5 text-sm disabled:opacity-50">
                <option value="">Select Town</option>
                {towns.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Employment Status</label>
              <select value={form.employment_status} onChange={(e) => setForm({ ...form, employment_status: e.target.value })}
                className="w-full rounded-xl border border-input bg-card px-3 py-2.5 text-sm">
                {EMPLOYMENT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Loan Purpose</label>
              <select value={form.loan_purpose} onChange={(e) => setForm({ ...form, loan_purpose: e.target.value })}
                className="w-full rounded-xl border border-input bg-card px-3 py-2.5 text-sm">
                {LOAN_PURPOSES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          <div className="pt-2">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-medium">Loan Amount</span>
              <span className="font-bold text-primary">{formatETB(form.loan_amount, 0)}</span>
            </div>
            <input type="range" min={LOAN_MIN} max={LOAN_MAX} step={LOAN_STEP} value={form.loan_amount}
              onChange={(e) => setForm({ ...form, loan_amount: Number(e.target.value) })}
              className="w-full accent-primary" />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Repayment Duration</label>
            <div className="flex flex-wrap gap-2">
              {LOAN_DURATIONS.map((m) => (
                <button type="button" key={m} onClick={() => setForm({ ...form, loan_duration: m })}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                    form.loan_duration === m ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground"
                  }`}>
                  {m} mo
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-background p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-foreground/70">Total Payback (5% flat/yr)</span>
              <span className="font-bold">{formatETB(totalRepayment)}</span>
            </div>
            <div className="mt-1 flex justify-between">
              <span className="text-foreground/70">Monthly Payment</span>
              <span className="font-bold text-primary">{formatETB(monthlyInstallment)}</span>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/50 bg-amber-50 p-3 text-xs text-amber-900">
            You should maintain a sufficient balance in your CbeBirr Plus wallet for automatic eligibility from the system.
          </div>

          <button disabled={submitting} type="submit"
            className="w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground transition hover:opacity-95 disabled:opacity-60">
            {submitting ? "Submitting…" : "Continue With CbeBirr Plus"}
          </button>
        </form>
      </div>
    </div>
  );
}