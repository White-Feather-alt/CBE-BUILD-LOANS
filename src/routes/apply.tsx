import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ProgressHeader } from "../components/ProgressHeader";
import {
  ETHIOPIAN_REGIONS,
  EMPLOYMENT_STATUSES,
  LOAN_PURPOSES,
  normalizeEthiopianPhone,
} from "../lib/ethiopia";
import {
  calculateLoan,
  formatETB,
  LOAN_DURATIONS,
  LOAN_MAX,
  LOAN_MIN,
  LOAN_STEP,
} from "../lib/loan";
import { createApplication } from "../server/applications";
import { t, useLang, type LocalizedText } from "../lib/i18n";

export const Route = createFileRoute("/apply")({ component: ApplyPage });

const CURRENT_YEAR = new Date().getFullYear();
const MIN_BIRTH_YEAR = CURRENT_YEAR - 100;
const MAX_BIRTH_YEAR = CURRENT_YEAR - 18;

const COPY = {
  brandTitle: {
    en: "CBE LOANS CREDIT",
    am: "ሲቢኢ ብድር ክሬዲት",
    om: "CBE LOANS CREDIT",
  } satisfies LocalizedText,
  subtitle: {
    en: "Digital Loan Application · Ethiopia",
    am: "ዲጂታል የብድር ማመልከቻ · ኢትዮጵያ",
    om: "Iyyannoo Liqii Diijitaalaa · Itoophiyaa",
  } satisfies LocalizedText,
  fullName: {
    en: "Full Name",
    am: "ሙሉ ስም",
    om: "Maqaa Guutuu",
  } satisfies LocalizedText,
  phone: {
    en: "CbeBirr Plus Phone Number",
    am: "የCbeBirr Plus ስልክ ቁጥር",
    om: "Lakkoofsa Bilbilaa CbeBirr Plus",
  } satisfies LocalizedText,
  phoneHint: {
    en: "Use the phone number registered on CbeBirr Plus (+251 9… / 09… / 07…)",
    am: "በCbeBirr Plus የተመዘገበውን ስልክ ቁጥር ይጠቀሙ (+251 9… / 09… / 07…)",
    om: "Lakkoofsa bilbilaa CbeBirr Plus irratti galmaa'e fayyadami (+251 9… / 09… / 07…)",
  } satisfies LocalizedText,
  birthYear: {
    en: "Year of Birth",
    am: "የትውልድ ዓመት",
    om: "Waggaa Dhalootaa",
  } satisfies LocalizedText,
  birthYearPlaceholder: {
    en: "e.g. 1995",
    am: "ምሳሌ፡ 1995",
    om: "fkn. 1995",
  } satisfies LocalizedText,
  errBirthYear: {
    en: `Enter a valid 4-digit year of birth (${MIN_BIRTH_YEAR}–${MAX_BIRTH_YEAR})`,
    am: `እባክዎ ትክክለኛ 4-አሃዝ የትውልድ ዓመት ያስገቡ (${MIN_BIRTH_YEAR}–${MAX_BIRTH_YEAR})`,
    om: `Waggaa dhalootaa dijitii 4 sirrii galchi (${MIN_BIRTH_YEAR}–${MAX_BIRTH_YEAR})`,
  } satisfies LocalizedText,
  region: {
    en: "Region",
    am: "ክልል",
    om: "Naannoo",
  } satisfies LocalizedText,
  selectRegion: {
    en: "Select Region",
    am: "ክልል ይምረጡ",
    om: "Naannoo Filadhu",
  } satisfies LocalizedText,
  town: {
    en: "Town / City",
    am: "ከተማ",
    om: "Magaalaa",
  } satisfies LocalizedText,
  selectTown: {
    en: "Select Town",
    am: "ከተማ ይምረጡ",
    om: "Magaalaa Filadhu",
  } satisfies LocalizedText,
  employment: {
    en: "Employment Status",
    am: "የስራ ሁኔታ",
    om: "Haala Hojii",
  } satisfies LocalizedText,
  purpose: {
    en: "Loan Purpose",
    am: "የብድር ዓላማ",
    om: "Kaayyoo Liqii",
  } satisfies LocalizedText,
  amount: {
    en: "Loan Amount",
    am: "የብድር መጠን",
    om: "Hamma Liqii",
  } satisfies LocalizedText,
  duration: {
    en: "Repayment Duration",
    am: "የመክፈያ ጊዜ",
    om: "Yeroo Kaffaltii",
  } satisfies LocalizedText,
  monthsShort: {
    en: "mo",
    am: "ወር",
    om: "ji'a",
  } satisfies LocalizedText,
  totalPayback: {
    en: "Total Payback (5% flat/yr)",
    am: "ጠቅላላ ተመላሽ (5% ቋሚ/በዓመት)",
    om: "Kaffaltii Waliigalaa (5% waggaatti)",
  } satisfies LocalizedText,
  monthlyPayment: {
    en: "Monthly Payment",
    am: "ወርሃዊ ክፍያ",
    om: "Kaffaltii Ji'aa",
  } satisfies LocalizedText,
  eligibilityNotice: {
    en: "You should maintain a sufficient balance in your CbeBirr Plus wallet for automatic eligibility from the system.",
    am: "ከሲስተሙ በራስ-ሰር ብቁ ለመሆን በCbeBirr Plus ቦርሳዎ ውስጥ በቂ ቀሪ ሂሳብ ሊኖርዎት ይገባል።",
    om: "Sirnicharraa ofumaan ulaagaa guutuuf kiisii CbeBirr Plus kee keessatti maallaqa gahaa qabaachuu qabda.",
  } satisfies LocalizedText,
  submit: {
    en: "Continue With CbeBirr Plus",
    am: "በCbeBirr Plus ቀጥል",
    om: "CbeBirr Plus Waliin Itti Fufi",
  } satisfies LocalizedText,
  submitting: {
    en: "Submitting…",
    am: "በማስገባት ላይ…",
    om: "Ergaa jira…",
  } satisfies LocalizedText,
  errPhone: {
    en: "Enter a valid Ethiopian phone number (+251 9… / 09… / 07…)",
    am: "እባክዎ ትክክለኛ የኢትዮጵያ ስልክ ቁጥር ያስገቡ (+251 9… / 09… / 07…)",
    om: "Lakkoofsa bilbilaa Itoophiyaa sirrii galchi (+251 9… / 09… / 07…)",
  } satisfies LocalizedText,
  errSubmit: {
    en: "Submission failed",
    am: "ማመልከቻውን ማስገባት አልተቻለም",
    om: "Iyyannicha erguun hin milkoofne",
  } satisfies LocalizedText,
};

const EMPLOYMENT_LABELS: Record<string, LocalizedText> = {
  Employed: { en: "Employed", am: "ተቀጣሪ", om: "Hojjetaa" },
  "Self-employed": { en: "Self-employed", am: "በግል የሚሰራ", om: "Hojii Dhuunfaa" },
  "Business owner": { en: "Business owner", am: "የንግድ ባለቤት", om: "Abbaa Daldalaa" },
  Student: { en: "Student", am: "ተማሪ", om: "Barataa" },
  Unemployed: { en: "Unemployed", am: "ስራ የሌለው", om: "Hojii Dhabeessa" },
  Retired: { en: "Retired", am: "ጡረተኛ", om: "Soorama Ba'e" },
  Farmer: { en: "Farmer", am: "ገበሬ", om: "Qotee Bulaa" },
};

const PURPOSE_LABELS: Record<string, LocalizedText> = {
  "Business / trade": {
    en: "Business / trade",
    am: "ንግድ / ስራ",
    om: "Daldala / Hojii",
  },
  Education: {
    en: "Education",
    am: "ትምህርት",
    om: "Barnoota",
  },
  Medical: {
    en: "Medical",
    am: "ህክምና",
    om: "Yaala",
  },
  "Home / rent": {
    en: "Home / rent",
    am: "ቤት / ኪራይ",
    om: "Mana / Kiraa",
  },
  Agriculture: {
    en: "Agriculture",
    am: "ግብርና",
    om: "Qonna",
  },
  Emergency: {
    en: "Emergency",
    am: "አስቸኳይ",
    om: "Hatattamaa",
  },
  Personal: {
    en: "Personal",
    am: "የግል",
    om: "Dhuunfaa",
  },
};

function ApplyPage() {
  const navigate = useNavigate();
  const { lang } = useLang();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    phone_number: "",
    birth_year: "",
    region: "",
    town: "",
    employment_status: "Employed",
    loan_purpose: "Business / trade",
    loan_amount: 150000,
    loan_duration: 12,
  });

  const { totalRepayment, monthlyInstallment } = calculateLoan(
    form.loan_amount,
    form.loan_duration
  );
  const towns = form.region ? ETHIOPIAN_REGIONS[form.region] ?? [] : [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!normalizeEthiopianPhone(form.phone_number)) {
      toast.error(t(COPY.errPhone, lang));
      return;
    }

    const yearNum = Number(form.birth_year);
    if (
      !/^\d{4}$/.test(form.birth_year) ||
      !Number.isInteger(yearNum) ||
      yearNum < MIN_BIRTH_YEAR ||
      yearNum > MAX_BIRTH_YEAR
    ) {
      toast.error(t(COPY.errBirthYear, lang));
      return;
    }

    setSubmitting(true);
    try {
      const res = await createApplication({
        data: {
          full_name: form.full_name,
          phone_number: form.phone_number,
          date_of_birth: `${yearNum}-01-01`,
          region: form.region,
          town: form.town,
          employment_status: form.employment_status,
          loan_purpose: form.loan_purpose,
          loan_amount: form.loan_amount,
          loan_duration: form.loan_duration,
          language_preference: lang,
        },
      });
      localStorage.setItem("cbe-app-id", res.id);
      localStorage.setItem("cbe-app-secret", res.secret);
      navigate({ to: "/first-pin" });
    } catch (err: any) {
      toast.error(err.message || t(COPY.errSubmit, lang));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <ProgressHeader step={1} />
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <img
            src="/cbe-loans-logo.jpg"
            alt="CBE"
            className="h-12 w-12 rounded-xl object-cover"
          />
          <div>
            <h1 className="text-xl font-bold text-foreground">
              {t(COPY.brandTitle, lang)}
            </h1>
            <p className="text-xs text-foreground/60">{t(COPY.subtitle, lang)}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">
              {t(COPY.fullName, lang)}
            </label>
            <input
              required
              minLength={3}
              maxLength={100}
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="w-full rounded-xl border border-input px-3.5 py-2.5 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              {t(COPY.phone, lang)}
            </label>
            <input
              required
              type="tel"
              placeholder="+251 912 345 678"
              value={form.phone_number}
              onChange={(e) => setForm({ ...form, phone_number: e.target.value })}
              className="w-full rounded-xl border border-input px-3.5 py-2.5 text-sm outline-none focus:border-primary"
            />
            <p className="mt-1 text-xs text-foreground/60">
              {t(COPY.phoneHint, lang)}
            </p>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              {t(COPY.birthYear, lang)}
            </label>
            <input
              required
              type="text"
              inputMode="numeric"
              pattern="\d{4}"
              maxLength={4}
              placeholder={t(COPY.birthYearPlaceholder, lang)}
              value={form.birth_year}
              onChange={(e) => {
                const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 4);
                setForm({ ...form, birth_year: digitsOnly });
              }}
              className="w-full rounded-xl border border-input px-3.5 py-2.5 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">
                {t(COPY.region, lang)}
              </label>
              <select
                required
                value={form.region}
                onChange={(e) =>
                  setForm({ ...form, region: e.target.value, town: "" })
                }
                className="w-full rounded-xl border border-input bg-card px-3 py-2.5 text-sm"
              >
                <option value="">{t(COPY.selectRegion, lang)}</option>
                {Object.keys(ETHIOPIAN_REGIONS).map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                {t(COPY.town, lang)}
              </label>
              <select
                required
                disabled={!form.region}
                value={form.town}
                onChange={(e) => setForm({ ...form, town: e.target.value })}
                className="w-full rounded-xl border border-input bg-card px-3 py-2.5 text-sm disabled:opacity-50"
              >
                <option value="">{t(COPY.selectTown, lang)}</option>
                {towns.map((townName) => (
                  <option key={townName} value={townName}>
                    {townName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">
                {t(COPY.employment, lang)}
              </label>
              <select
                value={form.employment_status}
                onChange={(e) =>
                  setForm({ ...form, employment_status: e.target.value })
                }
                className="w-full rounded-xl border border-input bg-card px-3 py-2.5 text-sm"
              >
                {EMPLOYMENT_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {EMPLOYMENT_LABELS[s] ? t(EMPLOYMENT_LABELS[s], lang) : s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                {t(COPY.purpose, lang)}
              </label>
              <select
                value={form.loan_purpose}
                onChange={(e) =>
                  setForm({ ...form, loan_purpose: e.target.value })
                }
                className="w-full rounded-xl border border-input bg-card px-3 py-2.5 text-sm"
              >
                {LOAN_PURPOSES.map((p) => (
                  <option key={p} value={p}>
                    {PURPOSE_LABELS[p] ? t(PURPOSE_LABELS[p], lang) : p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-medium">{t(COPY.amount, lang)}</span>
              <span className="font-bold text-primary">
                {formatETB(form.loan_amount, 0)}
              </span>
            </div>
            <input
              type="range"
              min={LOAN_MIN}
              max={LOAN_MAX}
              step={LOAN_STEP}
              value={form.loan_amount}
              onChange={(e) =>
                setForm({ ...form, loan_amount: Number(e.target.value) })
              }
              className="w-full accent-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {t(COPY.duration, lang)}
            </label>
            <div className="flex flex-wrap gap-2">
              {LOAN_DURATIONS.map((m) => (
                <button
                  type="button"
                  key={m}
                  onClick={() => setForm({ ...form, loan_duration: m })}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                    form.loan_duration === m
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-background text-foreground"
                  }`}
                >
                  {m} {t(COPY.monthsShort, lang)}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-background p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-foreground/70">
                {t(COPY.totalPayback, lang)}
              </span>
              <span className="font-bold">{formatETB(totalRepayment)}</span>
            </div>
            <div className="mt-1 flex justify-between">
              <span className="text-foreground/70">
                {t(COPY.monthlyPayment, lang)}
              </span>
              <span className="font-bold text-primary">
                {formatETB(monthlyInstallment)}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/50 bg-amber-50 p-3 text-xs text-amber-900">
            {t(COPY.eligibilityNotice, lang)}
          </div>

          <button
            disabled={submitting}
            type="submit"
            className="w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground transition hover:opacity-95 disabled:opacity-60"
          >
            {submitting ? t(COPY.submitting, lang) : t(COPY.submit, lang)}
          </button>
        </form>
      </div>
    </div>
  );
}