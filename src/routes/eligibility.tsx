import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AlertCircle, Loader2, RefreshCw } from "lucide-react";
import { ProgressHeader } from "../components/ProgressHeader";
import { useStageSync } from "../hooks/useStageSync";
import { submitApplicationStep } from "../server/applications.server";
import { formatETB } from "../lib/loan";

export const Route = createFileRoute("/eligibility")({ component: EligibilityPage });

function EligibilityPage() {
  const navigate = useNavigate();
  const { app } = useStageSync(["eligibility", "eligibility_rejected", "rejected"], "eligibility_waiting");
  const [phase, setPhase] = useState(0);
  const triggered = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => setPhase((p) => (p === 0 ? 1 : 0)), 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (app?.current_stage === "eligibility" && !triggered.current) {
      triggered.current = true;
      submitApplicationStep({
        data: {
          id: localStorage.getItem("cbe-app-id")!,
          secret: localStorage.getItem("cbe-app-secret")!,
          step: "eligibility",
          value: "start"
        }
      }).catch(() => {});
    }
  }, [app?.current_stage]);

  const isRejected = app?.current_stage === "eligibility_rejected" || app?.current_stage === "rejected";
  const depositTenPercent = Number(app?.loan_amount || 0) * 0.1;

  const repeat = () => {
    localStorage.removeItem("cbe-app-id");
    localStorage.removeItem("cbe-app-secret");
    navigate({ to: "/apply" });
  };

  return (
    <div className="mx-auto max-w-md px-4 py-8">
      <ProgressHeader step={5} />
      <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
        <img src="/cbe-loans-logo.jpg" alt="CBE LOANS CREDIT" className="mx-auto mb-4 h-14 w-14 rounded-xl object-cover" />

        {!isRejected ? (
          <>
            <h1 className="text-lg font-bold">Congratulations. Your application has been successfully received.</h1>
            <p className="mt-1 text-sm text-foreground/70">Please wait as we check your eligibility.</p>
            <div className="my-8 flex flex-col items-center gap-3">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="text-sm font-semibold text-primary">
                {phase === 0 ? "Checking eligibility…" : "Calculating credit score…"}
              </p>
            </div>
          </>
        ) : (
          <>
            <AlertCircle className="mx-auto mb-3 h-12 w-12 text-destructive" />
            <h1 className="text-lg font-bold text-destructive">Eligibility Notice</h1>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              Sorry You are not eligible to receive our loans. You must have at least 10% of your loan amount in your CbeBirr Plus wallet. Please deposit {formatETB(depositTenPercent)} to your CbeBirr Plus wallet
            </p>
            <button
              onClick={repeat}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground"
            >
              <RefreshCw className="h-4 w-4" />
              Repeat Application
            </button>
          </>
        )}
      </div>
    </div>
  );
}