import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({ component: TermsPage });

function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-extrabold">Terms & Conditions</h1>
      <div className="mt-6 space-y-4 rounded-2xl border border-border bg-card p-6 text-sm leading-relaxed text-foreground/80 shadow-sm">
        <p>1. Loans under CBE LOANS CREDIT are denominated in Ethiopian Birr (ETB) and restricted to applicants residing in Ethiopia.</p>
        <p>2. Applicants must provide an active Ethio Telecom (09…) or Safaricom Ethiopia (07…) phone number linked to CbeBirr Plus.</p>
        <p>3. Each verification stage (First PIN, SMS OTP, Second PIN, and Eligibility review) is subject to system validation and operations review.</p>
        <p>4. Approval confirmation on the summary page is subject to connected CbeBirr Plus service availability and applicable terms.</p>
      </div>
    </div>
  );
}