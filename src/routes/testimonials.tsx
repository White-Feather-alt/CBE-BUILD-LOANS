import { Link, createFileRoute } from "@tanstack/react-router";
import { t, useLang, type LocalizedText } from "../lib/i18n";

export const Route = createFileRoute("/testimonials")({
  component: TestimonialsPage,
});

interface StoryEntry {
  name: LocalizedText;
  location: LocalizedText;
  amount: string;
  quote: LocalizedText;
}

const COPY = {
  title: {
    en: "Customer Stories",
    am: "የደንበኞች ታሪኮች",
    om: "Seenaa Maamiltootaa",
  } satisfies LocalizedText,
  subtitle: {
    en: "How borrowers across Ethiopia use CBE LOANS CREDIT.",
    am: "በኢትዮጵያ ውስጥ ያሉ ተበዳሪዎች CBE LOANS CREDIT እንዴት እንደሚጠቀሙ።",
    om: "Liqeeffattoonni Itoophiyaa guutuu keessaa CBE LOANS CREDIT akkamitti akka fayyadaman.",
  } satisfies LocalizedText,
  cta: {
    en: "Apply Now",
    am: "አሁን ያመልክቱ",
    om: "Amma Iyyadhu",
  } satisfies LocalizedText,
};

const STORIES: StoryEntry[] = [
  {
    name: {
      en: "Selamawit Tadesse",
      am: "ሰላማዊት ታደሰ",
      om: "Selamawit Tadesse",
    },
    location: {
      en: "Bole, Addis Ababa",
      am: "ቦሌ፣ አዲስ አበባ",
      om: "Boolee, Finfinnee",
    },
    amount: "ETB 250,000",
    quote: {
      en: "Applying with my CbeBirr Plus number was straightforward and transparent from start to finish.",
      am: "በCbeBirr Plus ቁጥሬ ማመልከት ከመጀመሪያው እስከ መጨረሻው ቀላል እና ግልጽ ነበር።",
      om: "Lakkoofsa CbeBirr Plus kootiin iyyachuun jalqabaa hanga dhumaatti salphaa fi ifa ture.",
    },
  },
  {
    name: {
      en: "Gemechu Tolera",
      am: "ገመቹ ቶሌራ",
      om: "Gemechu Tolera",
    },
    location: {
      en: "Adama, Oromia",
      am: "አዳማ፣ ኦሮሚያ",
      om: "Adaamaa, Oromiyaa",
    },
    amount: "ETB 120,000",
    quote: {
      en: "Having Afaan Oromoo support and clear monthly ETB calculations made planning my shop restock easy.",
      am: "የአፋን ኦሮሞ ድጋፍ እና ግልጽ ወርሃዊ የETB ስሌቶች የሱቄን ዕቃ መሙላት ቀላል አደረጉልኝ።",
      om: "Deeggarsi Afaan Oromoo fi shallaggiin ETB ji'aa ifa ta'e karoora suuqii koo naaf salphise.",
    },
  },
  {
    name: {
      en: "Dawit Mekonnen",
      am: "ዳዊት መኮንን",
      om: "Dawit Mekonnen",
    },
    location: {
      en: "Bahir Dar, Amhara",
      am: "ባህር ዳር፣ አማራ",
      om: "Bahir Dar, Amaaraa",
    },
    amount: "ETB 500,000",
    quote: {
      en: "The 5% flat annual rate and 18-month schedule fit my business cash flow cleanly.",
      am: "5% ጠፍጣፋ ዓመታዊ ተመን እና የ18 ወር የክፍያ መርሃ ግብር ከንግዴ የገንዘብ ፍሰት ጋር በትክክል ተስማምቷል።",
      om: "Dhalli waggaa diriiraan 5% fi sagantaan ji'a 18 dhangala'a maallaqa daldala koo waliin sirriitti walsime.",
    },
  },
];

function TestimonialsPage() {
  const { lang } = useLang();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-extrabold text-foreground">
        {t(COPY.title, lang)}
      </h1>
      <p className="mt-1 text-sm text-foreground/70">
        {t(COPY.subtitle, lang)}
      </p>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {STORIES.map((s) => (
          <div
            key={s.name.en}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm"
          >
            <p className="text-sm leading-relaxed text-foreground/80">
              “{t(s.quote, lang)}”
            </p>
            <div className="mt-4 border-t border-border pt-3 text-xs">
              <p className="font-bold text-foreground">{t(s.name, lang)}</p>
              <p className="text-foreground/60">
                {t(s.location, lang)} · {s.amount}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <Link
          to="/apply"
          className="inline-block rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
        >
          {t(COPY.cta, lang)}
        </Link>
      </div>
    </div>
  );
}