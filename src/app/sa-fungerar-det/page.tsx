import Link from "next/link";
import HeroArt from "@/components/HeroArt";
import { pageMetadata } from "@/lib/metadata";
import { IconArrow } from "@/components/Icons";

export const metadata = pageMetadata(
  "Så fungerar flexmarknaden för hembatterier",
  "FCR-D, FCR-N, mFRR och lokala flexmarknader förklarade. Vad en aggregator gör, hur ersättningen räknas och vad du ska tänka på innan du ansluter ditt batteri.",
  "/sa-fungerar-det"
);

const MARKNADER = [
  { namn: "FCR-D upp och ned", farg: "bg-mint", text: "Störningsreserv. Aktiveras automatiskt när frekvensen avviker mer än 0,1 Hz, till exempel när ett kraftverk löser ut. Batteriet står mest i beredskap – det är den vanligaste tjänsten för hembatterier." },
  { namn: "FCR-N", farg: "bg-sky", text: "Normaldriftsreserv. Jämnar ut de små svängningarna runt 50 Hz hela tiden. Behöver utrymme för att både ladda och ladda ur." },
  { namn: "aFRR och mFRR", farg: "bg-butter", text: "Långsammare reserver som återställer frekvensen efter en störning. mFRR är en frekvensåterställningsreserv. Några aggregatorer, till exempel Greenely och CheckWatt, säljer dem också." },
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
        En aggregator samlar resurser från hushåll i ett virtuellt kraftverk och erbjuder dem via en BSP, en leverantör av balanstjänster med avtal mot Svenska kraftnät. Ersättningen till hushållet beror på det egna avtalet.
      </p>

      <figure className="not-prose my-8">
        <HeroArt className="mx-auto w-full max-w-[420px]" />
        <figcaption className="text-center text-sm text-ink/60 mt-1">Principbild: ett hembatteri kan hjälpa elnätet att hålla frekvensen i balans.</figcaption>
      </figure>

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
        Kapacitetsersättning på reservmarknaden beräknas utifrån upphandlad effekt; för FCR-N hanteras även aktiverad energi. Hushållets ersättning kan vara utformad på andra sätt enligt det egna avtalet. Tre saker avgör vad du får:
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

      <h2 id="effektavgiften">Effektavgifter 2027 och ditt hembatteri</h2>
      <p><strong>Måste alla nätbolag ha effektavgift från 1 januari 2027? Nej.</strong> Ei upphävde föreskrifterna som krävde ett nationellt införande i juni 2026. Det är fortfarande tillåtet att ha en effektavgift om den följer gällande regler. En ny avgiftsmodell utreds; Ei ska redovisa förslaget senast den 12 april 2027.</p>
      <p>Från 1 januari 2027 förtydligas också nätföretagens skyldighet att informera om nätavgifternas beräkning och hur elanvändningen påverkar kostnaden. Leta efter den aktuella prislistan och dina mätvärden hos ditt eget nätbolag.</p>
      <p>Stödtjänsters ersättning på elmarknaden och din effektavgift på elnätsfakturan är två skilda saker. Om batteriet laddar från nätet samtidigt som huset använder mycket el, kan det uppmätta nätuttaget öka. Kontrollera därför hur styrningen fungerar ihop med just ditt nätavtal.</p>
      <h3>Tre frågor innan du ansluter batteriet</h3>
      <ul>
        <li>Vilka tider räknas vid effektdebiteringen, och bygger beräkningen på en enskild topp eller ett genomsnitt av flera mätvärden?</li>
        <li>Tar flextjänsten hänsyn till mitt nätbolags tariff och faktiskt nätuttag, även vid samtidig elbilsladdning eller uppvärmning?</li>
        <li>Kan jag jämföra utbetald ersättning med förändringen i elnätskostnad från mina egna mätvärden och fakturor?</li>
      </ul>
      <p><strong>Räkneexempel:</strong> Om en tänkt tariff debiterar 80 kr per kW på den högsta uppmätta medeleffekten under månaden, kostar en ökning från 5 till 8 kW ytterligare 240 kr den månaden (3 × 80 kr). Vid en annan mätperiod eller beräkning blir utfallet ett annat. Detta är inte en faktisk tariff eller prognos.</p>
      <p className="text-sm">Reglerna kontrollerades den 1 januari 2027 mot Energimarknadsinspektionens aktuella vägledning.</p>

      <div className="not-prose mt-10">
        <Link href="/#hitta" className="btn-ink">Hitta tjänst för ditt batteri <IconArrow /></Link>
      </div>

      <h2>Fördjupa dig</h2>
      <ul><li><Link href="/guider/fcr-d-och-fcr-n">FCR-D och FCR-N – skillnader för ditt batteri</Link></li><li><Link href="/guider/jamfor-aggregator">Checklista för att jämföra aggregatorer</Link></li></ul>
      <h2>Källor</h2>
      <ul>
        <li><a href="https://www.svk.se/om-kraftsystemet/om-systemansvaret/verktyg-for-systemdrift/stodtjanster-och-avhjalpande-atgarder/sa-kan-du-som-privatperson-bidra-med-stodtjanster/">Svenska kraftnät: Så kan du som privatperson bidra med stödtjänster</a></li>
        <li><a href="https://mimer.svk.se/PrimaryRegulation/PrimaryRegulationIndex">Svenska kraftnät: Prisdatabasen Mimer</a></li>
        <li><a href="https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik.4.676f4884175c97df4192870.html">Skatteverket: Skattereduktion för grön teknik</a></li>
        <li><a href="https://ei.se/konsument/el/elnatsavgiften-och-elnatsreglering/effektavgifter">Ei: Effektavgifter och upphävda föreskrifter</a></li>
        <li><a href="https://ei.se/om-oss/nyheter/2026/2026-11-06-vissa-regler-om-elnatsavgifter-upphor-att-galla-den-1-januari-2027">Ei: Nya elmarknadslagen från 1 januari 2027</a></li>
        <li><a href="https://ei.se/om-oss/nyheter/2026/2026-06-08-nya-foreskrifter-ska-forbattra-elnatsforetags-information-till-elanvandare">Ei: Nya informationskrav på nätföretag</a></li>
      </ul>
    </main>
  );
}
