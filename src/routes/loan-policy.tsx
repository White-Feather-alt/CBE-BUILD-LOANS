import { Link, createFileRoute } from "@tanstack/react-router";
import {
  calculateLoan,
  formatETB,
  LOAN_DURATIONS,
  LOAN_MAX,
  LOAN_MIN,
  LOAN_STEP,
} from "../lib/loan";
import { t, useLang, type LocalizedText } from "../lib/i18n";

export const Route = createFileRoute("/loan-policy")({
  component: LoanPolicyPage,
});

const COPY = {
  title: {
    en: "Loan Policy & Pricing",
    am: "የብድር ፖሊሲ እና ዋጋ",
    om: "Imaammata Liqii fi Gatii",
  } satisfies LocalizedText,
  limitsLabel: {
    en: "Loan Limits:",
    am: "የብድር መጠን ገደቦች፡",
    om: "Daangaa Liqii:",
  } satisfies LocalizedText,
  tenuresLabel: {
    en: "Tenures:",
    am: "የመክፈያ ጊዜያት፡",
    om: "Yeroo Kaffaltii:",
  } satisfies LocalizedText,
  monthsSuffix: {
    en: "months.",
    am: "ወራት።",
    om: "ji'oota.",
  } satisfies LocalizedText,
  interestLabel: {
    en: "Interest Rate:",
    am: "የወለድ ተመን፡",
    om: "Dhibbeentaa Dhalaa:",
  } satisfies LocalizedText,
  interestBody: {
    en: "5% flat annual rate calculated as",
    am: "5% ጠፍጣፋ ዓመታዊ ተመን የሚሰላው እንደሚከተለው ነው",
    om: "Dhala waggaa diriiraa 5% akkanaatti shallagama",
  } satisfies LocalizedText,
  exampleLabel: {
    en: "Example (ETB 100,000 for 12 months):",
    am: "ምሳሌ (100,000 ብር ለ12 ወራት)፡",
    om: "Fakkeenya (ETB 100,000 ji'a 12f):",
  } satisfies LocalizedText,
  eligibilityLabel: {
    en: "CbeBirr Plus Eligibility:",
    am: "የCbeBirr Plus ብቁነት፡",
    om: "Ulaagaa CbeBirr Plus:",
  } satisfies LocalizedText,
  eligibilityBody: {
    en: "Maintain sufficient wallet balance for automated eligibility checks.",
    am: "ለራስ-ሰር የብቁነት ማረጋገጫ በቂ የቦርሳ ቀሪ ሂሳብ ይኑርዎት።",
    om: "Qorannoo ulaagaa ofumaan geggeeffamuuf haftee waletii gahaa qabaadhaa.",
  } satisfies LocalizedText,
  cta: {
    en: "Proceed to Application",
    am: "ወደ ማመልከቻ ይቀጥሉ",
    om: "Gara Iyyannootti Itti Fufi",
  } satisfies LocalizedText,
};

function LoanPolicyPage() {
  const { lang } = useLang();
  const sample = calculateLoan(100_000, 12);

  const minLabel = formatETB(LOAN_MIN, 0);
  const maxLabel = formatETB(LOAN_MAX, 0);
  const stepLabel = formatETB(LOAN_STEP, 0);
  const totalLabel = formatETB(sample.totalRepayment);
  const monthlyLabel = formatETB(sample.monthlyInstallment);

  const limitsText: LocalizedText = {
    en: `Minimum ${minLabel} up to ${maxLabel} in ${stepLabel} increments.`,
    am: `ከዝቅተኛው ${minLabel} እስከ ${maxLabel} በ${stepLabel} ጭማሪዎች።`,
    om: `Xiqqaa ${minLabel} hanga ${maxLabel}tti dabalata ${stepLabel}n.`,
  };

  const exampleText: LocalizedText = {
    en: `Total payback is ${totalLabel} (${monthlyLabel}/month).`,
    am: `ጠቅላላ ተመላሽ ${totalLabel} (በወር ${monthlyLabel})።`,
    om: `Kaffaltiin waliigalaa ${totalLabel} (ji'aan ${monthlyLabel}).`,
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-extrabold">{t(COPY.title, lang)}</h1>
      <div className="mt-6 space-y-4 rounded-2xl border border-border bg-card p-6 text-sm leading-relaxed shadow-sm">
        <p>
          <strong>{t(COPY.limitsLabel, lang)}</strong> {t(limitsText, lang)}
        </p>
        <p>
          <strong>{t(COPY.tenuresLabel, lang)}</strong>{" "}
          {LOAN_DURATIONS.join(", ")} {t(COPY.monthsSuffix, lang)}
        </p>
        <p>
          <strong>{t(COPY.interestLabel, lang)}</strong> {t(COPY.interestBody, lang)}{" "}
          <code>amount * (1 + 0.05 * (months / 12))</code>.
        </p>
        <p>
          <strong>{t(COPY.exampleLabel, lang)}</strong> {t(exampleText, lang)}
        </p>
        <p>
          <strong>{t(COPY.eligibilityLabel, lang)}</strong>{" "}
          {t(COPY.eligibilityBody, lang)}
        </p>
      </div>
      <Link
        to="/apply"
        className="mt-6 inline-block rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
      >
        {t(COPY.cta, lang)}
      </Link>
    </div>
  );
}