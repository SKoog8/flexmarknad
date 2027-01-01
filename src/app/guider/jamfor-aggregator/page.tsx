import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Jämför aggregatorer för hembatteri – checklista inför avtal",
  "Jämför avtalsvillkor, kompatibilitet, ersättning, avgifter och batterigaranti. Sex frågor att ställa före anslutning till flexmarknaden.",
  "/guider/jamfor-aggregator"
);

export default function Page() {
  return <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 article">
    <p className="eyebrow not-prose">Guide · Jämför avtal</p>
    <h1 className="text-4xl sm:text-5xl font-extrabold mt-2 mb-6 leading-tight">Så jämför du aggregatorer för hembatterier</h1>
    <p className="!text-xl !text-ink">Vilken aggregator ger bäst ersättning? Det är inte bara procentsatsen som avgör. Två erbjudanden kan baseras på olika marknader, olika tillgänglighet och olika kostnader. Begär därför jämförbara uppgifter innan du ansluter batteriet.</p>
    <h2>Sex frågor att ställa innan du skriver på</h2>
    <ol>
      <li><strong>Är min utrustning kompatibel?</strong> Be om besked för exakt modell, växelriktare, effekt och mjukvaruversion. Ett märke i en lista är ingen garanti för stöd.</li>
      <li><strong>Hur stor effekt kan ni sälja?</strong> Fråga efter förväntad säljbar effekt, vilka marknader tjänsten deltar i och om förkvalificering återstår.</li>
      <li><strong>Hur beräknas min ersättning?</strong> Är det ett fast belopp, en andel av intäkten eller en kombination? Kontrollera vad andelen faktiskt beräknas på.</li>
      <li><strong>Vad kostar det totalt?</strong> Ta med månadsavgift, extra styrutrustning, installation, eventuellt nytt elavtal och kostnaden för el som laddas från nätet.</li>
      <li><strong>Kan jag prioritera huset?</strong> Fråga om minsta laddnivå vid strömavbrott (om ditt system har reservkraft), egen solel, effekttoppar och vad som händer vid avbrott i internet.</li>
      <li><strong>Vilka villkor gäller över tid?</strong> Läs garanti, uppsägning, möjligheten att byta leverantör och vad som händer om tjänsten ändrar ersättningsmodell.</li>
    </ol>
    <h2>Räkneexempel: procentandel eller fast avgift?</h2>
    <p>Anta två påhittade avtal med exakt samma ersättningsunderlag före avgifter. Avtal A betalar 80 % och tar 50 kr/månad. Avtal B betalar hela beloppet men tar 150 kr/månad.</p>
    <div className="not-prose card overflow-x-auto my-6">
      <table className="w-full text-sm text-left"><caption className="p-3 text-left font-semibold">Exempel per år (före skatt och övriga kostnader)</caption>
      <thead className="bg-ink text-white"><tr><th scope="col" className="p-3">Underlag</th><th scope="col" className="p-3">Avtal A</th><th scope="col" className="p-3">Avtal B</th></tr></thead>
      <tbody>{[[3000,1800,1200],[6000,4200,4200],[12000,9000,10200]].map(([gross,a,b])=><tr key={gross} className="border-t border-ink/10"><th scope="row" className="p-3">{gross.toLocaleString("sv-SE")} kr</th><td className="p-3">{a.toLocaleString("sv-SE")} kr</td><td className="p-3">{b.toLocaleString("sv-SE")} kr</td></tr>)}</tbody></table>
    </div>
    <p>Vid 6 000 kr är avtalen likvärdiga i detta exempel. Under det beloppet är A billigare, över det B. Det illustrerar varför en avgiftsmodell inte kan utses till bäst utan att veta ersättningsunderlaget. Siffrorna avser inte verkliga företag och är ingen intäktsprognos.</p>
    <h2>Jämför först med att inte ha en flextjänst</h2>
    <p>Om du redan äger batteriet kan du jämföra nyttan av tjänsten med hur batteriet används idag. Värdera också möjligheten att lagra solel eller minska elkostnaderna. Räkna inte samma besparing två gånger om tjänsten behöver samma batterikapacitet.</p>
    <p>Om nätbolaget debiterar effekt behöver du också jämföra kostnaden efter ändrat nätuttag; <Link href="/sa-fungerar-det#effektavgiften">se hur effektavgifter 2027 påverkar jämförelsen</Link>.</p>
    <p>Överväger du ett nytt batteri bör investeringen fungera även vid låg ersättning över tid. Svenska kraftnät framhåller att ersättningen varierar med marknadens förutsättningar och att ditt avtal avgör vad du får.</p>
    <div className="not-prose flex flex-wrap gap-3 my-8"><Link href="/#jamfor" className="btn-ink">Jämför tjänsterna</Link><Link href="/#kalkylator" className="btn-ghost">Prova avgiftskalkylatorn</Link></div>
    <h2>Källor och vidare läsning</h2>
    <ul>
      <li><a href="https://ei.se/konsument/anvand-el-smartare/styr-din-elanvandning/salj-din-flexibilitet">Energimarknadsinspektionen: Sälj din flexibilitet</a></li>
      <li><a href="https://ei.se/konsument/anvand-el-smartare/styr-din-elanvandning/styr-solel-och-hembatteri">Energimarknadsinspektionen: Styr solel och hembatteri</a></li>
      <li><a href="https://www.svk.se/om-kraftsystemet/om-systemansvaret/verktyg-for-systemdrift/stodtjanster-och-avhjalpande-atgarder/sa-kan-du-som-privatperson-bidra-med-stodtjanster/">Svenska kraftnät: Privatpersoners stödtjänster</a></li>
    </ul>
  </main>;
}
