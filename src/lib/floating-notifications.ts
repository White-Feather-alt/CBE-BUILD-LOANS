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
{
    id: "marta-kebede",
    rating: 5,
    name: { en: "Marta Kebede", am: "ማርታ ከበደ", om: "Marta Kebede" },
    quote: {
      en: "Used the funds to restock my pharmacy shelves before the weekend rush. Smooth process from start to finish.",
      am: "ከሳምንቱ መጨረሻ ግፊት በፊት የፋርማሲ መደርደሪያዎቼን ለመሙላት ተጠቀምኩበት። ከመጀመሪያው እስከ መጨረሻው ግልጽ ሂደት ነበር።",
      om: "Dhiibbaa dhuma torbanii dura meeshaa faarmaasii koo guutuuf itti fayyadame. Jalqabaa hanga dhumaatti adeemsa salphaa ture.",
    },
  },
  {
    id: "eyob-tesfaye",
    rating: 4,
    name: { en: "Eyob Tesfaye", am: "እዮብ ተስፋዬ", om: "Eyob Tesfaye" },
    quote: {
      en: "Checked the monthly repayment schedule first and knew exactly what to expect before submitting.",
      am: "መጀመሪያ ወርሃዊ የክፍያ መርሃ ግብሩን አየሁ፤ ከማስገባቴ በፊት ምን እንደሚጠበቅ በትክክል አወቅኩ።",
      om: "Jalqaba sagantaa kaffaltii ji'aa ilaale; osoo hin galchin dura maal akkan eegu sirriitti bare.",
    },
  },
  {
    id: "caaltu-daba",
    rating: 5,
    name: { en: "Caaltu Daba", am: "ጫልቱ ዳባ", om: "Caaltu Daba" },
    quote: {
      en: "Switching the page to Afaan Oromoo made every field clear for me and my family.",
      am: "ገጹን ወደ አፋን ኦሮሞ መቀየር ለእኔ እና ለቤተሰቤ እያንዳንዱን መስክ ግልጽ አድርጎታል።",
      om: "Fuula gara Afaan Oromootti jijjiiruun anaafii maatii kootiif dirree hunda ifa godhe.",
    },
  },
  {
    id: "bereket-hailu",
    rating: 5,
    name: { en: "Bereket Hailu", am: "በረከት ኃይሉ", om: "Bereket Hailu" },
    quote: {
      en: "No paperwork headaches or long queues. Everything was handled cleanly on my phone.",
      am: "የወረቀት ድካም ወይም ረጅም ወረፋ የለም። ሁሉም ነገር በስልኬ በንጽህና ተከናውኗል።",
      om: "Rakkoo waraqaa yookaan hiriira dheeraa hin qabu. Wanti hundi bilbila koo irratti qulqullinaan raawwatame.",
    },
  },
  {
    id: "rahel-amare",
    rating: 4,
    name: { en: "Rahel Amare", am: "ራሄል አማረ", om: "Rahel Amare" },
    quote: {
      en: "The 5% flat annual calculation was easy to verify, which gave me peace of mind.",
      am: "የ5% ጠፍጣፋ ዓመታዊ ስሌት ለማረጋገጥ ቀላል ነበር፤ ይህም የአእምሮ ሰላም ሰጠኝ።",
      om: "Shallaggiin waggaa diriiraa 5% mirkaneessuuf salphaa ture; kunis tasgabbii sammuu naaf kenne.",
    },
  },
  {
    id: "abdi-hussein",
    rating: 5,
    name: { en: "Abdi Hussein", am: "አብዲ ሁሴን", om: "Abdi Hussein" },
    quote: {
      en: "Helped cover an urgent delivery order for my transport business without slowing down operations.",
      am: "ስራዬን ሳያስተጓጉል ለትራንስፖርት ንግዴ አስቸኳይ የጭነት ትዕዛዝ ለመሸፈን ረድቶኛል።",
      om: "Hojii koo osoo hin gufachiisin ajaja geejjibaa ariifataa daldala koo uwwisuuf na gargaare.",
    },
  },
  {
    id: "mekdes-worku",
    rating: 5,
    name: { en: "Mekdes Worku", am: "መቅደስ ወርቁ", om: "Mekdes Worku" },
    quote: {
      en: "Short, focused steps and clear prompts. I finished the application during my lunch break.",
      am: "አጭር፣ ያተኮሩ ደረጃዎች እና ግልጽ መመሪያዎች። በምሳ እረፍቴ ማመልከቻውን ጨረስኩ።",
      om: "Tarkaanfii gabaabaa, xiyyeeffannoo qabuu fi qajeelfama ifa ta'e. Yeroo boqonnaa laaqanaa koo iyyannicha xumure.",
    },
  },
  {
    id: "feyisa-lemessa",
    rating: 4,
    name: { en: "Feyisa Lemessa", am: "ፈይሳ ለሜሳ", om: "Feyisa Lemessa" },
    quote: {
      en: "Reliable CbeBirr Plus flow and straightforward confirmation screens. Very solid experience.",
      am: "አስተማማኝ የCbeBirr Plus ሂደት እና ግልጽ የማረጋገጫ ገጾች። በጣም ጥሩ ተሞክሮ።",
      om: "Adeemsa CbeBirr Plus amanamaa fi fuula mirkaneessaa ifa ta'e. Muuxannoo baay'ee gaarii dha.",
    },
  },
  {
    id: "hiwot-negash",
    rating: 5,
    name: { en: "Hiwot Negash", am: "ህይወት ነጋሽ", om: "Hiwot Negash" },
    quote: {
      en: "I appreciated seeing the exact ETB totals up front so I could match them to my monthly sales.",
      am: "ከወርሃዊ ሽያጼ ጋር እንዳዛምደው ትክክለኛውን የETB ድምር አስቀድሜ ማየቴን ወድጄዋለሁ።",
      om: "Gurgurtaa ji'aa koo waliin walsimsiisuuf ida'ama ETB sirrii dursee arguu koo nan jaalladhe.",
    },
  },
  {
    id: "kedir-ahmed",
    rating: 5,
    name: { en: "Kedir Ahmed", am: "ከድር አህመድ", om: "Kedir Ahmed" },
    quote: {
      en: "Fast review and zero confusion about what comes next. Definitely recommend to fellow shop owners.",
      am: "ፈጣን ግምገማ እና በመቀጠል ምን እንደሚመጣ ምንም ግራ መጋባት የለም። ለሌሎች የሱቅ ባለቤቶች በእርግጠኝነት እመክራለሁ።",
      om: "Gamaaggama saffisaa fi waan itti aanu irratti burjaajii tokko illee hin qabu. Abbootii suuqii biroof nan gorsa.",
    },
  },
  {
    id: "tsion-getachew",
    rating: 4,
    name: { en: "Tsion Getachew", am: "ጽዮን ጌታቸው", om: "Tsion Getachew" },
    quote: {
      en: "Clean mobile layout and responsive support when I double-checked my wallet eligibility.",
      am: "የቦርሳዬን ብቁነት ስደግም ንጹህ የሞባይል አቀማመጥ እና ፈጣን ድጋፍ አግኝቻለሁ።",
      om: "Ulaagaa waletii koo yeroon irra deebi'ee ilaale qophii mobaayilaa qulqulluu fi deeggarsa saffisaa argadhe.",
    },
  },
  {
    id: "nebiyu-solomon",
    rating: 5,
    name: { en: "Nebiyu Solomon", am: "ነብዩ ሰሎሞን", om: "Nebiyu Solomon" },
    quote: {
      en: "Everything felt organized and trustworthy. Getting approval without branch delays saved me a whole day.",
      am: "ሁሉም ነገር የተደራጀ እና አስተማማኝ ሆኖ ተሰማኝ። ያለ ቅርንጫፍ መዘግየት ማጽደቅ ማግኘቴ አንድ ሙሉ ቀን አዳነኝ።",
      om: "Wanti hundi qindaa'aa fi amanamaa ture. Osoo dameen hin turin hayyama argachuun guyyaa guutuu naaf hambise.",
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