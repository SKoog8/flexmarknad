import { pageMetadata } from "@/lib/metadata";
import { CHECKED_AT } from "@/lib/tjanster";
import { datum } from "@/lib/format";

export const metadata = pageMetadata(
  "Om jämförelsen",
  "Hur Flexmarknad jämför tjänster för hembatterier, var uppgifterna kommer ifrån och hur sajten finansieras.",
  "/om"
);

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 article">
      <h1 className="text-4xl sm:text-5xl font-extrabold mb-6">Om Flexmarknad</h1>
      <p>
        Flexmarknad är en oberoende jämförelse av tjänsterna som låter svenska hembatterier sälja flexibilitet till
        elnätet. Villkoren är ofta utspridda över FAQ-sidor, villkors-PDF:er och prislistor – vi samlar dem på ett ställe.
      </p>
      <h2>Så gör vi jämförelsen</h2>
      <ul>
        <li>Varje uppgift hämtas i första hand från tjänstens egen webbplats eller villkor. Varje tjänst har sina källor listade.</li>
        <li>När en tjänst inte publicerar en uppgift, till exempel hur stor andel du får, skriver vi det i stället för att gissa.</li>
        <li>Vi gick senast igenom alla villkor {datum(CHECKED_AT)}. Ser du något som är fel eller har ändrats? Hör av dig så rättar vi.</li>
        <li>Kalkylatorn är ett räkneexempel. Den bygger på Svenska kraftnäts historiska priser och kan inte förutsäga framtiden.</li>
      </ul>
      <h2 id="finansiering">Så finansieras sajten</h2>
      <p>
        Vi har i dag inga betalda samarbeten med tjänsterna som jämförs, och ingen tjänst kan betala för en bättre
        placering. Om vi i framtiden använder annonslänkar märks de tydligt.
      </p>
      <h2>Inte finansiell rådgivning</h2>
      <p>
        Innehållet är allmän information. Ersättningen för stödtjänster varierar kraftigt, och tjänster kan ändra sina
        villkor eller sluta erbjudas. Räkna alltid på ditt eget hus innan du köper ett batteri.
      </p>
    </main>
  );
}
