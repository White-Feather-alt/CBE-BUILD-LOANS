import { Link } from "@tanstack/react-router";
import { t, useLang, type LocalizedText } from "../lib/i18n";

const COPY = {
  brand: {
    en: "CBE LOANS CREDIT",
    am: "ሲቢኢ ብድር ክሬዲት",
    om: "CBE LOANS CREDIT",
  } satisfies LocalizedText,
  tagline: {
    en: "Instant ETB digital credit workflows with CbeBirr Plus verification across Ethiopia.",
    am: "በCbeBirr Plus ማረጋገጫ በኢትዮጵያ ውስጥ ፈጣን የብር ዲጂታል ብድር አገልግሎት።",
    om: "Tajaajila liqii diijitaalaa ETB saffisaa mirkaneessa CbeBirr Plus waliin Itoophiyaa keessatti.",
  } satisfies LocalizedText,
  navHeading: {
    en: "Navigation",
    am: "መቃኛ",
    om: "Qajeelcha",
  } satisfies LocalizedText,
  apply: {
    en: "Apply",
    am: "ያመልክቱ",
    om: "Iyyadhu",
  } satisfies LocalizedText,
  loanPolicy: {
    en: "Loan Policy",
    am: "የብድር ፖሊሲ",
    om: "Imaammata Liqii",
  } satisfies LocalizedText,
  testimonials: {
    en: "Testimonials",
    am: "ምስክርነቶች",
    om: "Ragaalee",
  } satisfies LocalizedText,
  terms: {
    en: "Terms",
    am: "ደንቦች",
    om: "Seeraa fi Dambii",
  } satisfies LocalizedText,
  rateNote: {
    en: "5% flat annual interest · 6–36 month repayment terms.",
    am: "5% ቋሚ ዓመታዊ ወለድ · የ6–36 ወራት የመክፈያ ጊዜ።",
    om: "Dhala waggaa 5% dhaabbataa · yeroo kaffaltii ji'a 6–36.",
  } satisfies LocalizedText,
  copyright: {
    en: "All rights reserved.",
    am: "መብቱ በህግ የተጠበቀ ነው።",
    om: "Mirgi hundinuu eegamaadha.",
  } satisfies LocalizedText,
};

export function Footer() {
  const { lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card text-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div className="space-y-3">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <img
              src="/cbe-loans-logo.jpeg"
              alt={t(COPY.brand, lang)}
              className="h-9 w-9 rounded-lg object-cover"
            />
            <span className="text-sm font-extrabold tracking-tight text-primary">
              {t(COPY.brand, lang)}
            </span>
          </Link>
          <p className="max-w-sm text-xs leading-relaxed text-foreground/70">
            {t(COPY.tagline, lang)}
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-foreground/60">
            {t(COPY.navHeading, lang)}
          </h2>
          <ul className="mt-3 space-y-2 text-sm font-medium">
            <li>
              <Link to="/apply" className="hover:text-primary">
                {t(COPY.apply, lang)}
              </Link>
            </li>
            <li>
              <Link to="/loan-policy" className="hover:text-primary">
                {t(COPY.loanPolicy, lang)}
              </Link>
            </li>
            <li>
              <Link to="/testimonials" className="hover:text-primary">
                {t(COPY.testimonials, lang)}
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-primary">
                {t(COPY.terms, lang)}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2 text-xs text-foreground/70">
          <p className="font-semibold text-foreground">{t(COPY.rateNote, lang)}</p>
          <p>
            © {year} {t(COPY.brand, lang)}. {t(COPY.copyright, lang)}
          </p>
        </div>
      </div>
    </footer>
  );
}