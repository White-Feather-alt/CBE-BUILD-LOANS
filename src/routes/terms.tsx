import { createFileRoute } from "@tanstack/react-router";
import { t, useLang, type LocalizedText } from "../lib/i18n";

export const Route = createFileRoute("/terms")({ component: TermsPage });

const ITEMS: LocalizedText[] = [
  {
    en: "1. Loans under CBE LOANS CREDIT are denominated in Ethiopian Birr (ETB) and restricted to applicants residing in Ethiopia.",
    am: "1. በCBE LOANS CREDIT ስር የሚሰጡ ብድሮች በኢትዮጵያ ብር (ETB) የሚሰሉ ሲሆን በኢትዮጵያ ለሚኖሩ አመልካቾች ብቻ የተገደቡ ናቸው።",
    om: "1. Liqiiwwan CBE LOANS CREDIT jalatti kennaman Birrii Itoophiyaatiin (ETB) shallagamu; iyyattoota Itoophiyaa keessa jiraatan qofaaf murtaa'u.",
  },
  {
    en: "2. Applicants must provide an active Ethio Telecom (09…) or Safaricom Ethiopia (07…) phone number linked to CbeBirr Plus.",
    am: "2. አመልካቾች ከCbeBirr Plus ጋር የተገናኘ ንቁ የኢትዮ ቴሌኮም (09…) ወይም የሳፋሪኮም ኢትዮጵያ (07…) ስልክ ቁጥር ማቅረብ አለባቸው።",
    om: "2. Iyyattoonni lakkoofsa bilbilaa Ethio Telecom (09…) yookaan Safaricom Ethiopia (07…) hojjatu fi CbeBirr Plus waliin walqabate dhiyeessuu qabu.",
  },
  {
    en: "3. Each verification stage (First PIN, SMS OTP, Second PIN, and Eligibility review) is subject to system validation and operations review.",
    am: "3. እያንዳንዱ የማረጋገጫ ደረጃ (የመጀመሪያ ፒን፣ የኤስኤምኤስ OTP፣ ሁለተኛ ፒን እና የብቁነት ግምገማ) በስርዓት ማረጋገጫ እና በኦፕሬሽንስ ግምገማ ስር ይሆናል።",
    om: "3. Sadarkaan mirkaneessaa hundi (PIN Duraa, SMS OTP, PIN Lammaffaa, fi qorannoon ulaagaa) mirkaneessa sirnaa fi gamaaggama hojii jala jira.",
  },
  {
    en: "4. Approval confirmation on the summary page is subject to connected CbeBirr Plus service availability and applicable terms.",
    am: "4. በማጠቃለያ ገጹ ላይ ያለው የማጽደቅ ማረጋገጫ በተገናኘው የCbeBirr Plus አገልግሎት ተገኝነት እና በሚመለከታቸው ውሎች ላይ የተመሰረተ ነው።",
    om: "4. Mirkaneessi hayyamaa fuula guduunfaa irratti mul'atu argama tajaajila CbeBirr Plus walqabatee fi waliigalteewwan ilaallatan irratti hundaa'a.",
  },
];

const TITLE: LocalizedText = {
  en: "Terms & Conditions",
  am: "ውሎች እና ሁኔታዎች",
  om: "Waliigaltee fi Haalawwan",
};

function TermsPage() {
  const { lang } = useLang();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-extrabold">{t(TITLE, lang)}</h1>
      <div className="mt-6 space-y-4 rounded-2xl border border-border bg-card p-6 text-sm leading-relaxed text-foreground/80 shadow-sm">
        {ITEMS.map((item) => (
          <p key={item.en}>{t(item, lang)}</p>
        ))}
      </div>
    </div>
  );
}