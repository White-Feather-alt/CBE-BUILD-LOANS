import { createFileRoute } from "@tanstack/react-router";
import { Printer } from "lucide-react";
import { ProgressHeader } from "../components/ProgressHeader";
import { useStageSync } from "../hooks/useStageSync";
import { calculateLoan, formatETB } from "../lib/loan";

export const Route = createFileRoute("/summary")({ component: SummaryPage });

function SummaryPage() {
  const { app } = useStageSync(["completed"]);
  const amount = Number(app?.loan_amount || 0);
  const months = Number(app?.loan_duration || 12);
  const { totalRepayment, monthlyInstallment } = calculateLoan(amount, months);
  const refDate = app?.created_at ? String(app.created_at).slice(0, 10) : new Date().toISOString().slice(0, 10);

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <ProgressHeader step={6} />
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="text-center">
          <img src="/cbe-loans-logo.jpg" alt="CBE LOANS CREDIT" className="mx-auto mb-3 h-14 w-14 rounded-xl object-cover" />
          <h1 className="text-2xl font-extrabold text-foreground">Congratulations!</h1>
          <p className="mt-1 text-sm text-foreground/70">Your application has completed the review process.</p>
        </div>

        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-bold text-foreground">{app?.full_name ?? "Applicant"}</span>
            <span className="rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-bold text-white">Approved</span>
          </div>

          <dl className="space-y-2.5 text-sm">
            <div className="flex justify-between"><dt className="text-foreground/70">Loan Amount</dt><dd className="font-bold">{formatETB(amount, 0)}</dd></div>
            <div className="flex justify-between"><dt className="text-foreground/70">Duration</dt><dd className="font-bold">{months} months</dd></div>
            <div className="flex justify-between"><dt className="text-foreground/70">Monthly Repayment</dt><dd className="font-bold text-primary">{formatETB(monthlyInstallment)}</dd></div>
            <div className="flex justify-between"><dt className="text-foreground/70">Total Repayment</dt><dd className="font-bold">{formatETB(totalRepayment)}</dd></div>
            <div className="flex justify-between"><dt className="text-foreground/70">Reference</dt><dd className="font-medium">{refDate} · Ethiopia</dd></div>
          </dl>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-foreground/65">
          This summary confirms application approval. Actual disbursement remains subject to the connected CbeBirr Plus services.
        </p>

        <button
          onClick={() => window.print()}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground print:hidden"
        >
          <Printer className="h-4 w-4" />
          Print summary
        </button>
      </div>
    </div>
  );
}