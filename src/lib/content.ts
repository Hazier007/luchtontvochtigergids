export type Merchant = "bol" | "coolblue" | "mediamarkt";

export type FaqItem = {
  question: string;
  answer: string;
};

export type AffiliateOffer = {
  merchant: Merchant;
  label: string;
  targetUrl: string;
  offerHint: string;
};

export type ContentEntry = {
  slug: string;
  title: string;
  description: string;
  keyword: string;
  intro: string[];
  checklist: string[];
  offers: AffiliateOffer[];
  faq: FaqItem[];
};

export type ReviewEntry = ContentEntry & {
  specs: Array<{ label: string; value: string }>;
  pros: string[];
  cons: string[];
  verdict: string;
};

type ContentSeed = {
  slug: string;
  title: string;
  description: string;
  keyword: string;
  searchQuery: string;
};

function searchOffers(searchQuery: string): AffiliateOffer[] {
  const encodedQuery = encodeURIComponent(searchQuery);

  return [
    {
      merchant: "coolblue",
      label: "Bekijk bij Coolblue",
      targetUrl: `https://www.coolblue.be/nl/zoeken?query=${encodedQuery}`,
      offerHint: "Snelle levering met duidelijke productspecificaties.",
    },
    {
      merchant: "bol",
      label: "Bekijk bij bol.com",
      targetUrl: `https://www.bol.com/be/nl/s/?searchtext=${encodedQuery}`,
      offerHint: "Groot assortiment met veel gebruikersreviews.",
    },
    {
      merchant: "mediamarkt",
      label: "Bekijk bij MediaMarkt",
      targetUrl: `https://www.mediamarkt.be/nl/search.html?query=${encodedQuery}`,
      offerHint: "Interessant voor tijdelijke kortingsacties.",
    },
  ];
}

function buildContentEntry(seed: ContentSeed): ContentEntry {
  return {
    slug: seed.slug,
    title: seed.title,
    description: seed.description,
    keyword: seed.keyword,
    intro: [
      `${seed.title} is een veelgezochte vraag in België. Deze pagina geeft een praktisch antwoord met focus op prestaties, geluid en verbruik.`,
      "Gebruik de checklist op deze pagina om sneller een model te vinden dat echt past bij jouw ruimte en vochtprobleem.",
    ],
    checklist: [
      "Bepaal eerst de benodigde capaciteit (liter per dag).",
      "Controleer het geluidsniveau in lage stand.",
      "Vergelijk energieverbruik bij dagelijks gebruik.",
      "Kijk naar tankinhoud of continue afvoeroptie.",
    ],
    offers: searchOffers(seed.searchQuery),
    faq: [
      {
        question: "Welke capaciteit heb ik nodig?",
        answer:
          "Voor lichte vochtproblemen volstaat vaak 10-12 l/dag, terwijl kelders of grotere ruimtes meestal 16-25 l/dag vragen.",
      },
      {
        question: "Kan ik verbruik laag houden?",
        answer:
          "Ja. Stel de doelvochtigheid in op ongeveer 50-55% en gebruik een timer zodat het toestel niet onnodig blijft draaien.",
      },
    ],
  };
}

const categorySeeds: ContentSeed[] = [
  {
    slug: "slaapkamer",
    title: "Luchtontvochtiger voor de slaapkamer",
    description:
      "Vind stille modellen voor de slaapkamer met lage nachtstand en voldoende capaciteit.",
    keyword: "luchtontvochtiger slaapkamer stil",
    searchQuery: "stille luchtontvochtiger slaapkamer",
  },
  {
    slug: "badkamer",
    title: "Luchtontvochtiger voor de badkamer",
    description:
      "Verminder condens en schimmelvorming in vochtige badkamers met de juiste ontvochtiger.",
    keyword: "luchtontvochtiger badkamer schimmel",
    searchQuery: "luchtontvochtiger badkamer",
  },
  {
    slug: "kelder",
    title: "Luchtontvochtiger voor de kelder",
    description:
      "Pak muffe geur en structureel vocht in de kelder aan met krachtige modellen.",
    keyword: "beste luchtontvochtiger kelder",
    searchQuery: "luchtontvochtiger kelder",
  },
  {
    slug: "wasruimte",
    title: "Luchtontvochtiger voor wasruimte",
    description:
      "Droog was sneller binnen en verminder vochtopbouw in wasruimte of droogkamer.",
    keyword: "was drogen met luchtontvochtiger",
    searchQuery: "luchtontvochtiger was drogen",
  },
  {
    slug: "energiezuinig",
    title: "Energiezuinige luchtontvochtigers",
    description:
      "Vergelijk energiezuinige luchtontvochtigers en beperk je elektriciteitsverbruik.",
    keyword: "energiezuinige luchtontvochtiger",
    searchQuery: "energiezuinige luchtontvochtiger",
  },
];

const guideSeeds: ContentSeed[] = [
  {
    slug: "beste-luchtontvochtiger-belgie",
    title: "Beste luchtontvochtiger België (2026)",
    description: "Overzichtsgids met de belangrijkste selectiecriteria voor Belgische woningen.",
    keyword: "beste luchtontvochtiger belgie",
    searchQuery: "beste luchtontvochtiger",
  },
  {
    slug: "luchtontvochtiger-tegen-schimmel",
    title: "Luchtontvochtiger tegen schimmel",
    description: "Leer hoe ontvochtigen helpt bij het beperken van schimmelvorming.",
    keyword: "luchtontvochtiger tegen schimmel",
    searchQuery: "luchtontvochtiger schimmel",
  },
  {
    slug: "hoeveel-liter-per-dag",
    title: "Hoeveel liter per dag heb je nodig?",
    description: "Capaciteit kiezen op basis van ruimte, isolatie en vochtbelasting.",
    keyword: "luchtontvochtiger hoeveel liter per dag",
    searchQuery: "luchtontvochtiger 20 liter per dag",
  },
  {
    slug: "stille-luchtontvochtiger",
    title: "Stille luchtontvochtiger kiezen",
    description: "Focus op dB-waarden, nachtstand en trillingsarme plaatsing.",
    keyword: "stille luchtontvochtiger",
    searchQuery: "stille luchtontvochtiger",
  },
  {
    slug: "luchtontvochtiger-kelder-kopen",
    title: "Luchtontvochtiger voor vochtige kelder kopen",
    description: "Specifieke checklist voor kelders met continue afvoer en hogere capaciteit.",
    keyword: "luchtontvochtiger vochtige kelder kopen",
    searchQuery: "luchtontvochtiger kelder continue afvoer",
  },
  {
    slug: "luchtontvochtiger-badkamer",
    title: "Luchtontvochtiger in badkamer plaatsen",
    description: "Veilige plaatsing in vochtige ruimtes met focus op condensreductie.",
    keyword: "luchtontvochtiger badkamer plaatsen",
    searchQuery: "luchtontvochtiger badkamer compact",
  },
  {
    slug: "energieverbruik-luchtontvochtiger",
    title: "Energieverbruik van een luchtontvochtiger",
    description: "Inzicht in verbruik, kost en slimme instellingen voor efficiënt gebruik.",
    keyword: "energieverbruik luchtontvochtiger",
    searchQuery: "energiezuinige luchtontvochtiger",
  },
  {
    slug: "onderhoud-luchtontvochtiger",
    title: "Onderhoud van je luchtontvochtiger",
    description: "Onderhoudsschema voor filter, tank en afvoer.",
    keyword: "luchtontvochtiger onderhoud",
    searchQuery: "luchtontvochtiger filter",
  },
  {
    slug: "luchtvochtigheid-in-huis",
    title: "Ideale luchtvochtigheid in huis",
    description: "Doelwaarde per ruimte en hoe je deze stabiel houdt.",
    keyword: "ideale luchtvochtigheid huis",
    searchQuery: "hygrometer luchtvochtigheid",
  },
];

const comparisonSeeds: ContentSeed[] = [
  {
    slug: "qlima-vs-trotec",
    title: "Qlima vs Trotec",
    description: "Vergelijk beide merken op capaciteit, geluid en prijs-kwaliteit.",
    keyword: "qlima vs trotec luchtontvochtiger",
    searchQuery: "qlima trotec luchtontvochtiger",
  },
  {
    slug: "comfee-vs-duux",
    title: "Comfee vs Duux",
    description: "Praktische vergelijking van budget- en designgerichte modellen.",
    keyword: "comfee vs duux luchtontvochtiger",
    searchQuery: "comfee duux luchtontvochtiger",
  },
  {
    slug: "adsorptie-vs-compressor",
    title: "Adsorptie vs compressor",
    description: "Technologievergelijking voor koude kelders en gewone leefruimtes.",
    keyword: "adsorptie of compressor luchtontvochtiger",
    searchQuery: "adsorptie luchtontvochtiger",
  },
  {
    slug: "luchtontvochtiger-vs-airco-droogfunctie",
    title: "Luchtontvochtiger vs airco dry mode",
    description: "Wanneer is een aparte ontvochtiger beter dan de droogfunctie van airco?",
    keyword: "luchtontvochtiger versus airco dry mode",
    searchQuery: "luchtontvochtiger of airco",
  },
];

export const categories = categorySeeds.map(buildContentEntry);
export const guides = guideSeeds.map(buildContentEntry);
export const comparisons = comparisonSeeds.map(buildContentEntry);

type ReviewSeed = ContentSeed & {
  capacity: string;
  room: string;
  tank: string;
  style: string;
};

function buildReviewEntry(seed: ReviewSeed): ReviewEntry {
  const base = buildContentEntry(seed);

  return {
    ...base,
    specs: [
      { label: "Capaciteit", value: seed.capacity },
      { label: "Aanbevolen ruimte", value: seed.room },
      { label: "Tankinhoud", value: seed.tank },
      { label: "Type", value: seed.style },
    ],
    pros: [
      "Makkelijk in gebruik",
      "Duidelijke instellingen",
      "Interessant binnen zijn prijsklasse",
    ],
    cons: [
      "Vergelijk altijd actuele prijs en voorraad",
      "Controleer geluidsniveau voor slaapgebruik",
    ],
    verdict:
      "Sterke kandidaat voor Belgische huishoudens die een betrouwbare luchtontvochtiger zoeken in dit segment.",
  };
}

const reviewSeeds: ReviewSeed[] = [
  {
    slug: "comfee-mddn-12den7",
    title: "Review: Comfee MDDN-12DEN7",
    description: "Budgetvriendelijke allrounder voor lichte tot matige vochtproblemen.",
    keyword: "comfee mddn-12den7 review",
    searchQuery: "Comfee MDDN-12DEN7",
    capacity: "12 l/dag",
    room: "tot ongeveer 20 m²",
    tank: "2,0 liter",
    style: "compact huishoudmodel",
  },
  {
    slug: "trotec-ttk-66-e",
    title: "Review: Trotec TTK 66 E",
    description: "Krachtig model voor grotere ruimtes en vochtige kelders.",
    keyword: "trotec ttk 66 e review",
    searchQuery: "Trotec TTK 66 E",
    capacity: "24 l/dag",
    room: "tot ongeveer 45 m²",
    tank: "4,0 liter",
    style: "prestatiegericht compressor model",
  },
  {
    slug: "qlima-d620",
    title: "Review: Qlima D620",
    description: "Middenklasser met gebalanceerde prestaties voor dagelijks gebruik.",
    keyword: "qlima d620 review",
    searchQuery: "Qlima D620",
    capacity: "20 l/dag",
    room: "tot ongeveer 35 m²",
    tank: "4,0 liter",
    style: "allround compressor model",
  },
  {
    slug: "duux-bora-smart",
    title: "Review: Duux Bora Smart",
    description: "Slimme luchtontvochtiger met app-bediening en modern design.",
    keyword: "duux bora smart review",
    searchQuery: "Duux Bora Smart",
    capacity: "ongeveer 20 l/dag",
    room: "tot ongeveer 30 m²",
    tank: "4,0 liter",
    style: "smart design model",
  },
  {
    slug: "woods-mdk26",
    title: "Review: Woods MDK26",
    description: "Hoge capaciteit voor intensieve ontvochtiging in grotere ruimtes.",
    keyword: "woods mdk26 review",
    searchQuery: "Woods MDK26",
    capacity: "26 l/dag",
    room: "tot ongeveer 60 m²",
    tank: "4,0 liter",
    style: "krachtig compressor model",
  },
  {
    slug: "delonghi-ddx220",
    title: "Review: DeLonghi DDX220",
    description: "Premium allround toestel met focus op comfort en betrouwbaarheid.",
    keyword: "delonghi ddx220 review",
    searchQuery: "DeLonghi DDX220",
    capacity: "ongeveer 20 l/dag",
    room: "tot ongeveer 35 m²",
    tank: "5,0 liter",
    style: "premium compressor model",
  },
];

export const reviews = reviewSeeds.map(buildReviewEntry);

export function getCategoryBySlug(slug: string): ContentEntry | undefined {
  return categories.find((entry) => entry.slug === slug);
}

export function getGuideBySlug(slug: string): ContentEntry | undefined {
  return guides.find((entry) => entry.slug === slug);
}

export function getComparisonBySlug(slug: string): ContentEntry | undefined {
  return comparisons.find((entry) => entry.slug === slug);
}

export function getReviewBySlug(slug: string): ReviewEntry | undefined {
  return reviews.find((entry) => entry.slug === slug);
}

export const coreStaticRoutes = [
  "/",
  "/capaciteit-calculator",
  "/categorie",
  "/reviews",
  "/koopgids",
  "/vergelijk",
  "/privacy",
  "/cookies",
  "/disclaimer",
  "/contact",
  "/over-ons",
];
