// Alla tjänster som jämförs på sajten. Varje uppgift ska ha en källa i `kallor`.
// Uppdatera `CHECKED_AT` och tjänstens `checkedAt` när du har gått igenom villkoren igen.

export const CHECKED_AT = "2026-12-16";

export type Elomrade = "SE1" | "SE2" | "SE3" | "SE4";
export const ELOMRADEN: Elomrade[] = ["SE1", "SE2", "SE3", "SE4"];

export type Status = "aktiv" | "via-partner" | "avslutad";

export interface Tjanst {
  slug: string;
  namn: string; // företaget
  produkt: string; // tjänstens namn
  status: Status;
  farg: string; // accentfärg i korten (ingen logotyp – egna illustrationer)
  kort: string;
  /** null = du kan behålla ditt elavtal (inom aggregatorns lista över elbolag). */
  elavtalKrav: string | null;
  elomraden: Elomrade[];
  elomradenNot?: string;
  hardvaraKort?: string; // kort text till jämförelsetabellen
  hardvara: string | null; // tilläggsutrustning som krävs, med ungefärlig kostnad
  manadsavgift: string;
  /** Batteriägarens andel av intäkterna, som text. */
  andel: string;
  /** Andelen som tal (0–1) när den är publicerad – används i kalkylatorn. */
  andelTal: number | null;
  /** Fast avgift för själva tjänsten, kr per år (inte elavtalet). null = okänd. */
  avgiftPerAr: number | null;
  avgiftNot?: string;
  ersattningsmodell: string;
  marknader: string[];
  marken: string[];
  markenNot?: string;
  kraverSolceller: boolean;
  solcellerNot?: string;
  elbil: boolean;
  plus: string[];
  minus: string[];
  url: string;
  kallor: { namn: string; url: string }[];
  /** Datum för senaste fullständiga genomgång; enskilda kompletteringar dateras i källan. */
  checkedAt: string;
  updatedAt?: string;
}

export const TJANSTER: Tjanst[] = [
  {
    slug: "checkwatt",
    namn: "CheckWatt",
    produkt: "Currently",
    status: "aktiv",
    farg: "#0b7a5e",
    kort: "Aggregator för villabatterier. Fungerar med många växelriktare och kompatibla elhandelsbolag, men kräver en styrbox.",
    elavtalKrav: null,
    elomraden: ["SE1", "SE2", "SE3", "SE4"],
    hardvara: "Kontrollenheten CM10 installeras av ett partnerföretag. Begär offert på enhet och installation; totalpris och eventuellt grönt avdrag beror på installationen.",
    manadsavgift: "60 kr/mån",
    andel: "80 % efter CheckWatt och servicepartnerns andel; före eventuell ytterligare avgift från balansansvarig",
    andelTal: 0.8,
    avgiftPerAr: 720,
    avgiftNot: "CheckWatt uppger också att balansansvariga normalt tar 5–10 % av stödtjänstintäkterna. Avgiften beror på avtalet och är inte medräknad i kalkylatorn.",
    ersattningsmodell: "Rörlig – en andel av det batteriet tjänar varje månad",
    marknader: ["FCR-D upp", "FCR-D ned", "FCR-N", "aFRR", "Lokal flexibilitet", "Spotprisoptimering"],
    marken: ["Deye", "Fronius", "Growatt", "Huawei", "Kostal", "Pixii", "Sigenergy", "Solis", "Sungrow"],
    markenNot: "Kontrollera exakt modell med en CheckWatt-installatör.",
    kraverSolceller: false,
    elbil: false,
    plus: [
      "Du kan behålla elavtalet om elhandelsbolaget är kompatibelt i ditt elområde",
      "Stöd för flera växelriktarmärken; exakt modell måste kontrolleras",
      "Utbud av flera stödtjänster och lokal flexibilitet",
      "Tydligt publicerad avgiftsmodell",
    ],
    minus: ["Styrboxen kostar flera tusen kronor", "Månadsavgift även månader då batteriet tjänar lite"],
    url: "https://checkwatt.com/sv/",
    kallor: [
      { namn: "CheckWatt: Vanliga frågor (avgifter och avtal, avsnitt kontrollerade 26 december 2026)", url: "https://checkwatt.com/sv/faq-vanliga-fragor/" },
      { namn: "CheckWatt: Kompatibla elhandelsbolag", url: "https://checkwatt.se/pdf/KP_elhandelsbolag_kompatibilitet.pdf" },
      { namn: "CheckWatt: Anslut dig (CM10 och installation kontrollerade 1 januari 2027)", url: "https://checkwatt.com/sv/anslut-dig-till-checkwatt/" },
      { namn: "Hemsol: Aggregatorer 2026", url: "https://hemsol.se/solceller/solcellsbatteri/stodtjanster/aggregator/" },
    ],
    checkedAt: "2026-12-16",
    updatedAt: "2027-01-01",
  },
  {
    slug: "tibber",
    namn: "Tibber",
    produkt: "Grid Rewards",
    status: "aktiv",
    farg: "#2563eb",
    kort: "Grid Rewards ingår i elavtalet för berättigade hembatterier. Smartstyrning och batterianslutning innebär inte automatiskt att ersättningsprogrammet är aktiverat.",
    elavtalKrav: "Tibbers elavtal",
    elomraden: ["SE1", "SE2", "SE3", "SE4"],
    hardvaraKort: "Tibber Bridge för vissa märken",
    hardvara: "Tibber Bridge (1 295 kr i Tibbers butik vid kontrollen) för utvalda modeller från SAJ, Kostal, SolaX, Solis, GoodWe och Sigenergy. Solis S5/S6 kräver S2-WL-ST-dongel; GoodWe ET kan kräva ny dongel. Kontrollera övriga märken i appen.",
    manadsavgift: "0 kr utöver elavtalet",
    andel: "Varierar med program och marknad; kontrollera aktuella villkor och utbetalningar i appen",
    andelTal: null,
    avgiftPerAr: 0,
    ersattningsmodell: "Rörlig – dras av på elfakturan",
    marknader: ["Stödtjänster (FCR)", "Spotprisoptimering"],
    marken: ["Homevolt", "Huawei", "SolarEdge", "SAJ", "Kostal", "SolaX", "Solis", "GoodWe", "Sigenergy", "Sungrow"],
    markenNot: "Tibber listar märken som kan anslutas, inte en garanti för Grid Rewards. Bridge stöder bland annat GoodWe ESA/ET och Sigenergy SigenStor; kontrollera exakt modell, firmware, dongel och Grid Rewards-aktivering i appen. Funktioner rullas ut gradvis.",
    kraverSolceller: false,
    elbil: true,
    plus: [
      "Ingen extra programavgift enligt Tibber; vissa växelriktare kräver Bridge eller annan utrustning",
      "Separat Grid Rewards finns även för vissa elbilsladdare – kontrollera om funktionen kan kombineras med ditt batteri",
      "Allt i samma app som elavtalet",
    ],
    minus: ["Kräver Tibbers elavtal", "Andelen du får är inte publicerad", "Grid Rewards kan inte stängas av separat från Smart Control; vill du avsluta deltagandet upphör även annan automatisk batteristyrning"],
    url: "https://tibber.com/se/grid-rewards",
    kallor: [
      { namn: "Tibber: Grid Rewards", url: "https://tibber.com/se/grid-rewards" },
      { namn: "Tibber Support: Grid Rewards för batterier", url: "https://support.tibber.com/hc/sv/articles/48376506129937-Grid-Rewards-f%C3%B6r-hembatterier" },
      { namn: "Tibber: Bridge, modeller och pris (läst 30 december 2026)", url: "https://tibber.com/se/store/produkt/bridge" },
      { namn: "Tibber Support: Stödda hembatterier", url: "https://support.tibber.com/hc/sv/articles/48376513853969-St%C3%B6dda-hembatterier" },
    ],
    checkedAt: "2026-12-30",
  },
  {
    slug: "flower",
    namn: "Flower",
    produkt: "Flower Hub",
    status: "aktiv",
    farg: "#db2777",
    kort: "Ersättning per kW beräknas efter avslutad månad och varierar med marknaden och anläggningens tillgänglighet. Kräver godkänd produktionsanläggning och aktivt produktionsavtal.",
    elavtalKrav: "Rebel Flex för både elförbrukning och elproduktion",
    elomraden: ["SE1", "SE2", "SE3", "SE4"],
    hardvara: "Flower Hub: rekommenderat pris enligt Flower 13 125 kr inklusive moms; installation kan tillkomma. Inget skatteavdrag förutsätts.",
    manadsavgift: "Ingen separat Hub-avgift angiven; elavtal 45 kr/mån",
    avgiftNot: "Rebel Flex anger 45 kr/mån i elavtalet. Elpris och nätavgifter tillkommer. Begär offert på hårdvara och installation.",
    andel: "Månadsbelopp per kW i efterhand – Flower publicerar utfallet för avslutade månader; ingen garanterad framtida ersättning",
    andelTal: null,
    avgiftPerAr: null,
    ersattningsmodell: "Beräknas i början av följande månad utifrån kapacitet, deltagande, tillgänglighet och marknad; relaterade kostnader kan dras av. Ersättning förmedlas av Rebel Flex, normalt omkring två månader efter intjänandemånaden. Historiskt utfall för listade kompatibla modeller: 60 kr/kW i oktober 2026 och 88 kr/kW i november 2026. Inte en prognos för kommande månader.",
    marknader: ["FCR-D upp", "FCR-D ned", "FCR-N"],
    marken: ["Huawei", "SAJ", "Sungrow"],
    markenNot: "Flower listar Huawei SUN2000 KTL-M1 och MB0, SAJ H2 och HS2 samt Sungrow SH-RT och SH-T i ersättningstabellen. Kontrollera exakt modell, batteri, dongel och mjukvaruversion. En Hub, en växelriktare och ett batteri i nuvarande driftfall.",
    kraverSolceller: false,
    solcellerNot: "Solceller är inte ett absolut krav; även batteri utan solceller behöver godkänd produktionsanläggning och aktivt produktionsavtal.",
    elbil: false,
    plus: ["Publicerade historiska månadsbelopp per kW", "Ersättning via elhandelsfakturan", "Tjänsteavtalet kan sägas upp när som helst enligt Flowers villkor"],
    minus: ["Kräver godkänd produktionsanläggning, aktivt produktionsavtal och elavtal via Flower", "Ersättningen är inte känd i förväg och utbetalas med fördröjning", "Kräver korrekt installation av Flower Hub-installatör", "Rekommenderat hårdvarupris 13 125 kr inklusive moms; installationskostnad kan tillkomma"],
    url: "https://www.flower.se/hub/start/",
    kallor: [
      { namn: "Flower: Installationsguide (produktionskrav kontrollerade 26 december 2026)", url: "https://www.flower.se/hub/installation-guide/" },
      { namn: "Flower: Frågor och svar (pris, krav och utbetalning kontrollerade 28 december 2026)", url: "https://www.flower.se/hub/faq/" },
      { namn: "Flower: Användarvillkor (från 1 september 2026, avsnitt 3, 4 och 8)", url: "https://www.flower.se/hub/anvandarvillkor/" },
      { namn: "Flower: Kompatibilitet", url: "https://www.flower.se/hub/kompatibilitet/" },
      { namn: "Rebel Flex: Avtalsvillkor (avgift och utbetalning kontrollerade 28 december 2026)", url: "https://www.rebelflex.se/avtalsvillkor" },
      { namn: "Flower: Flower Hub", url: "https://www.flower.se/hub/start/" },
    ],
    checkedAt: "2026-12-16",
  },
  {
    slug: "greenely",
    namn: "Greenely",
    produkt: "Virtuellt kraftverk",
    status: "aktiv",
    farg: "#16a34a",
    kort: "Elavtal, app och batteristyrning i ett. Växlar automatiskt mellan FCR-D och mFRR, men bara i SE3 och SE4.",
    elavtalKrav: "Greenelys elavtal (69 kr/mån)",
    elomraden: ["SE3", "SE4"],
    hardvaraKort: "Greenely Link ibland",
    hardvara: "Greenely Link om växelriktaren kräver det",
    manadsavgift: "0 kr utöver elavtalet",
    andel: "Exakt andel inte bekräftad i Greenelys egna uppgifter",
    andelTal: null,
    avgiftPerAr: 0,
    ersattningsmodell: "Rörlig",
    marknader: ["FCR-D upp", "FCR-D ned", "mFRR", "Spotprisoptimering"],
    marken: ["Pixii", "Polarium"],
    markenNot: "Greenelys support listar Pixii Home och Polarium HomeBattery. GoodWe, Sungrow, Huawei med EMMA och Sigenergy anges som pågående utveckling via Greenely Link; kontrollera aktuell tillgänglighet och exakt modell. SAJ HS3 säljs separat; fråga om faktisk aktivering för ditt system.",
    kraverSolceller: false,
    elbil: true,
    plus: ["Ingen extra avgift utöver elavtalet", "Säljer även mFRR", "Laddbox kan anslutas till det virtuella kraftverket"],
    minus: ["Bara SE3 och SE4", "Exakt modell och tillgång till nätbalansering måste bekräftas", "Kräver Greenelys elavtal"],
    url: "https://www.greenely.com/virtuella-kraftverk",
    kallor: [
      { namn: "Greenely Support: Polariums konkurs (läst 28 december 2026)", url: "https://support.greenely.com/sv/articles/18556033-polariums-konkurs-fragor-och-svar" },
      { namn: "Ackordscentralen: Försäljning av Polariums verksamhet, 18 december 2026", url: "https://ackordscentralen.se/se/aktuellt/polariums-verksamhet-saljs-till-goldcup-41091-ab-under-namnandring-till-polarium-ab-och-invex-group" },
      { namn: "Konsumentverket: Garanti och reklamationsrätt", url: "https://www.konsumentverket.se/fragor-och-svar/3249414/ska-jag-anvanda-min-garanti-eller-reklamationsratt/" },
      { namn: "Greenely Support: Ansluta befintligt batteri (läst 28 december 2026)", url: "https://support.greenely.com/sv/articles/13986438-kan-jag-ansluta-mitt-befintliga-batteri-till-greenely" },
      { namn: "Greenely Support: Ersättningsunderlag", url: "https://support.greenely.com/sv/articles/9374586-vad-baseras-ersattning-pa" },
      { namn: "Greenely: Virtuella kraftverk", url: "https://www.greenely.com/virtuella-kraftverk" },
      { namn: "Greenely: Hembatteri", url: "https://www.greenely.com/battery" },
      { namn: "Hemsol: Aggregatorer 2026", url: "https://hemsol.se/solceller/solcellsbatteri/stodtjanster/aggregator/" },
    ],
    checkedAt: "2026-12-16",
  },
  {
    slug: "svea-solar",
    namn: "Svea Solar",
    produkt: "Sunbeam",
    status: "aktiv",
    farg: "#ea580c",
    kort: "Stödtjänster för kompatibla hembatterier; ingår i Svea Solars elavtal med kvartspris.",
    elavtalKrav: "Svea Solars elavtal med kvartspris",
    elomraden: ["SE3", "SE4"],
    hardvara: null,
    manadsavgift: "0 kr utöver elavtalet",
    andel: "Publiceras inte",
    andelTal: null,
    avgiftPerAr: 0,
    ersattningsmodell: "Rörlig",
    marknader: ["FCR-D", "Spotprisoptimering"],
    marken: ["SAJ", "Huawei", "Homevolt"],
    markenNot: "Svea Solar listar SAJ, Huawei och Homevolt. Fråga om exakt modell och aktuellt stöd.",
    kraverSolceller: false,
    solcellerNot: "Svea Solar anger kompatibelt hembatteri och eget elavtal som krav. Kontrollera exakt installation.",
    elbil: false,
    plus: ["Ingen extra hårdvara", "Ingen månadsavgift för stödtjänsterna"],
    minus: ["Bara SE3 och SE4", "Få batterimodeller", "Andelen du får publiceras inte", "Byter du elavtal upphör stödtjänsterna"],
    url: "https://sveasolar.se/sunbeam/stodtjanster/",
    kallor: [
      { namn: "Svea Solar: Sunbeam (batteristöd kontrollerat 26 december 2026)", url: "https://sveasolar.se/sunbeam/" },
      { namn: "Svea Solar: Stödtjänster", url: "https://sveasolar.se/sunbeam/stodtjanster/" },
      { namn: "Hemsol: Aggregatorer 2026", url: "https://hemsol.se/solceller/solcellsbatteri/stodtjanster/aggregator/" },
    ],
    checkedAt: "2026-12-16",
  },
  {
    slug: "varberg-energi",
    namn: "Varberg Energi",
    produkt: "Flex Batteri / Flex Plus",
    status: "aktiv",
    farg: "#7c3aed",
    kort: "Du behåller 100 % av intäkterna och betalar i stället en fast månadsavgift. Ovanligt tydlig modell.",
    elavtalKrav: "Varberg Energis elavtal",
    elomraden: ["SE3", "SE4"],
    hardvara: null,
    manadsavgift: "199 kr/mån (upp till 15 kWh), 299 kr/mån (över 15 kWh)",
    andel: "100 % av intäkter och besparingar",
    andelTal: 1,
    avgiftPerAr: 2388,
    avgiftNot: "199 kr/mån för batterier upp till 15 kWh, 299 kr/mån över 15 kWh. Avgiften täcker även spotprisoptimering och effekttoppar.",
    ersattningsmodell: "Du får allt – betalar fast avgift",
    marknader: ["FCR-D", "Spotprisoptimering", "Effekttoppar"],
    marken: ["Ferroamp", "GoodWe", "Growatt", "Sigenergy", "Solis", "Sungrow"],
    markenNot: "Flex Batteri gäller Ferroamp. Flex Plus gäller bland annat GoodWe, Growatt, Sigenergy, Solis och Sungrow.",
    kraverSolceller: false,
    elbil: true,
    plus: ["Du behåller hela intäkten", "Transparent, fast avgift", "Laddbox och solceller kan vara med utan avgift"],
    minus: ["Bara SE3 och SE4", "Avgiften kan äta upp intäkten när stödtjänstpriserna är låga", "Kräver Varberg Energis elavtal"],
    url: "https://www.varbergenergi.se/privat/el/smarta-tjanster/flextjanster/ersattning-flextjanster",
    kallor: [
      { namn: "Varberg Energi: Så fungerar ersättningen", url: "https://www.varbergenergi.se/privat/el/smarta-tjanster/flextjanster/ersattning-flextjanster" },
      { namn: "Varberg Energi: Flex Plus", url: "https://www.varbergenergi.se/privat/el/smarta-tjanster/flextjanster/flex-plus-maximerar-ditt-hembatteri" },
    ],
    checkedAt: "2026-12-16",
  },
  {
    slug: "fever-energy",
    namn: "Fever Energy",
    produkt: "Via partner",
    status: "via-partner",
    farg: "#dc2626",
    kort: "Teknisk aggregator som säljer via partner, till exempel Solivo Energi. Lägger batterier i förkvalificerade pooler.",
    elavtalKrav: "Ett av ett fåtal elbolag",
    elomraden: ["SE1", "SE2", "SE3", "SE4"],
    elomradenNot: "Beror på partnern.",
    hardvara: null,
    manadsavgift: "Beror på partnern",
    andel: "Publiceras inte",
    andelTal: null,
    avgiftPerAr: null,
    ersattningsmodell: "Rörlig, andel av intäkterna",
    marknader: ["FCR-D"],
    marken: ["Pixii", "Sinexcel"],
    markenNot: "Gäller via Solivo Energi. Andra partner kan ha andra märken.",
    kraverSolceller: false,
    elbil: false,
    plus: ["Förkvalificerade pooler minskar risken att ersättningen späds ut"],
    minus: ["Säljs inte direkt till privatpersoner", "Bara FCR-D", "Andelen publiceras inte"],
    url: "https://hemsol.se/solceller/solcellsbatteri/stodtjanster/aggregator/",
    kallor: [{ namn: "Hemsol: Aggregatorer 2026", url: "https://hemsol.se/solceller/solcellsbatteri/stodtjanster/aggregator/" }],
    checkedAt: "2026-12-16",
  },
  {
    slug: "sonnen",
    namn: "sonnen",
    produkt: "sonnenVPP",
    status: "via-partner",
    farg: "#0891b2",
    kort: "Det tyska batterimärkets eget virtuella kraftverk, godkänt av Svenska kraftnät. Bara för sonnenBatterie.",
    elavtalKrav: null,
    elomraden: ["SE1", "SE2", "SE3", "SE4"],
    elomradenNot: "Fråga sonnens återförsäljare.",
    hardvara: null,
    manadsavgift: "Fråga återförsäljaren",
    andel: "Publiceras inte",
    andelTal: null,
    avgiftPerAr: null,
    ersattningsmodell: "Enligt avtal med sonnen",
    marknader: ["Stödtjänster (FCR)"],
    marken: ["sonnen"],
    kraverSolceller: false,
    elbil: false,
    plus: ["Ingen extra hårdvara – styrningen finns i batteriet"],
    minus: ["Bara sonnens egna batterier", "Villkoren är svåra att hitta"],
    url: "https://sonnengroup.com/press/new-sonnenvpp-in-sweden/",
    kallor: [{ namn: "sonnen: sonnenVPP i Sverige", url: "https://sonnengroup.com/press/new-sonnenvpp-in-sweden/" }],
    checkedAt: "2026-12-16",
  },
  {
    slug: "emaldo",
    namn: "Emaldo",
    produkt: "Grid Rewards",
    status: "avslutad",
    farg: "#64748b",
    kort: "Emaldo har avslutat Grid Rewards i Sverige. Har du ett Emaldo-batteri behöver du hitta en annan lösning.",
    elavtalKrav: null,
    elomraden: [],
    hardvara: null,
    manadsavgift: "–",
    andel: "Programmet är avslutat",
    andelTal: null,
    avgiftPerAr: null,
    ersattningsmodell: "Avslutad",
    marknader: [],
    marken: ["Emaldo"],
    kraverSolceller: false,
    elbil: false,
    plus: [],
    minus: ["Ersättningsprogrammet i Sverige är avslutat"],
    url: "https://www.konsumentverket.se/fragor-och-svar/3283159/vad-har-jag-for-rattigheter-nar-emaldo-brutit-mitt-avtal-om-grid-rewards/",
    kallor: [
      {
        namn: "Konsumentverket: När Emaldo avslutat Grid Rewards",
        url: "https://www.konsumentverket.se/fragor-och-svar/3283159/vad-har-jag-for-rattigheter-nar-emaldo-brutit-mitt-avtal-om-grid-rewards/",
      },
    ],
    checkedAt: "2026-12-16",
  },
];

export const AKTIVA = TJANSTER.filter((t) => t.status !== "avslutad");

export function tjanst(slug: string) {
  return TJANSTER.find((t) => t.slug === slug);
}

/** Alla batteri- och växelriktarmärken som någon aktiv tjänst stöder, i bokstavsordning. */
export const ALLA_MARKEN = Array.from(new Set(AKTIVA.flatMap((t) => t.marken))).sort((a, b) => a.localeCompare(b, "sv"));

// Marknadsnivåer för kalkylatorn: tak i kr per kW och år vid full tillgänglighet, FCR-N.
// Källa: Elbilsvaruhusets sammanställning av Svenska kraftnäts prisdatabas Mimer (nov 2026).
export const NIVAER = [
  { id: "2026", label: "2026 (jan–sep)", krPerKw: 2070 },
  { id: "2025", label: "2025", krPerKw: 2620 },
  { id: "2024", label: "2024", krPerKw: 4640 },
  { id: "lag", label: "Försiktig (sept 2026-nivå)", krPerKw: 1450 },
];
