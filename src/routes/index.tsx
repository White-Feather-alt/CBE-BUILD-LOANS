import { Link, createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Zap, Globe, Smartphone, type LucideIcon } from "lucide-react";
import { t, useLang, type LocalizedText } from "../lib/i18n";

export const Route = createFileRoute("/")({ component: HomePage });

interface FeatureItem {
  key: string;
  icon: LucideIcon;
  title: LocalizedText;
  desc: LocalizedText;
}

const COPY = {
  badge: {
    en: "ETHIOPIA · ETB 10,000 – ETB 4,000,000",
    am: "ኢትዮጵያ · ከብር 10,000 – ብር 4,000,000",
    om: "ITOOPHIYAA · ETB 10,000 – ETB 4,000,000",
  } satisfies LocalizedText,
  heroTitle: {
    en: "Instant Digital Credit via CbeBirr Plus",
    am: "በCbeBirr Plus ፈጣን ዲጂታል ብድር",
    om: "Liqii Diijitaalaa Saffisaa CbeBirr Plus Waliin",
  } satisfies LocalizedText,
  heroSub: {
    en: "Transparent 5% flat annual interest, flexible 6–36 month repayment terms, and real-time verification across all 14 Ethiopian regions.",
    am: "ግልጽ 5% ዓመታዊ ወለድ፣ ከ6–36 ወራት የመክፈያ ጊዜ እና በ14ቱም የኢትዮጵያ ክልሎች ፈጣን ማረጋገጫ።",
    om: "Dhala waggaa 5% ifa ta'e, yeroo kaffaltii ji'a 6–36 fi mirkaneessa saffisaa naannolee Itoophiyaa 14 hundatti.",
  } satisfies LocalizedText,
  heroAlt: {
    en: "CBE Headquarters Tower",
    am: "የኢትዮጵያ ንግድ ባንክ ዋና መስሪያ ቤት ህንጻ",
    om: "Gamoo Waajjira Muummee CBE",
  } satisfies LocalizedText,
  cta: {
    en: "Start Loan Application",
    am: "የብድር ማመልከቻ ይጀምሩ",
    om: "Iyyannoo Liqii Jalqabi",
  } satisfies LocalizedText,
  viewPolicy: {
    en: "View Loan Policy",
    am: "የብድር ፖሊሲ ይመልከቱ",
    om: "Imaammata Liqii Ilaali",
  } satisfies LocalizedText,
  customersAlt: {
    en: "Customers using CbeBirr Plus",
    am: "CbeBirr Plus የሚጠቀሙ ደንበኞች",
    om: "Maamiltoota CbeBirr Plus fayyadaman",
  } satisfies LocalizedText,
  sectionEyebrow: {
    en: "CbeBirr Plus",
    am: "CbeBirr Plus",
    om: "CbeBirr Plus",
  } satisfies LocalizedText,
  sectionTitle: {
    en: "Built for Merchants, Professionals & Households",
    am: "ለነጋዴዎች፣ ለባለሙያዎች እና ለቤተሰቦች የተሰራ",
    om: "Daldaltoota, Ogeessotaa fi Maatiif Kan Qophaa'e",
  } satisfies LocalizedText,
  sectionBody: {
    en: "Whether stocking inventory in Addis Ababa or Bahir Dar, covering school fees in Hawassa or Jimma, or handling urgent medical needs, apply in ETB in minutes.",
    am: "በአዲስ አበባ ወይም በባህር ዳር እቃ ለማከማቸት፣ በሀዋሳ ወይም በጅማ የትምህርት ክፍያ ለመሸፈን፣ ወይም አስቸኳይ የህክምና ፍላጎትን ለማሟላት በጥቂት ደቂቃዎች በብር ያመልክቱ።",
    om: "Finfinnee ykn Baahir Daaritti meeshaa kuusuuf, Hawaasaa ykn Jimmaatti kaffaltii barumsaa uwwisuuf, ykn yaala hatattamaa furuuf daqiiqaa muraasa keessatti ETB dhaan iyyadhu.",
  } satisfies LocalizedText,
  testimonialsLink: {
    en: "Customer Stories",
    am: "የደንበኞች ምስክርነቶች",
    om: "Seenaa Maamiltootaa",
  } satisfies LocalizedText,
  termsLink: {
    en: "Terms & Conditions",
    am: "ደንቦች እና ሁኔታዎች",
    om: "Seeraa fi Haalawwan",
  } satisfies LocalizedText,
};

const FEATURES: FeatureItem[] = [
  {
    key: "origination",
    icon: Zap,
    title: {
      en: "Fast Origination",
      am: "ፈጣን አጀማመር",
      om: "Jalqabbii Saffisaa",
    },
    desc: {
      en: "6-step guided application with real-time stage updates.",
      am: "በቅጽበት የደረጃ ማሻሻያዎች ያለው የ6-ደረጃ ማመልከቻ።",
      om: "Iyyannoo tarkaanfii 6 qajeelfamaa odeeffannoo sadarkaa yeroo sirrii qabu.",
    },
  },
  {
    key: "wallet",
    icon: Smartphone,
    title: {
      en: "CbeBirr Plus Ready",
      am: "ለCbeBirr Plus ዝግጁ",
      om: "CbeBirr Plus'f Qophii",
    },
    desc: {
      en: "Seamless PIN and OTP verification tied to your mobile wallet.",
      am: "ከሞባይል ቦርሳዎ ጋር የተሳሰረ ቀላል የPIN እና የOTP ማረጋገጫ።",
      om: "Mirkaneessa PIN fi OTP salphaa kiisii mobaayila kee waliin walqabate.",
    },
  },
  {
    key: "trilingual",
    icon: Globe,
    title: {
      en: "Trilingual Support",
      am: "የሶስት ቋንቋ ድጋፍ",
      om: "Deeggarsa Afaan Sadii",
    },
    desc: {
      en: "Available in English, Amharic (አማርኛ), and Afaan Oromoo.",
      am: "በእንግሊዝኛ፣ በአማርኛ እና በአፋን ኦሮሞ ይገኛል።",
      om: "Ingiliffa, Amaariffa (አማርኛ) fi Afaan Oromootiin ni argama.",
    },
  },
  {
    key: "rate",
    icon: ShieldCheck,
    title: {
      en: "5% Flat Annual Rate",
      am: "5% ቋሚ ዓመታዊ ወለድ",
      om: "Dhala Waggaa 5% Dhaabbataa",
    },
    desc: {
      en: "Clear repayment schedule with zero hidden surprise fees.",
      am: "ግልጽ የመክፈያ መርሃ ግብር ያለምንም የተደበቁ ክፍያዎች።",
      om: "Sagantaa kaffaltii ifa ta'e kan kaffaltii dhokataa hin qabne.",
    },
  },
];

function HomePage() {
  const { lang } = useLang();

  return (
    <div>
      <section className="relative overflow-hidden bg-foreground text-primary-foreground">
        <img
          src="/cbe-tower.jpg"
          alt={t(COPY.heroAlt, lang)}
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-6xl bg-gradient-to-br from-primary/75 via-foreground/85 to-foreground/90 px-4 py-20 sm:py-28">
          <span className="inline-block rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-accent-foreground">
            {t(COPY.badge, lang)}
          </span>
          <h1 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            {t(COPY.heroTitle, lang)}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
            {t(COPY.heroSub, lang)}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/apply"
              className="rounded-xl bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground shadow-lg transition hover:opacity-95"
            >
              {t(COPY.cta, lang)}
            </Link>
            <Link
              to="/loan-policy"
              className="rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              {t(COPY.viewPolicy, lang)}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-4">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.key}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm"
              >
                <Icon className="h-6 w-6 text-primary" />
                <h2 className="mt-3 text-base font-bold">{t(item.title, lang)}</h2>
                <p className="mt-1 text-xs leading-relaxed text-foreground/70">
                  {t(item.desc, lang)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <img
            src="/cbe-customers.jpg"
            alt={t(COPY.customersAlt, lang)}
            className="h-72 w-full rounded-2xl object-cover shadow-md"
          />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              {t(COPY.sectionEyebrow, lang)}
            </span>
            <h2 className="mt-2 text-2xl font-bold">{t(COPY.sectionTitle, lang)}</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75">
              {t(COPY.sectionBody, lang)}
            </p>
            <div className="mt-5 flex gap-4 text-sm font-semibold">
              <Link to="/testimonials" className="text-primary underline">
                {t(COPY.testimonialsLink, lang)}
              </Link>
              <Link to="/terms" className="text-foreground/70 underline">
                {t(COPY.termsLink, lang)}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}