export const ETHIOPIA_PHONE_REGEX = /^(?:(?:\+|00)?251|0)([79]\d{8})$/;

export function normalizeEthiopianPhone(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-()]/g, "");
  const match = cleaned.match(ETHIOPIA_PHONE_REGEX);
  if (!match) return null;
  return `+251${match[1]}`;
}

export function maskEthiopianPhone(e164: string): string {
  const m = e164.match(/^\+251(\d)(\d{2})(\d{3})(\d{3})$/);
  if (!m) return e164;
  return `+251 ${m[1]}** *** ${m[4]}`;
}

export const ETHIOPIAN_REGIONS: Record<string, string[]> = {
  "Addis Ababa": [
    "Addis Ketema", "Akaki Kality", "Arada", "Bole", "Gulele",
    "Kirkos", "Kolfe Keranio", "Lemi Kura", "Lideta", "Nifas Silk-Lafto", "Yeka"
  ],
  "Afar": ["Semera", "Asaita", "Awash", "Dubti", "Logiya", "Gewane", "Mille", "Chifra"],
  "Amhara": [
    "Bahir Dar", "Gondar", "Dessie", "Debre Markos", "Debre Birhan", "Kombolcha",
    "Debre Tabor", "Woldia", "Lalibela", "Injibara", "Finote Selam", "Motta"
  ],
  "Benishangul-Gumuz": ["Asosa", "Gilgel Beles", "Pawe", "Bambasi", "Kamashi", "Menge"],
  "Central Ethiopia": ["Hosaena", "Wolkite", "Butajira", "Worabe", "Durame", "Alaba Kulito"],
  "Dire Dawa": ["Dire Dawa", "Melka Jebdu", "Sabiyan"],
  "Gambela": ["Gambela", "Itang", "Abobo", "Gog", "Dimma"],
  "Harari": ["Harar", "Dire Teyara", "Sofi"],
  "Oromia": [
    "Adama", "Jimma", "Bishoftu", "Shashemene", "Nekemte", "Ambo", "Asella", "Woliso",
    "Burayu", "Sebeta", "Sululta", "Robe", "Goba", "Metu", "Gimbi", "Dembi Dolo",
    "Fiche", "Chiro", "Yabelo"
  ],
  "Sidama": ["Hawassa", "Yirgalem", "Aleta Wendo", "Leku", "Bensa", "Hagere Selam"],
  "Somali Region": ["Jijiga", "Gode", "Degehabur", "Kebri Dahar", "Warder", "Dolo Ado", "Filtu", "Shinile"],
  "South Ethiopia": ["Wolaita Sodo", "Arba Minch", "Dilla", "Jinka", "Sawla", "Konso", "Karat"],
  "South West Ethiopia": ["Bonga", "Mizan Aman", "Tepi", "Masha", "Tercha", "Maji"],
  "Tigray": ["Mekelle", "Adigrat", "Axum", "Shire", "Adwa", "Alamata", "Humera", "Maychew", "Wukro"]
};

export const EMPLOYMENT_STATUSES = ["Employed", "Self-employed", "Student", "Other"] as const;

export const LOAN_PURPOSES = [
  "Business / trade",
  "Education / school fees",
  "Medical expenses",
  "Home improvement / rent",
  "Vehicle purchase or repair",
  "Agriculture / livestock",
  "Family / wedding expenses",
  "Travel",
  "Emergency",
  "Other personal needs"
] as const;