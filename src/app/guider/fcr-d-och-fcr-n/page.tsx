import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "FCR-D och FCR-N – skillnaden för ditt hembatteri",
  "Så skiljer sig FCR-D upp, FCR-D ned och FCR-N. Förstå effekt, lagringsutrymme och ersättning innan du väljer stödtjänster för hembatteriet.",
  "/guider/fcr-d-och-fcr-n"
);

export default function Page() {
  return <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 article">
    <p className="eyebrow not-prose">Guide · Stödtjänster</p>
    <h1 className="text-4xl sm:text-5xl font-extrabold mt-2 mb-6 leading-tight">FCR-D och FCR-N: vad är skillnaden?</h1>
    <p className="!text-xl !text-ink">FCR-D hjälper elsystemet vid större frekvensavvikelser. FCR-N stabiliserar frekvensen vid mindre, normala variationer. Båda kan vara intressanta för ett hembatteri, men ställer olika krav på batteriets effekt och utrymme för laddning.</p>
    <h2>Tre olika frekvensreserver</h2>
    <div className="not-prose grid sm:grid-cols-3 gap-3 my-6">
      <div className="card p-5"><h3 className="font-extrabold">FCR-D upp</h3><p className="mt-2 text-ink/75">Vid låg frekvens: batteriet kan bidra genom att mata ut mer eller dra mindre effekt.</p></div>
      <div className="card p-5"><h3 className="font-extrabold">FCR-D ned</h3><p className="mt-2 text-ink/75">Vid hög frekvens: batteriet kan bidra genom att ladda mer eller mata ut mindre effekt.</p></div>
      <div className="card p-5"><h3 className="font-extrabold">FCR-N</h3><p className="mt-2 text-ink/75">Reglerar åt båda hållen vid små variationer runt 50 Hz. Det krävs utrymme att både ladda och ladda ur.</p></div>
    </div>
    <h2>Effekt i kW är inte samma sak som energi i kWh</h2>
    <p>En växelriktare på 5 kW och ett batteri på 10 kWh är inte automatiskt godkända för 5 kW stödtjänster. Det beror bland annat på tekniska krav, laddnivå, anslutning och vilken reserv resursen är förkvalificerad för.</p>
    <p>Som ett rent energiexempel motsvarar 3 kW under 20 minuter 1 kWh. Under en timme motsvarar samma effekt 3 kWh. För FCR-N måste batteriet dessutom kunna hantera båda riktningarna. Exemplet är inte en beräkning av tillåten budvolym.</p>
    <h2>Vad betalas ersättningen för?</h2>
    <p>På reservmarknaderna betalas ersättning för kapacitet som faktiskt upphandlats. FCR-N har även hantering av aktiverad balansenergi. Svenska kraftnät betalar sin avtalspart, inte enskilda hushåll; vad du själv får avgörs av ditt avtal med tjänsteleverantören.</p>
    <p>Jämför därför inte pris per kW på två olika reservmarknader som om det vore samma sak. Fråga efter vilken kapacitet som kan säljas, hur ersättning och avgifter räknas samt hur laddenergi och nätavgifter hanteras.</p>
    <h2>Vilken reserv passar mitt batteri?</h2>
    <p>Börja med att jämföra tjänster för just din kombination av batteri och växelriktare. Fråga sedan om tillgänglig effekt, garantivillkor och om styrningen lämnar den reservladdning du själv vill ha. Det finns ingen reserv som alltid är mest lönsam eller bäst för alla batterier.</p>
    <div className="not-prose flex flex-wrap gap-3 my-8"><Link href="/#hitta" className="btn-ink">Hitta tjänst för ditt batteri</Link><Link href="/guider/jamfor-aggregator" className="btn-ghost">Jämför avtalsvillkoren</Link></div>
    <h2>Källor och vidare läsning</h2>
    <ul>
      <li><a href="https://www.svk.se/aktorsportalen/bidra-med-reserver/om-olika-reserver/fcr-d-upp/">Svenska kraftnät: FCR-D upp</a></li>
      <li><a href="https://www.svk.se/aktorsportalen/bidra-med-reserver/om-olika-reserver/fcr-d-ned/">Svenska kraftnät: FCR-D ned</a></li>
      <li><a href="https://www.svk.se/aktorsportalen/bidra-med-reserver/om-olika-reserver/fcr-n/">Svenska kraftnät: FCR-N</a></li>
      <li><a href="https://www.svk.se/aktorsportalen/bidra-med-reserver/handel-prissattning/">Svenska kraftnät: Handel och prissättning</a></li>
    </ul>
  </main>;
}
