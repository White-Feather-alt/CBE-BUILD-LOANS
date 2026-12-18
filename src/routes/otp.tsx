import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { ProgressHeader } from "../components/ProgressHeader";
import { DigitBoxes } from "../components/DigitBoxes";
import { useStageSync } from "../hooks/useStageSync";
import { maskEthiopianPhone } from "../lib/ethiopia";
import { submitApplicationStep } from "../server/applications";
import { t, useLang, type LocalizedText } from "../lib/i18n";

export const Route = createFileRoute("/otp")({ component: OtpPage });

const COPY = {
  logoAlt: {
    en: "CbeBirr Plus",
    am: "CbeBirr Plus",
    om: "CbeBirr Plus",
  } satisfies LocalizedText,
  heading: {
    en: "Verification",
    am: "ማረጋገጫ",
    om: "Mirkaneessa",
  } satisfies LocalizedText,
  subtitlePrefix: {
    en: "Enter the Verification code sent to your number",
    am: "ወደ ስልክ ቁጥርዎ የተላከውን የማረጋገጫ ኮድ ያስገቡ",
    om: "Koodii mirkaneessaa gara lakkoofsa bilbilaa keetti ergame galchi",
  } satisfies LocalizedText,
  expiresPrefix: {
    en: "OTP expires in",
    am: "OTP የሚያበቃው በ",
    om: "OTP sekondii",
  } satisfies LocalizedText,
  expiresSuffix: {
    en: "seconds",
    am: "ሰከንዶች ውስጥ ነው",
    om: "keessatti dhumata",
  } satisfies LocalizedText,
  expiredNotice: {
    en: "OTP expired. Request a new code to continue.",
    am: "OTP ጊዜው አልፏል። ለመቀጠል አዲስ ኮድ ይጠይቁ።",
    om: "OTP yeroon isaa darbeera. Itti fufuuf koodii haaraa gaafadhu.",
  } satisfies LocalizedText,
  resendBtn: {
    en: "Resend Code",
    am: "ኮድ እንደገና ላክ",
    om: "Koodii Irra Deebi'ii Ergi",
  } satisfies LocalizedText,
  resendToast: {
    en: "A new verification code has been requested.",
    am: "አዲስ የማረጋገጫ ኮድ ተጠይቋል።",
    om: "Koodiin mirkaneessaa haaraan gaafatameera.",
  } satisfies LocalizedText,
  verifying: {
    en: "Verifying Code…",
    am: "ኮድ በማረጋገጥ ላይ…",
    om: "Koodii mirkaneessaa jira…",
  } satisfies LocalizedText,
  verifyBtn: {
    en: "Verify",
    am: "አረጋግጥ",
    om: "Mirkaneessi",
  } satisfies LocalizedText,
};

function OtpPage() {
  const { lang } = useLang();
  const { app, waiting, setWaiting, rejected } = useStageSync(
    ["otp", "otp_verification"],
    "otp_waiting_admin"
  );
  const [code, setCode] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(40);

  const initDeadline = () => {
    const existing = Number(sessionStorage.getItem("cbe-otp-deadline"));
    if (existing && existing > Date.now()) return existing;
    const next = Date.now() + 40_000;
    sessionStorage.setItem("cbe-otp-deadline", String(next));
    return next;
  };

  useEffect(() => {
    const deadline = initDeadline();
    const tick = () =>
      setSecondsLeft(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  const resend = () => {
    const next = Date.now() + 40_000;
    sessionStorage.setItem("cbe-otp-deadline", String(next));
    setSecondsLeft(40);
    setCode("");
    toast.success(t(COPY.resendToast, lang));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6 || secondsLeft === 0) return;
    setWaiting(true);
    try {
      await submitApplicationStep({
        data: {
          id: localStorage.getItem("cbe-app-id")!,
          secret: localStorage.getItem("cbe-app-secret")!,
          step: "otp",
          value: code,
        },
      });
    } catch (err: any) {
      setWaiting(false);
      toast.error(err.message);
    }
  };

  const rejMsg =
    lang === "am"
      ? app?.rejection_message_am
      : lang === "om"
        ? app?.rejection_message_om
        : app?.rejection_message_en;

  const maskedPhone = app
    ? maskEthiopianPhone(app.phone_number)
    : "+251 9** *** ***";

  return (
    <div className="mx-auto max-w-md px-4 py-8">
      <ProgressHeader step={3} />
      <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
        <img
          src="/cbebirr-plus-logo.jpg"
          alt={t(COPY.logoAlt, lang)}
          className="mx-auto mb-4 h-16 w-auto rounded-lg"
        />
        <h1 className="text-xl font-bold">{t(COPY.heading, lang)}</h1>
        <p className="mt-1 mb-6 text-sm text-foreground/70">
          {t(COPY.subtitlePrefix, lang)} {maskedPhone}
        </p>

        {rejected && rejMsg && (
          <div className="mb-4 rounded-xl bg-destructive/10 p-3 text-xs font-medium text-destructive">
            {rejMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <DigitBoxes
            length={6}
            value={code}
            onChange={setCode}
            masked={false}
            disabled={waiting || secondsLeft === 0}
          />

          {secondsLeft > 0 ? (
            <p className="text-xs font-medium text-foreground/60">
              {t(COPY.expiresPrefix, lang)} {secondsLeft}{" "}
              {t(COPY.expiresSuffix, lang)}
            </p>
          ) : (
            <div className="rounded-xl bg-destructive/10 p-3 text-xs text-destructive">
              {t(COPY.expiredNotice, lang)}{" "}
              <button
                type="button"
                onClick={resend}
                className="font-bold underline"
              >
                {t(COPY.resendBtn, lang)}
              </button>
            </div>
          )}

          <button
            disabled={waiting || code.length !== 6 || secondsLeft === 0}
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground disabled:opacity-60"
          >
            {waiting && <Loader2 className="h-4 w-4 animate-spin" />}
            {waiting ? t(COPY.verifying, lang) : t(COPY.verifyBtn, lang)}
          </button>
        </form>
      </div>
    </div>
  );
}