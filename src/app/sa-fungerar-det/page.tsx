import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { IconArrow } from "@/components/Icons";

export const metadata = pageMetadata(
  "Så fungerar flexmarknaden för hembatterier",
  "FCR-D, FCR-N, mFRR och lokala flexmarknader förklarade. Vad en aggregator gör, hur ersättningen räknas och vad du ska tänka på innan du ansluter ditt batteri.",
  "/sa-fungerar-det"
);

const MARKNADER = [
  { namn: "FCR-D upp och ned", farg: "bg-mint", text: "Störningsreserv. Aktiveras automatiskt när frekvensen avviker mer än 0,1 Hz, till exempel när ett kraftverk löser ut. Batteriet står mest i beredskap – det är den vanligaste tjänsten för hembatterier." },
  { namn: "FCR-N", farg: "bg-sky", text: "Normaldriftsreserv. Jämnar ut de små svängningarna runt 50 Hz hela tiden. Ger fler laddcykler men har haft något stabilare priser än FCR-D." },
  { namn: "aFRR och mFRR", farg: "bg-butter", text: "Långsammare reserver som återställer frekvensen efter en störning. mFRR aktiveras manuellt. Några aggregatorer, till exempel Greenely och CheckWatt, säljer dem också." },
  { namn: "Lokal flexibilitet", farg: "bg-clay", text: "Ditt nätbolag köper minskad effekt under de kallaste vinterdagarna, när ledningarna är hårt belastade. Finns bara i vissa områden." },
];

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 article">
      <p className="eyebrow not-prose">Guide</p>
      <h1 className="text-4xl sm:text-5xl font-extrabold mt-2 mb-6 leading-tight">Så fungerar flexmarknaden för ditt hembatteri</h1>
      <p className="!text-xl !text-ink">
        Elnätet måste vara i balans varje sekund. När det svajar behöver någon snabbt öka eller minska sin effekt – och
        det får man betalt för. Ett hembatteri är perfekt för jobbet, men du kan inte sälja direkt till Svenska kraftnät.
      </p>

      <h2>Varför behövs en aggregator?</h2>
      <p>
        Svenska kraftnät köper stödtjänster i block på minst 0,1 MW, alltså 100 kW. Ett villabatteri har oftast 5–15 kW.
        En aggregator samlar därför tusentals batterier i ett virtuellt kraftverk och säljer dem via en så kallad BSP,
        en leverantör av balanstjänster med avtal mot Svenska kraftnät. Både BSP:n och aggregatorn tar sin del innan
        resten betalas till dig.
      </p>

      <h2>Marknaderna ditt batteri kan sälja på</h2>
      <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
        {MARKNADER.map((m) => (
          <div key={m.namn} className={`${m.farg} rounded-3xl p-5`}>
            <p className="font-extrabold text-ink">{m.namn}</p>
            <p className="mt-2 text-ink/75 leading-relaxed">{m.text}</p>
          </div>
        ))}
      </div>

      <h2>Så räknas ersättningen</h2>
      <p>
        Du får betalt för <strong>effekten</strong> (kW) som står i beredskap, timme för timme – inte för hur mycket
        lagring (kWh) batteriet har. Ersättningen betalas även när batteriet inte behövs. Tre saker avgör vad du får:
      </p>
      <ol>
        <li><strong>Marknadspriset.</strong> Det sätts i auktioner och har fallit kraftigt sedan 2022.</li>
        <li><strong>Tillgängligheten.</strong> Timmar då batteriet laddar solel eller används i huset säljs inte.</li>
        <li><strong>Tjänstens andel och avgifter.</strong> Allt från 0 % plus fast avgift (Varberg Energi) till omkring hälften.</li>
      </ol>

      <h2>Fem saker att kolla innan du väljer</h2>
      <ol>
        <li>Fungerar din exakta kombination av batteri och växelriktare? Fråga tjänsten eller installatören.</li>
        <li>Måste du byta elavtal – och är det elavtalet bra för dig i övrigt?</li>
        <li>Krävs en styrbox, och vad kostar den inklusive installation?</li>
        <li>Hur stor andel får du, och finns det en fast månadsavgift som äter upp intäkten när priserna är låga?</li>
        <li>Finns tjänsten i ditt elområde?</li>
      </ol>

      <h2>Effektavgiften</h2>
      <p>
        Laddar batteriet från nätet samtidigt som huset drar mycket kan din toppeffekt öka. Har ditt nätbolag en
        effektavgift, kontrollera att tjänsten tar hänsyn till det. Många nätbolag har dock pausat eller tagit bort
        effektavgiften under 2026.
      </p>

      <div className="not-prose mt-10">
        <Link href="/#hitta" className="btn-ink">Hitta tjänst för ditt batteri <IconArrow /></Link>
      </div>

      <h2>Källor</h2>
      <ul>
        <li><a href="https://www.svk.se/om-kraftsystemet/om-systemansvaret/verktyg-for-systemdrift/stodtjanster-och-avhjalpande-atgarder/sa-kan-du-som-privatperson-bidra-med-stodtjanster/">Svenska kraftnät: Så kan du som privatperson bidra med stödtjänster</a></li>
        <li><a href="https://mimer.svk.se/PrimaryRegulation/PrimaryRegulationIndex">Svenska kraftnät: Prisdatabasen Mimer</a></li>
        <li><a href="https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik.4.676f4884175c97df4192870.html">Skatteverket: Skattereduktion för grön teknik</a></li>
      </ul>
    </main>
  );
}
