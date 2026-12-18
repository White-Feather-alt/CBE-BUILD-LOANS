import { Link, createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Zap, Globe, Smartphone } from "lucide-react";
import { t, useLang, type LocalizedText } from "../lib/i18n";

export const Route = createFileRoute("/")({ component: HomePage });

const COPY = {
  badge: {
    en: "ETHIOPIA · ETB 10,000 – ETB 4,000,000",
    am: "ኢትዮጵያ · ከብር 10,000 – ብር 4,000,000",
    om: "ITOOPHIYAA · ETB 10,000 – ETB 4,000,000"
  } satisfies LocalizedText,
  heroTitle: {
    en: "Instant Digital Credit via CbeBirr Plus",
    am: "በCbeBirr Plus ፈጣን ዲጂታል ብድር",
    om: "Liqii Diijitaalaa Saffisaa CbeBirr Plus Waliin"
  } satisfies LocalizedText,
  heroSub: {
    en: "Transparent 5% flat annual interest, flexible 6–36 month repayment terms, and real-time verification across all 14 Ethiopian regions.",
    am: "ግልጽ 5% ዓመታዊ ወለድ፣ ከ6–36 ወራት የመክፈያ ጊዜ እና በ14ቱም የኢትዮጵያ ክልሎች ፈጣን ማረጋገጫ።",
    om: "Dhala waggaa 5% ifa ta'e, yeroo kaffaltii ji'a 6–36 fi mirkaneessa saffisaa naannolee Itoophiyaa 14 hundatti."
  } satisfies LocalizedText,
  cta: {
    en: "Start Loan Application",
    am: "የብድር ማመልከቻ ይጀምሩ",
    om: "Iyyannoo Liqii Jalqabi"
  } satisfies LocalizedText
};

function HomePage() {
  const { lang } = useLang();

  return (
    <div>
      <section className="relative overflow-hidden bg-foreground text-primary-foreground">
        <img
          src="/cbe-tower.jpg"
          alt="CBE Headquarters Tower"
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
              View Loan Policy
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-4">
          {[
            { icon: Zap, title: "Fast Origination", desc: "6-step guided application with real-time stage updates." },
            { icon: Smartphone, title: "CbeBirr Plus Ready", desc: "Seamless PIN and OTP verification tied to your mobile wallet." },
            { icon: Globe, title: "Trilingual Support", desc: "Available in English, Amharic (አማርኛ), and Afaan Oromoo." },
            { icon: ShieldCheck, title: "5% Flat Annual Rate", desc: "Clear repayment schedule with zero hidden surprise fees." }
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <item.icon className="h-6 w-6 text-primary" />
              <h2 className="mt-3 text-base font-bold">{item.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-foreground/70">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <img
            src="/cbe-customers.jpg"
            alt="Customers using CbeBirr Plus"
            className="h-72 w-full rounded-2xl object-cover shadow-md"
          />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">CbeBirr Plus</span>
            <h2 className="mt-2 text-2xl font-bold">Built for Merchants, Professionals & Households</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75">
              Whether stocking inventory in Addis Ababa or Bahir Dar, covering school fees in Hawassa or Jimma, or handling urgent medical needs, apply in ETB in minutes.
            </p>
            <div className="mt-5 flex gap-4 text-sm font-semibold">
              <Link to="/testimonials" className="text-primary underline">Customer Stories</Link>
              <Link to="/terms" className="text-foreground/70 underline">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}