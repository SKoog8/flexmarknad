import Link from "next/link";
import { notFound } from "next/navigation";
import { Chip, StatusChip, TjanstMark } from "@/components/Badge";
import { IconArrow, IconCheck, IconWarn, IconX } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import { TJANSTER, tjanst } from "@/lib/tjanster";
import { datum } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return TJANSTER.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = tjanst((await params).slug);
  if (!t) return {};
  const title = t.status === "avslutad" ? `${t.namn} ${t.produkt} – avslutad i Sverige` : `${t.namn} ${t.produkt}: avgift, andel och krav`;
  return pageMetadata(title, `${t.kort} Jämför ${t.namn} med andra tjänster för hembatterier.`, `/tjanster/${t.slug}`);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const t = tjanst((await params).slug);
  if (!t) notFound();

  const fakta: [string, React.ReactNode][] = [
    ["Din andel av intäkterna", t.andel],
    ["Avgift för tjänsten", <>{t.manadsavgift}{t.avgiftNot && <span className="block text-sm text-ink/55 mt-1">{t.avgiftNot}</span>}</>],
    ["Ersättningsmodell", t.ersattningsmodell],
    ["Elavtal", t.elavtalKrav ?? "Du kan behålla ditt elavtal (om elbolaget finns på tjänstens lista)"],
    ["Elområden", <>{t.elomraden.length === 4 ? "SE1–SE4" : t.elomraden.join(", ") || "–"}{t.elomradenNot && <span className="block text-sm text-ink/55 mt-1">{t.elomradenNot}</span>}</>],
    ["Extra utrustning", t.hardvara ?? "Ingen"],
    ["Kräver solceller", t.solcellerNot ?? (t.kraverSolceller ? "Ja" : "Nej")],
    ["Elbil eller laddbox", t.elbil ? "Kan också vara med" : "Nej"],
  ];

  const andra = TJANSTER.filter((x) => x.slug !== t.slug && x.status === "aktiv").slice(0, 3);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-6">
      <nav className="text-sm text-ink/55 mb-6">
        <Link href="/" className="hover:text-grid">Flexmarknad</Link> / <Link href="/#jamfor" className="hover:text-grid">Tjänster</Link> / {t.namn}
      </nav>

      <div className="rounded-[2rem] p-6 sm:p-10 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${t.farg}, #0d2a2c 85%)` }}>
        <svg className="absolute right-0 bottom-0 w-[420px] opacity-20" viewBox="0 0 400 120" aria-hidden="true">
          <path d="M0 60c25 0 25-40 50-40s25 80 50 80 25-80 50-80 25 80 50 80 25-80 50-80 25 80 50 80 25-40 50-40" fill="none" stroke="#c8f03c" strokeWidth="6" />
        </svg>
        <div className="relative flex items-center gap-4">
          <span className="grid place-items-center w-16 h-16 rounded-3xl bg-white text-3xl font-extrabold" style={{ color: t.farg }}>{t.namn.charAt(0).toUpperCase()}</span>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-volt">{t.produkt}</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold">{t.namn}</h1>
          </div>
        </div>
        <p className="relative mt-5 text-lg sm:text-xl text-white/85 max-w-2xl leading-relaxed">{t.kort}</p>
        <div className="relative mt-5 flex flex-wrap gap-2">
          <StatusChip t={t} />
          {t.marknader.map((m) => <Chip key={m} tone="ink">{m}</Chip>)}
        </div>
      </div>

      {t.status === "avslutad" && (
        <div className="mt-6 rounded-3xl bg-clay p-5 flex gap-4">
          <IconWarn className="w-7 h-7 shrink-0 text-[#9a3412]" />
          <p className="text-ink/85 leading-relaxed">
            Tjänsten är avslutad i Sverige. Köpte du batteriet med löfte om ersättning kan du ha rätt att klaga hos säljaren –
            läs <a className="underline font-semibold" href={t.url}>Konsumentverkets svar</a>. Se nedan vilka andra tjänster som finns.
          </p>
        </div>
      )}

      {t.slug === "greenely" && (
        <aside className="mt-6 rounded-3xl bg-butter p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <IconWarn className="w-7 h-7 shrink-0 text-[#9a3412]" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-ink/70">Lägesbild kontrollerad 28 december 2026</p>
              <h2 className="text-xl font-extrabold mt-1">Polarium: kontrollera molntjänst och garanti</h2>
              <p className="mt-3 text-ink/85 leading-relaxed">I sin konkursinformation skriver Greenely att fjärrstyrningen av Polarium-batterier när informationen publicerades fungerade via Polariums molntjänst. Om molntjänsten upphör kan Greenely inte längre nå batteriet på det sättet. Det innebär inte att all lokal batterifunktion upphör. Aktuell och framtida drift samt möjlighet att nyansluta en viss modell är inte bekräftade här.</p>
              <p className="mt-3 text-ink/85 leading-relaxed">Konkursförvaltaren meddelade den 18 december att bindande avtal tecknats om att överlåta verksamheten, med Invex Group som köpare av privatmarknaden och distribuerade batterisystem. Tillträdet väntas i början av 2027 efter nödvändiga godkännanden. Beskedet bekräftar inte fortsatt molndrift eller att en enskild kunds garanti övertas.</p>
              <p className="mt-3 text-ink/85 leading-relaxed">Greenely uppger att ersättningen i befintliga VPP-avtal gäller enligt avtalet. Det är inte en garanti för framtida marknadsintäkter eller ett nytt erbjudande. Kontrollera dina egna villkor och eventuella kampanjkrav. Säljarens reklamationsansvar vid konsumentköp är skilt från tillverkarens frivilliga garanti, vars fortsättning Greenely ännu inte kunnat bekräfta.</p>
              <p className="mt-3 font-semibold text-ink">Inför ett nytt köp: begär skriftligt besked om exakt modell och nyanslutning, molnberoendet, samt namngiven säljare, serviceansvarig och garantigivare.</p>
              <p className="mt-3 text-sm text-ink/75">Läs <a className="underline font-semibold" href="https://support.greenely.com/sv/articles/18556033-polariums-konkurs-fragor-och-svar">Greenelys frågor och svar</a>, <a className="underline font-semibold" href="https://ackordscentralen.se/se/aktuellt/polariums-verksamhet-saljs-till-goldcup-41091-ab-under-namnandring-till-polarium-ab-och-invex-group">konkursförvaltarens besked</a> och <a className="underline font-semibold" href="https://www.konsumentverket.se/fragor-och-svar/3249414/ska-jag-anvanda-min-garanti-eller-reklamationsratt/">Konsumentverkets vägledning</a>.</p>
            </div>
          </div>
        </aside>
      )}

      <div className="mt-8 grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <div className="card p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold mb-4">Villkor i korthet</h2>
          <dl className="divide-y divide-ink/10">
            {fakta.map(([k, v]) => (
              <div key={k} className="py-3.5 grid sm:grid-cols-[200px_1fr] gap-1 sm:gap-4">
                <dt className="font-semibold text-ink/60">{k}</dt>
                <dd className="text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-6">
          {(t.plus.length > 0 || t.minus.length > 0) && (
            <div className="card p-6">
              {t.plus.length > 0 && (
                <>
                  <p className="font-bold mb-3">Bra</p>
                  <ul className="space-y-2 mb-5">
                    {t.plus.map((p) => (
                      <li key={p} className="flex gap-2.5"><span className="grid place-items-center w-6 h-6 rounded-full bg-mint text-grid shrink-0"><IconCheck className="w-4 h-4" /></span>{p}</li>
                    ))}
                  </ul>
                </>
              )}
              <p className="font-bold mb-3">Tänk på</p>
              <ul className="space-y-2">
                {t.minus.map((p) => (
                  <li key={p} className="flex gap-2.5"><span className="grid place-items-center w-6 h-6 rounded-full bg-clay text-[#c2410c] shrink-0"><IconX className="w-4 h-4" /></span>{p}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="card p-6">
            <p className="font-bold mb-3">Batterier och växelriktare</p>
            <div className="flex flex-wrap gap-2">
              {t.marken.map((m) => <span key={m} className="rounded-full border border-ink/15 px-3 py-1 text-sm font-semibold">{m}</span>)}
            </div>
            {t.markenNot && <p className="mt-3 text-sm text-ink/60 leading-relaxed">{t.markenNot}</p>}
          </div>

          {t.status !== "avslutad" && (
            <a href={t.url} className="btn-ink w-full" rel="noopener">Till {t.namn} <IconArrow /></a>
          )}
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold mb-4">Jämför med</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {andra.map((x) => (
            <Link key={x.slug} href={`/tjanster/${x.slug}`} className="card p-5 hover:-translate-y-0.5 transition-transform">
              <div className="flex items-center gap-3"><TjanstMark t={x} /><div><p className="font-extrabold">{x.namn}</p><p className="text-sm text-ink/55">{x.produkt}</p></div></div>
              <p className="mt-3 text-sm text-ink/70 leading-relaxed">{x.kort}</p>
            </Link>
          ))}
        </div>
        <Link href="/#jamfor" className="inline-flex items-center gap-1.5 mt-5 font-bold text-grid">Se hela jämförelsen <IconArrow /></Link>
      </section>

      <section className="mt-12 text-sm text-ink/60">
        <p className="font-semibold text-ink mb-2">Källor (senaste fullständiga genomgång {datum(t.checkedAt)})</p>
        <ul className="space-y-1">
          {t.kallor.map((k) => <li key={k.url}><a className="underline hover:text-grid" href={k.url}>{k.namn}</a></li>)}
        </ul>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Flexmarknad", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: t.namn, item: `${SITE_URL}/tjanster/${t.slug}` },
          ],
        }}
      />
    </main>
  );
}
