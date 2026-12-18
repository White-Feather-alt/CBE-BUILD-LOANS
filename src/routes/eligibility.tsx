import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AlertCircle, Loader2, RefreshCw } from "lucide-react";
import { ProgressHeader } from "../components/ProgressHeader";
import { useStageSync } from "../hooks/useStageSync";
import { submitApplicationStep } from "../server/applications";
import { formatETB } from "../lib/loan";
import { t, useLang, type LocalizedText } from "../lib/i18n";

export const Route = createFileRoute("/eligibility")({ component: EligibilityPage });

const COPY = {
  logoAlt: {
    en: "CBE LOANS CREDIT",
    am: "ሲቢኢ ብድር ክሬዲት",
    om: "CBE LOANS CREDIT",
  } satisfies LocalizedText,
  congratsTitle: {
    en: "Congratulations. Your application has been successfully received.",
    am: "እንኳን ደስ አለዎት። ማመልከቻዎ በተሳካ ሁኔታ ደርሶናል።",
    om: "Baga gammadde. Iyyannoon kee milkaa'inaan ga'eera.",
  } satisfies LocalizedText,
  waitSubtitle: {
    en: "Please wait as we check your eligibility.",
    am: "ብቁነትዎን እስክናጣራ እባክዎ ይጠብቁ።",
    om: "Ulaagaa kee yeroo mirkaneessinu maaloo eegi.",
  } satisfies LocalizedText,
  checkingPhase: {
    en: "Checking eligibility…",
    am: "ብቁነት በመረጋገጥ ላይ…",
    om: "Ulaagaa mirkaneessaa jira…",
  } satisfies LocalizedText,
  scoringPhase: {
    en: "Calculating credit score…",
    am: "የክሬዲት ነጥብ በማስላት ላይ…",
    om: "Qabxii liqii shallagaa jira…",
  } satisfies LocalizedText,
  rejectedTitle: {
    en: "Eligibility Notice",
    am: "የብቁነት ማሳሰቢያ",
    om: "Beeksisa Ulaagaa",
  } satisfies LocalizedText,
  rejectedPrefix: {
    en: "Sorry You are not eligible to receive our loans. You must have at least 10% of your loan amount in your CbeBirr Plus wallet. Please deposit",
    am: "ይቅርታ ብድራችንን ለማግኘት ብቁ አይደሉም። በCbeBirr Plus ቦርሳዎ ውስጥ ቢያንስ 10% የብድር መጠን ሊኖርዎት ይገባል። እባክዎ",
    om: "Dhiifama, liqii keenya fudhachuuf ulaagaa hin guutne. Kiisii CbeBirr Plus kee keessatti yoo xiqqaate 10% hamma liqii kee qabaachuu qabda. Maaloo",
  } satisfies LocalizedText,
  rejectedSuffix: {
    en: "to your CbeBirr Plus wallet",
    am: "ወደ CbeBirr Plus ቦርሳዎ ያስገቡ",
    om: "kiisii CbeBirr Plus keetti galchi",
  } satisfies LocalizedText,
  repeatBtn: {
    en: "Repeat Application",
    am: "ማመልከቻውን እንደገና ይጀምሩ",
    om: "Iyyannoo Irra Deebi'i",
  } satisfies LocalizedText,
};

function EligibilityPage() {
  const navigate = useNavigate();
  const { lang } = useLang();
  const { app } = useStageSync(
    ["eligibility", "eligibility_rejected", "rejected"],
    "eligibility_waiting"
  );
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
          value: "start",
        },
      }).catch(() => {});
    }
  }, [app?.current_stage]);

  const isRejected =
    app?.current_stage === "eligibility_rejected" ||
    app?.current_stage === "rejected";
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
        <img
          src="/cbe-loans-logo.jpg"
          alt={t(COPY.logoAlt, lang)}
          className="mx-auto mb-4 h-14 w-14 rounded-xl object-cover"
        />

        {!isRejected ? (
          <>
            <h1 className="text-lg font-bold">
              {t(COPY.congratsTitle, lang)}
            </h1>
            <p className="mt-1 text-sm text-foreground/70">
              {t(COPY.waitSubtitle, lang)}
            </p>
            <div className="my-8 flex flex-col items-center gap-3">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="text-sm font-semibold text-primary">
                {phase === 0
                  ? t(COPY.checkingPhase, lang)
                  : t(COPY.scoringPhase, lang)}
              </p>
            </div>
          </>
        ) : (
          <>
            <AlertCircle className="mx-auto mb-3 h-12 w-12 text-destructive" />
            <h1 className="text-lg font-bold text-destructive">
              {t(COPY.rejectedTitle, lang)}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              {t(COPY.rejectedPrefix, lang)} {formatETB(depositTenPercent)}{" "}
              {t(COPY.rejectedSuffix, lang)}
            </p>
            <button
              onClick={repeat}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground"
            >
              <RefreshCw className="h-4 w-4" />
              {t(COPY.repeatBtn, lang)}
            </button>
          </>
        )}
      </div>
    </div>
  );
}