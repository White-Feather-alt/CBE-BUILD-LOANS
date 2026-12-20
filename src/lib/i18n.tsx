import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "am" | "om";

const STORAGE_KEY = "cbe_loans_lang";

export const translations = {
  en: {
    // Navbar
    brandName: "CBE LOANS CREDIT",
    navApply: "Apply",
    navLoanPolicy: "Loan Policy",
    navTestimonials: "Testimonials",
    navTerms: "Terms",
    navMenuToggle: "Toggle navigation menu",
    langLabel: "Language",

    // Common actions
    btnContinue: "Continue",
    btnContinueCbeBirr: "Continue With CbeBirr Plus",
    btnSubmit: "Submit Application",
    btnBack: "Back",
    btnNext: "Next",
    btnCancel: "Cancel",
    btnSave: "Save",
    btnClose: "Close",
    loading: "Loading...",

    // Application form
    applyTitle: "Loan Application",
    applySubtitle: "Fill in your details to check eligibility and continue.",
    labelFullName: "Full Name",
    labelPhone: "Phone Number",
    labelDob: "Year of Birth",
    labelRegion: "Region",
    labelTown: "Town / City",
    labelEmployment: "Employment Status",
    labelPurpose: "Loan Purpose",
    labelAmount: "Loan Amount",
    labelDuration: "Repayment Duration",
    monthsShort: "mo",
    totalPayback: "Total Payback (5% flat/yr)",
    monthlyPayment: "Monthly Payment",
    eligibilityNotice:
      "You should maintain a sufficient balance in your CbeBirr Plus wallet for automatic eligibility from the system.",

    // Verification / PIN / OTP screens
    eligibilityTitle: "Checking Eligibility",
    firstPinTitle: "Enter PIN",
    otpTitle: "Enter OTP Verification Code",
    secondPinTitle: "Confirm PIN",
    errRequired: "This field is required.",
    errInvalidPhone: "Please enter a valid phone number.",
    errGeneric: "Something went wrong. Please try again.",
  },
  am: {
    // Navbar
    brandName: "ሲቢኢ ብድር ክሬዲት",
    navApply: "ያመልክቱ",
    navLoanPolicy: "የብድር ፖሊሲ",
    navTestimonials: "ምስክርነቶች",
    navTerms: "ደንቦች",
    navMenuToggle: "የማውጫ ምናሌን ይክፈቱ",
    langLabel: "ቋንቋ",

    // Common actions
    btnContinue: "ቀጥል",
    btnContinueCbeBirr: "በ CbeBirr Plus ቀጥል",
    btnSubmit: "ማመልከቻ አስገባ",
    btnBack: "ተመለስ",
    btnNext: "ቀጣይ",
    btnCancel: "ሰርዝ",
    btnSave: "አስቀምጥ",
    btnClose: "ዝጋ",
    loading: "በመጫን ላይ...",

    // Application form
    applyTitle: "የብድር ማመልከቻ",
    applySubtitle: "ብቁነትዎን ለማረጋገጥ እና ለመቀጠል ዝርዝርዎን ይሙሉ።",
    labelFullName: "ሙሉ ስም",
    labelPhone: "ስልክ ቁጥር",
    labelDob: "የትውልድ ዓመት",
    labelRegion: "ክልል",
    labelTown: "ከተማ",
    labelEmployment: "የስራ ሁኔታ",
    labelPurpose: "የብድር ዓላማ",
    labelAmount: "የብድር መጠን",
    labelDuration: "የመክፈያ ጊዜ",
    monthsShort: "ወር",
    totalPayback: "ጠቅላላ ተመላሽ (5% በዓመት)",
    monthlyPayment: "ወርሃዊ ክፍያ",
    eligibilityNotice:
      "ከሲስተሙ በራስ-ሰር ብቁ ለመሆን በ CbeBirr Plus ቦርሳዎ ውስጥ በቂ ቀሪ ሂሳብ ሊኖርዎት ይገባል።",

    // Verification / PIN / OTP screens
    eligibilityTitle: "ብቁነት በመረጋገጥ ላይ",
    firstPinTitle: "ፒን ያስገቡ",
    otpTitle: "የማረጋገጫ ኮድ (OTP) ያስገቡ",
    secondPinTitle: "ፒን ያረጋግጡ",
    errRequired: "ይህ መስክ አስፈላጊ ነው።",
    errInvalidPhone: "እባክዎ ትክክለኛ ስልክ ቁጥር ያስገቡ።",
    errGeneric: "ችግር ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።",
  },
  om: {
    // Navbar
    brandName: "CBE LOANS CREDIT",
    navApply: "Iyyadhu",
    navLoanPolicy: "Imaammata Liqii",
    navTestimonials: "Ragaalee",
    navTerms: "Seeraa fi Dambii",
    navMenuToggle: "Menu banaa / cufaa",
    langLabel: "Afaan",

    // Common actions
    btnContinue: "Itti Fufi",
    btnContinueCbeBirr: "CbeBirr Plus waliin Itti Fufi",
    btnSubmit: "Iyyannoo Ergi",
    btnBack: "Duubatti",
    btnNext: "Itti Aanu",
    btnCancel: "Haquu",
    btnSave: "Olkaa'i",
    btnClose: "Cufi",
    loading: "Fe'amaa jira...",

    // Application form
    applyTitle: "Iyyannoo Liqii",
    applySubtitle: "Ulaagaa kee mirkaneessuuf odeeffannoo kee guuti.",
    labelFullName: "Maqaa Guutuu",
    labelPhone: "Lakkoofsa Bilbilaa",
    labelDob: "Waggaa Dhalootaa",
    labelRegion: "Naannoo",
    labelTown: "Magaalaa",
    labelEmployment: "Haala Hojii",
    labelPurpose: "Kaayyoo Liqii",
    labelAmount: "Hamma Liqii",
    labelDuration: "Yeroo Kaffaltii",
    monthsShort: "ji'a",
    totalPayback: "Kaffaltii Waliigalaa (5% waggaatti)",
    monthlyPayment: "Kaffaltii Ji'aa",
    eligibilityNotice:
      "Sirnicharraa ofumaan ulaagaa guutuuf kiisii CbeBirr Plus kee keessatti maallaqa gahaa qabaachuu qabda.",

    // Verification / PIN / OTP screens
    eligibilityTitle: "Ulaagaa Mirkaneessaa Jira",
    firstPinTitle: "PIN Galchi",
    otpTitle: "Koodii Mirkaneessaa (OTP) Galchi",
    secondPinTitle: "PIN Mirkaneessi",
    errRequired: "Dirqama guutamuu qaba.",
    errInvalidPhone: "Lakkoofsa bilbilaa sirrii galchi.",
    errGeneric: "Dogoggorri uumameera. Maaloo irra deebi'ii yaali.",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
}

export type LocalizedText = Partial<Record<Lang, string>> & { en: string };

/** Standalone helper for LocalizedText objects (used in index.tsx, etc.) */
export function t(text: LocalizedText, lang: Lang): string {
  return text[lang] ?? text.en;
}

/** Alias so __root.tsx works without changing its import */
export const I18nProvider = LangProvider;

const LangContext = createContext<LangContextValue | null>(null);

function isValidLang(value: string | null): value is Lang {
  return value === "en" || value === "am" || value === "om";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Load saved language on the client only (SSR-safe)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isValidLang(saved)) {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage access errors
    }
  };

  const value = useMemo<LangContextValue>(() => {
    const dict = translations[lang] ?? translations.en;
    return {
      lang,
      setLang,
      t: (key: TranslationKey) => dict[key] ?? translations.en[key] ?? key,
    };
  }, [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) {
    throw new Error("useLang must be used inside <LangProvider>");
  }
  return ctx;
}