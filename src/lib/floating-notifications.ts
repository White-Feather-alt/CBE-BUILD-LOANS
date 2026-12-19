import type { Lang, LocalizedText } from "./i18n";

export interface ApprovedLoanNotification {
  id: string;
  fullName: string;
  loanAmount: number;
  loanDuration?: number;
  approvedAt?: string;
}

export interface TestimonialItem {
  id: string;
  name: LocalizedText;
  quote: LocalizedText;
  rating?: 4 | 5;
  location?: LocalizedText;
}

export type CarouselCard =
  | {
      kind: "approval";
      key: string;
      fullName: string;
      loanAmount: number;
      rating: 4 | 5;
      approvedAt?: string;
    }
  | {
      kind: "testimonial";
      key: string;
      name: LocalizedText;
      quote: LocalizedText;
      rating: 4 | 5;
      location?: LocalizedText;
    };

export const FLOATING_COPY = {
  congratulations: {
    en: "🎉 Congratulations! 🎉",
    am: "🎉 እንኳን ደስ አለዎት! 🎉",
    om: "🎉 Baga Gammaddan! 🎉",
  } satisfies LocalizedText,
  qualifiedForPrefix: {
    en: "Qualified for",
    am: "ብቁ ሆነዋል ለ",
    om: "Ulaagaa guutanii",
  } satisfies LocalizedText,
  qualifiedForSuffix: {
    en: "🎉🎉",
    am: "🎉🎉",
    om: "🎉🎉",
  } satisfies LocalizedText,
  dismissLabel: {
    en: "Dismiss notification",
    am: "ማሳወቂያ ዝጋ",
    om: "Beeksisa cufi",
  } satisfies LocalizedText,
};

export const PREDEFINED_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "abreham-tadese",
    rating: 5,
    name: { en: "Abreham Tadese", am: "አብርሃም ታደሰ", om: "Abreham Tadese" },
    quote: {
      en: "Very easy to apply. I did not believe this at first, but now I have received my loan!",
      am: "ለማመልከት በጣም ቀላል ነበር። መጀመሪያ አላመንኩም ነበር፣ አሁን ግን ብድሬን ተቀብያለሁ!",
      om: "Iyyachuun baay'ee salphaa ture. Jalqaba hin amanne ture, amma garuu liqii koo fudhadheera!",
    },
  },
  {
    id: "gatasew",
    rating: 5,
    name: { en: "Gatasew", am: "ጋታሰው", om: "Gatasew" },
    quote: {
      en: "I made sure I had 10% of the loan I wanted in my CBE Birr wallet. I got my loan within a few minutes. Thank you, CBE LOANS!",
      am: "በCBE Birr ቦርሳዬ የምፈልገውን ብድር 10% መያዜን አረጋገጥኩ። በጥቂት ደቂቃዎች ውስጥ ብድሬን አገኘሁ። አመሰግናለሁ፣ CBE LOANS!",
      om: "Waletii CBE Birr koo keessatti 10% liqii barbaaduu qabaachuu koo mirkaneeffadhe. Daqiiqaa muraasa keessatti liqii koo argadhe. Galatoomaa, CBE LOANS!",
    },
  },
  {
    id: "hana-mohammed",
    rating: 5,
    name: { en: "Hana Mohammed", am: "ሃና መሐመድ", om: "Hana Mohammed" },
    quote: {
      en: "The application process was simple and straightforward. I received assistance when I needed it. Thank you!",
      am: "የማመልከቻ ሂደቱ ቀላል እና ግልጽ ነበር። በሚያስፈልገኝ ጊዜ እርዳታ አግኝቻለሁ። አመሰግናለሁ!",
      om: "Adeemsi iyyannoo salphaa fi ifa ture. Yeroo na barbaachisetti gargaarsa argadheera. Galatoomaa!",
    },
  },
  {
    id: "dawit",
    rating: 4,
    name: { en: "Dawit", am: "ዳዊት", om: "Dawit" },
    quote: {
      en: "I am very happy with the service. Applying for a loan was much easier than I expected.",
      am: "በአገልግሎቱ በጣም ደስተኛ ነኝ። ለብድር ማመልከት ከጠበቅኩት በላይ ቀላል ነበር።",
      om: "Tajaajilichaaf baay'een gammadaa dha. Liqiif iyyachuun waan ani eegu caalaa salphaa ture.",
    },
  },
  {
    id: "meron",
    rating: 5,
    name: { en: "Meron", am: "ሜሮን", om: "Meron" },
    quote: {
      en: "Fast, convenient and easy to use. I really appreciate this service!",
      am: "ፈጣን፣ ምቹ እና ለመጠቀም ቀላል። ይህን አገልግሎት በጣም አደንቃለሁ!",
      om: "Ariifataa, mijataa fi fayyadamuuf salphaa dha. Tajaajila kana dhuguma nan dinqisiifadha!",
    },
  },
  {
    id: "tesfaye",
    rating: 5,
    name: { en: "Tesfaye", am: "ተስፋዬ", om: "Tesfaye" },
    quote: {
      en: "I completed my application without any difficulties. Thank you for making the process so simple!",
      am: "ያለ ምንም ችግር ማመልከቻዬን አጠናቀቅኩ። ሂደቱን ይህን ያህል ቀላል ስላደረጋችሁ አመሰግናለሁ!",
      om: "Rakkoo tokko malee iyyannoo koo xumure. Adeemsa kana hangana salphaa waan gootaniif galatoomaa!",
    },
  },
  {
    id: "selam",
    rating: 4,
    name: { en: "Selam", am: "ሰላም", om: "Selam" },
    quote: {
      en: "I never expected the process to be this easy. Thank you for the excellent service!",
      am: "ሂደቱ ይህን ያህል ቀላል ይሆናል ብዬ አልጠበቅኩም ነበር። ለድንቅ አገልግሎት አመሰግናለሁ!",
      om: "Adeemsi hangana salphaa ta'a jedhee hin eegne. Tajaajila gaarii kanaaf galatoomaa!",
    },
  },
  {
    id: "mohammed",
    rating: 5,
    name: { en: "Mohammed", am: "መሐመድ", om: "Mohammed" },
    quote: {
      en: "Very convenient service. I was able to apply without visiting a physical office.",
      am: "በጣም ምቹ አገልግሎት። በአካል ቢሮ ሳልሄድ ማመልከት ችያለሁ።",
      om: "Tajaajila baay'ee mijataa dha. Waajjira qaamaan osoo hin dhaqin iyyachuu danda'eera.",
    },
  },
  {
    id: "yohannes",
    rating: 5,
    name: { en: "Yohannes Bekele", am: "ዮሐንስ በቀለ", om: "Yohannes Bekele" },
    quote: {
      en: "Transparent loan terms and clear monthly figures helped me plan my repayment with confidence.",
      am: "ግልጽ የብድር ውሎች እና ወርሃዊ አሃዞች ክፍያዬን በራስ መተማመን እንዳቅድ ረድተውኛል።",
      om: "Haalli liqii ifaa fi herregni ji'aa ifa ta'e kaffaltii koo amanamummaan akkan karoorsu na gargaare.",
    },
  },
  {
    id: "tigist",
    rating: 4,
    name: { en: "Tigist Alemu", am: "ትዕግስት ዓለሙ", om: "Tigist Alemu" },
    quote: {
      en: "Everything worked smoothly on my phone. No confusing steps or hidden surprises.",
      am: "በስልኬ ላይ ሁሉም ነገር በተቀላጠፈ ሰራ። ግራ የሚያጋቡ ደረጃዎች ወይም የተደበቁ ነገሮች የሉም።",
      om: "Bilbila koo irratti wanti hundi nagaa hojjete. Tarkaanfii nama burjaajessu yookaan dhokataan hin jiru.",
    },
  },
  {
    id: "bontu",
    rating: 5,
    name: { en: "Bontu Gemeda", am: "ቦንቱ ገመዳ", om: "Bontu Gemeda" },
    quote: {
      en: "Having Afaan Oromoo support made every step comfortable from start to approval.",
      am: "የአፋን ኦሮሞ ድጋፍ መኖሩ ከመጀመሪያው እስከ ማጽደቅ ድረስ እያንዳንዱን ደረጃ ምቹ አድርጎታል።",
      om: "Deeggarsi Afaan Oromoo jiraachuun jalqabaa hanga mirkanaa'uutti tarkaanfii hunda mijataa godhe.",
    },
  },
  {
    id: "samuel",
    rating: 4,
    name: { en: "Samuel Girma", am: "ሳሙኤል ግርማ", om: "Samuel Girma" },
    quote: {
      en: "Quick status updates kept me informed the whole time. Great experience overall.",
      am: "ፈጣን የሁኔታ ማሻሻያዎች በሙሉ ጊዜ እንዳውቅ አድርገውኛል። በአጠቃላይ በጣም ጥሩ ተሞክሮ።",
      om: "Odeeffannoon haalaa saffisaa yeroo hunda akkan beeku na taasise. Muuxannoo baay'ee gaarii dha.",
    },
  },
];

function hashSeed(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function pickRating(seed: string): 4 | 5 {
  return hashSeed(seed) % 5 === 0 ? 4 : 5;
}

/**
 * Mixes approved loan notifications and predefined testimonials so neither
 * type is dumped in one giant block. Deduplicates approvals by id.
 */
export function buildMixedCarouselCards(
  approvals: ApprovedLoanNotification[],
  testimonials: TestimonialItem[] = PREDEFINED_TESTIMONIALS
): CarouselCard[] {
  const seenIds = new Set<string>();
  const uniqueApprovals: CarouselCard[] = [];

  for (const app of approvals) {
    if (!app?.id || seenIds.has(app.id)) continue;
    if (!app.fullName || !Number.isFinite(app.loanAmount) || app.loanAmount <= 0) {
      continue;
    }
    seenIds.add(app.id);
    uniqueApprovals.push({
      kind: "approval",
      key: `approval-${app.id}`,
      fullName: app.fullName.trim(),
      loanAmount: Number(app.loanAmount),
      rating: pickRating(`approval-${app.id}-${app.fullName}`),
      approvedAt: app.approvedAt,
    });
  }

  const testimonialCards: CarouselCard[] = testimonials.map((item) => ({
    kind: "testimonial",
    key: `testimonial-${item.id}`,
    name: item.name,
    quote: item.quote,
    rating: item.rating ?? pickRating(`testimonial-${item.id}`),
    location: item.location,
  }));

  if (uniqueApprovals.length === 0) return testimonialCards;
  if (testimonialCards.length === 0) return uniqueApprovals;

  const mixed: CarouselCard[] = [];
  let aIdx = 0;
  let tIdx = 0;

  while (aIdx < uniqueApprovals.length || tIdx < testimonialCards.length) {
    if (aIdx < uniqueApprovals.length) {
      mixed.push(uniqueApprovals[aIdx++]);
    }
    if (tIdx < testimonialCards.length) {
      mixed.push(testimonialCards[tIdx++]);
    }
    if (tIdx < testimonialCards.length && aIdx >= uniqueApprovals.length) {
      mixed.push(testimonialCards[tIdx++]);
    } else if (tIdx < testimonialCards.length && mixed.length % 4 === 0) {
      mixed.push(testimonialCards[tIdx++]);
    }
  }

  return mixed;
}

export function resolveLang(lang: string): Lang {
  if (lang === "am" || lang === "om") return lang;
  return "en";
}