import Link from "next/link";
import Hitta from "@/components/Hitta";
import Kalkylator from "@/components/Kalkylator";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { Chip, StatusChip, TjanstMark } from "@/components/Badge";
import { IconArrow, IconBattery, IconCoins, IconPool, IconWarn, IconWave } from "@/components/Icons";
import { AKTIVA, TJANSTER } from "@/lib/tjanster";
import { datum } from "@/lib/format";
import { SITE_URL } from "@/lib/site";

const STEG = [
  {
    icon: IconBattery,
    farg: "bg-mint text-grid",
    titel: "Ditt batteri står redo",
    text: "Batteriet håller en del av sin effekt i beredskap i stället för att bara lagra solel.",
  },
  {
    icon: IconPool,
    farg: "bg-sky text-[#1e4b6e]",
    titel: "En aggregator samlar ihop",
    text: "Svenska kraftnät köper bara stora block. Aggregatorn buntar ihop tusentals batterier till ett virtuellt kraftverk.",
  },
  {
    icon: IconWave,
    farg: "bg-butter text-[#7a5600]",
    titel: "Nätet hålls på 50 Hz",
    text: "När frekvensen svajar laddar eller laddar batteriet ur på några sekunder – oftast märker du ingenting.",
  },
  {
    icon: IconCoins,
    farg: "bg-clay text-[#9a3412]",
    titel: "Du får betalt",
    text: "Ersättning kan betalas för upphandlad beredskap. Vad du får beror på ditt avtal med tjänsteleverantören.",
  },
];

const FAQ = [
  {
    q: "Vad är en flexmarknad?",
    a: "Flexmarknader är marknader där elnätet köper flexibilitet – att någon kan öka eller minska sin effekt med kort varsel. För hembatterier handlar det mest om Svenska kraftnäts stödtjänster för frekvensreglering, till exempel FCR-D och FCR-N, och ibland om lokala flexmarknader där ditt nätbolag köper effekt under kalla vinterdagar.",
  },
  {
    q: "Hur mycket kan jag tjäna på mitt hembatteri?",
    a: "Det beror mest på batteriets effekt i kW, hur många timmar det står tillgängligt och priset på marknaden. Priserna har fallit kraftigt: taket för FCR-N var cirka 2 070 kr per kW och år under januari–september 2026, mot över 6 000 kr 2022. Ett 10 kW-batteri som är tillgängligt 60 % av tiden landar då runt 12 000 kr före aggregatorns andel och avgifter.",
  },
  {
    q: "Måste jag byta elavtal?",
    a: "Det beror på tjänsten. Hos CheckWatt kan du behålla ett kompatibelt elhandelsavtal; kontrollera elbolaget i ditt elområde. Tibber, Greenely, Svea Solar, Varberg Energi och Flower kräver att du har deras elavtal (Flower via partnern Rebel Flex).",
  },
  {
    q: "Kan jag byta tjänst senare?",
    a: "Kontrollera bindningstid och uppsägningstid i det avtal du vill byta från. Det svåra är tekniken: din kombination av batteri och växelriktare kanske bara fungerar med en eller två tjänster, och du kan behöva byta elavtal eller köpa en styrbox.",
  },
  {
    q: "Sliter stödtjänster på batteriet?",
    a: "FCR-D används sällan fullt ut, så batteriet står mest i beredskap. FCR-N och spotprisoptimering ger fler laddcykler. Kontrollera vad garantin säger om antal cykler eller total energi.",
  },
  {
    q: "Måste alla ha effektavgift 2027?",
    a: "Nej. Energimarknadsinspektionen tog bort kravet på ett nationellt införande i juni 2026. Effektavgifter är däremot inte förbjudna, och ditt nätbolag kan ha kvar eller införa en sådan modell. Kontrollera din aktuella tariff och hur batteriets styrning påverkar uppmätt nätuttag.",
  },
  {
    q: "Får jag behålla grön teknik-avdraget om batteriet säljer stödtjänster?",
    a: "Skatteverket anger att batteriet helt eller delvis ska användas för lagring av egenproducerad el. Övriga krav för skattereduktion måste också vara uppfyllda; kontrollera din installation mot aktuella regler.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-10 sm:pb-14 grid lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-10 items-center">
          <div>
            <p className="eyebrow">Guide uppdaterad {datum("2027-01-01")}</p>
            <h1 className="mt-3 text-[2.4rem] sm:text-6xl font-extrabold leading-[1.02]">
              Låt ditt hembatteri <span className="relative whitespace-nowrap">tjäna pengar<svg className="absolute -bottom-1 left-0 w-full h-2.5" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 8c30-6 60-6 98-2s70 2 98-4" fill="none" stroke="#c8f03c" strokeWidth="6" strokeLinecap="round" /></svg></span> – välj rätt tjänst
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-ink/75 leading-relaxed max-w-xl">
              Vi jämför tjänster i Sverige som säljer ditt batteris flexibilitet till elnätet: vad de tar betalt,
              hur stor del av intäkterna du får behålla och vilka batterier som fungerar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#hitta" className="btn-ink">Hitta tjänst för ditt batteri <IconArrow /></a>
              <a href="#kalkylator" className="btn-ghost">Räkna på intäkten</a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 max-w-lg">
              <Stat value={String(AKTIVA.length)} label="tjänster jämförda" />
              <Stat value="kW" label="effekt som kan erbjudas" />
              <Stat value="FCR" label="stödtjänster för elnätet" />
            </div>
          </div>
          <figure className="relative w-full max-w-[560px] mx-auto overflow-hidden rounded-[2rem] bg-mint shadow-sm">
            {/* Static, pre-optimized WebP variants: no on-demand image processing or external URL. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/bilder/solvilla-960.webp"
              srcSet="/bilder/solvilla-480.webp 480w, /bilder/solvilla-960.webp 960w"
              sizes="(min-width: 1152px) 520px, (min-width: 1024px) 46vw, (min-width: 640px) 560px, calc(100vw - 32px)"
              width={960} height={720} fetchPriority="high"
              alt="Grön svensk villa med solpaneler på taket och ett hembatteri i ett skyddat garageutrymme"
              className="block h-48 w-full object-cover object-[center_45%] sm:h-auto sm:aspect-[4/3]"
            />
            <figcaption className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-3 py-1 text-[0.7rem] text-white">Illustrationsbild</figcaption>
          </figure>
        </div>
      </section>

      {/* Hitta */}
      <section id="hitta" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <p className="eyebrow">Steg 1</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">Vilka tjänster fungerar för ditt hus?</h2>
        <p className="mt-3 text-ink/70 max-w-2xl mb-8">
          Det är oftast tekniken som avgör. Välj elområde och märke på batteriet eller växelriktaren, så får du en preliminär lista över kandidater och krav att kontrollera.
        </p>
        <Hitta />
      </section>

      {/* Jämförelsetabell */}
      <section id="jamfor" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <p className="eyebrow">Steg 2</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">Alla tjänster sida vid sida</h2>
        <p className="mt-3 text-ink/70 max-w-2xl mb-8">Avgifter, din andel och krav – hämtat från tjänsternas egna sidor och villkor.</p>
        <div className="card overflow-x-auto">
          <table className="w-full text-[0.95rem] min-w-[860px]">
            <thead>
              <tr className="text-left bg-ink text-white">
                <th className="px-5 py-4 font-mono text-xs uppercase tracking-wider font-semibold rounded-tl-3xl">Tjänst</th>
                <th className="px-4 py-4 font-mono text-xs uppercase tracking-wider font-semibold">Din andel</th>
                <th className="px-4 py-4 font-mono text-xs uppercase tracking-wider font-semibold">Avgift</th>
                <th className="px-4 py-4 font-mono text-xs uppercase tracking-wider font-semibold">Elavtal</th>
                <th className="px-4 py-4 font-mono text-xs uppercase tracking-wider font-semibold">Elområden</th>
                <th className="px-4 py-4 font-mono text-xs uppercase tracking-wider font-semibold rounded-tr-3xl">Styrbox</th>
              </tr>
            </thead>
            <tbody>
              {TJANSTER.map((t, i) => (
                <tr key={t.slug} className={`border-t border-ink/10 align-top ${t.status === "avslutad" ? "opacity-60" : ""} ${i % 2 ? "bg-paper/50" : ""}`}>
                  <td className="px-5 py-4">
                    <Link href={`/tjanster/${t.slug}`} className="flex items-center gap-3 group">
                      <TjanstMark t={t} size="w-9 h-9 text-base rounded-xl" />
                      <span>
                        <span className="block font-extrabold group-hover:text-grid">{t.namn}</span>
                        <span className="block text-sm text-ink/55">{t.produkt}</span>
                        <StatusChip t={t} />
                      </span>
                    </Link>
                  </td>
                  <td className="px-4 py-4">
                    {t.andelTal !== null ? <span className="font-extrabold text-grid text-lg">{Math.round(t.andelTal * 100)} %{t.slug === "checkwatt" && <span className="block text-xs font-normal text-ink/70">före avgift från balansansvarig</span>}</span> : <span className="text-ink/70">{t.andel.split(" – ")[0]}</span>}
                  </td>
                  <td className="px-4 py-4 text-ink/80">{t.manadsavgift}</td>
                  <td className="px-4 py-4">{t.status === "avslutad" ? "–" : t.elavtalKrav === null ? <Chip>Kompatibelt avtal</Chip> : <span className="text-ink/80">{t.elavtalKrav}</span>}</td>
                  <td className="px-4 py-4 text-ink/80 whitespace-nowrap">{t.elomraden.length === 4 ? "Alla" : t.elomraden.join(", ") || "–"}</td>
                  <td className="px-4 py-4 text-ink/80">{t.hardvaraKort ?? (t.hardvara ? t.hardvara.split(",")[0] : t.status === "avslutad" ? "–" : "Behövs inte")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Kalkylator */}
      <section id="kalkylator" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <p className="eyebrow">Steg 3</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">Vad blir kvar till dig?</h2>
        <p className="mt-3 text-ink/70 max-w-2xl mb-8">
          Samma batteri ger olika mycket beroende på hur tjänsten tar betalt. Dra i reglagen och se skillnaden.
        </p>
        <Kalkylator />
      </section>

      {/* Så funkar det */}
      <section className="bg-ink text-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-volt">Så fungerar det</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold max-w-2xl">Från ditt garage till Svenska kraftnät på fyra steg</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEG.map((s, i) => (
              <div key={s.titel} className="rounded-3xl bg-deep-light p-6">
                <div className="flex items-center justify-between">
                  <span className={`grid place-items-center w-12 h-12 rounded-2xl ${s.farg}`}><s.icon /></span>
                  <span className="font-mono text-white/30 text-2xl font-semibold">0{i + 1}</span>
                </div>
                <p className="mt-5 font-bold text-lg">{s.titel}</p>
                <p className="mt-2 text-white/70 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
          <Link href="/sa-fungerar-det" className="btn-volt mt-10">Läs mer om stödtjänsterna <IconArrow /></Link>
        </div>
      </section>

      {/* Historisk marknadsutveckling */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-[1fr_1.1fr] gap-10 items-center">
        <div>
          <p className="eyebrow">Historisk marknadsutveckling 2022–2026</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">Priserna har rasat – räkna försiktigt</h2>
          <p className="mt-4 text-ink/75 leading-relaxed">
            Svenska kraftnät behöver ungefär lika mycket reserver som förut, men antalet batterier som vill sälja har
            ökat kraftigt. Historiska prisnivåer har varierat kraftigt och sjunkit sedan toppen. Låt stödtjänsterna vara en bonus – inte skälet
            att köpa batteri.
          </p>
          <div className="mt-6 rounded-3xl bg-butter p-5 flex gap-4">
            <IconWarn className="w-7 h-7 shrink-0 text-[#7a5600]" />
            <p className="text-ink/80 leading-relaxed">
              <strong className="text-ink">Emaldo har avslutat Grid Rewards i Sverige.</strong> Det visar risken i att
              räkna hem ett batteri på en enda tjänst. Välj gärna ett batteri som fungerar med flera.
            </p>
          </div>
        </div>
        <PrisDiagram />
      </section>

      {/* Fördjupning */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <p className="eyebrow">Guider</p><h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">Förstå marknaden innan du väljer</h2>
        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <Link href="/guider/fcr-d-och-fcr-n" className="card p-6 hover:border-grid"><h3 className="font-extrabold text-xl">FCR-D eller FCR-N?</h3><p className="mt-2 text-ink/70">Skillnaderna i effekt, laddutrymme och ersättning för ditt batteri.</p><span className="mt-4 inline-block text-grid font-semibold">Läs guiden →</span></Link>
          <Link href="/guider/jamfor-aggregator" className="card p-6 hover:border-grid"><h3 className="font-extrabold text-xl">Jämför aggregatoravtal</h3><p className="mt-2 text-ink/70">Sex frågor och ett räkneexempel på fast avgift jämfört med intäktsandel.</p><span className="mt-4 inline-block text-grid font-semibold">Läs guiden →</span></Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <Faq title="Vanliga frågor" items={FAQ} />
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Tjänster för hembatterier på flexmarknaden",
          itemListElement: AKTIVA.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${t.namn} ${t.produkt}`,
            url: `${SITE_URL}/tjanster/${t.slug}`,
          })),
        }}
      />
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-white border border-ink/10 px-3 py-3">
      <p className="text-2xl font-extrabold text-grid tabular-nums">{value}</p>
      <p className="text-xs text-ink/60 leading-snug mt-0.5">{label}</p>
    </div>
  );
}

// Taket för FCR-N i kr per kW och år (Svenska kraftnäts Mimer, sammanställt av Elbilsvaruhuset nov 2026).
const PRISER = [
  { ar: "2022", v: 6320 },
  { ar: "2023", v: 6460 },
  { ar: "2024", v: 4640 },
  { ar: "2025", v: 2620 },
  { ar: "2026*", v: 2070 },
];

function PrisDiagram() {
  const max = 7000;
  return (
    <figure className="card p-6">
      <figcaption className="font-bold">Tak för FCR-N, kr per kW och år</figcaption>
      <p className="text-sm text-ink/55">Vid full tillgänglighet. *Januari–september.</p>
      <div className="mt-6 flex items-end gap-3 sm:gap-5 h-56">
        {PRISER.map((p, i) => (
          <div key={p.ar} className="flex-1 flex flex-col items-center justify-end h-full">
            <span className="text-sm font-bold tabular-nums mb-1.5">{p.v.toLocaleString("sv-SE")}</span>
            <div
              className="w-full rounded-t-2xl"
              style={{ height: `${(p.v / max) * 100}%`, background: i === PRISER.length - 1 ? "#c8f03c" : "#0b7a5e" }}
            />
            <span className="mt-2 text-sm font-semibold text-ink/70">{p.ar}</span>
          </div>
        ))}
      </div>
      <p className="mt-5 text-xs text-ink/50">
        Källa:{" "}
        <a className="underline" href="https://news.cision.com/se/elbilsvaruhuset-se/r/stodtjanster-solcellsbatteri-2026--sa-mycket-kan-du-tjana,c4417201">
          Elbilsvaruhuset
        </a>{" "}
        utifrån <a className="underline" href="https://mimer.svk.se/PrimaryRegulation/PrimaryRegulationIndex">Svenska kraftnäts Mimer</a>.
      </p>
    </figure>
  );
}
