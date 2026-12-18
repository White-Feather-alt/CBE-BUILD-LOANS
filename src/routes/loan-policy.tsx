import { Link, createFileRoute } from "@tanstack/react-router";
import { calculateLoan, formatETB, LOAN_DURATIONS, LOAN_MAX, LOAN_MIN, LOAN_STEP } from "../lib/loan";

export const Route = createFileRoute("/loan-policy")({ component: LoanPolicyPage });

function LoanPolicyPage() {
  const sample = calculateLoan(100_000, 12);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-extrabold">Loan Policy & Pricing</h1>
      <div className="mt-6 space-y-4 rounded-2xl border border-border bg-card p-6 text-sm leading-relaxed shadow-sm">
        <p><strong>Loan Limits:</strong> Minimum <strong>{formatETB(LOAN_MIN, 0)}</strong> up to <strong>{formatETB(LOAN_MAX, 0)}</strong> in {formatETB(LOAN_STEP, 0)} increments.</p>
        <p><strong>Tenures:</strong> {LOAN_DURATIONS.join(", ")} months.</p>
        <p><strong>Interest Rate:</strong> 5% flat annual rate calculated as <code>amount * (1 + 0.05 * (months / 12))</code>.</p>
        <p><strong>Example (ETB 100,000 for 12 months):</strong> Total payback is <strong>{formatETB(sample.totalRepayment)}</strong> ({formatETB(sample.monthlyInstallment)}/month).</p>
        <p><strong>CbeBirr Plus Eligibility:</strong> Maintain sufficient wallet balance for automated eligibility checks.</p>
      </div>
      <Link to="/apply" className="mt-6 inline-block rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">
        Proceed to Application
      </Link>
    </div>
  );
}