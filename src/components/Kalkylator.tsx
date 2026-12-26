"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AKTIVA, NIVAER } from "@/lib/tjanster";
import { kr } from "@/lib/format";
import { TjanstMark } from "./Badge";

export default function Kalkylator() {
  const [kw, setKw] = useState(10);
  const [kwh, setKwh] = useState(15);
  const [tillg, setTillg] = useState(60);
  const [niva, setNiva] = useState(NIVAER[0].id);

  const krPerKw = NIVAER.find((n) => n.id === niva)!.krPerKw;
  const brutto = kw * krPerKw * (tillg / 100);

  const rader = useMemo(() => {
    return AKTIVA.map((t) => {
      if (t.andelTal === null || t.avgiftPerAr === null) return { t, netto: null as number | null };
      // Varberg Energi har en högre avgift för batterier över 15 kWh.
      const avgift = t.slug === "varberg-energi" && kwh > 15 ? 299 * 12 : t.avgiftPerAr;
      return { t, netto: brutto * t.andelTal - avgift, avgift };
    }).sort((a, b) => (b.netto ?? -Infinity) - (a.netto ?? -Infinity));
  }, [brutto, kwh]);

  const max = Math.max(1, ...rader.map((r) => r.netto ?? 0));

  return (
    <div className="grid lg:grid-cols-[360px_1fr] gap-6">
      <div className="card p-6 h-fit">
        <Slider label="Antagen säljbar effekt" value={kw} min={3} max={20} step={1} unit="kW" onChange={setKw} hint="Säljbar, godkänd effekt kan vara lägre än växelriktarens märkeffekt." />
        <Slider label="Batteriets storlek" value={kwh} min={5} max={30} step={1} unit="kWh" onChange={setKwh} />
        <Slider
          label="Tillgänglig för stödtjänster"
          value={tillg}
          min={20}
          max={95}
          step={5}
          unit="%"
          onChange={setTillg}
          hint="Andelen av årets timmar då batteriet faktiskt säljs på marknaden. Resten används till huset."
        />
        <p className="text-sm font-semibold text-ink/70 mb-2 mt-5">Prisnivå på marknaden</p>
        <div className="grid grid-cols-2 gap-2">
          {NIVAER.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setNiva(n.id)}
              className={`rounded-2xl border px-3 py-2 text-left text-sm transition-colors ${niva === n.id ? "border-grid bg-mint" : "border-ink/15 bg-white hover:border-ink/30"}`}
            >
              <span className="block font-bold">{n.label}</span>
              <span className="text-ink/60">{n.krPerKw.toLocaleString("sv-SE")} kr/kW</span>
            </button>
          ))}
        </div>
        <div className="mt-6 rounded-2xl bg-ink text-white p-4">
          <p className="text-sm text-white/60">Hypotetisk bruttoersättning före avgifter</p>
          <p className="text-3xl font-extrabold text-volt">{kr(brutto)}<span className="text-base font-semibold text-white/60"> /år</span></p>
        </div>
      </div>

      <div className="card p-6">
        <p className="font-bold text-lg">Räkneexempel före övriga avgifter per år</p>
        <p className="text-sm text-ink/60 mb-5">Alla rader antar samma bruttoersättning; det är inte en prognos eller rangordning av verklig lönsamhet. Bara visad intäktsandel och fast tjänsteavgift är inräknade. Övriga avgifter, elavtal, styrbox, energikostnader och skatt ingår inte.</p>
        <ul className="space-y-4">
          {rader.map(({ t, netto }) => (
            <li key={t.slug}>
              <div className="flex items-center gap-3">
                <TjanstMark t={t} size="w-8 h-8 text-sm rounded-xl" />
                <Link href={`/tjanster/${t.slug}`} className="font-bold hover:text-grid">{t.namn}</Link>
                <span className={`ml-auto font-extrabold tabular-nums ${netto !== null && netto < 0 ? "text-[#c2410c]" : ""}`}>
                  {netto === null ? <span className="text-sm font-semibold text-ink/45">Går inte att räkna</span> : kr(netto)}
                </span>
              </div>
              {netto !== null ? (
                <div className="mt-2 h-2.5 rounded-full bg-paper-dark/60 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(0, (netto / max) * 100)}%`, background: t.farg }} />
                </div>
              ) : (
                <p className="mt-1 text-xs text-ink/50 pl-11">{t.andel}</p>
              )}
              {t.slug === "checkwatt" && netto !== null && <p className="mt-2 text-sm text-ink/75">Beloppet är före avgift från balansansvarig. CheckWatt anger att den normalt är 5–10 % av intäkterna från stödtjänster. Vi räknar inte av den eftersom underlag och avgiftsordning kan variera. <a className="underline text-grid" href="https://checkwatt.com/sv/faq-vanliga-fragor/">CheckWatts villkor</a>.</p>}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-ink/55 leading-relaxed">
          Räkneexempel, inte ett löfte. Prisnivåerna är taket för FCR-N vid full tillgänglighet, räknat ur Svenska kraftnäts
          prisdatabas. Andra stödtjänster har andra priser, och FCR-D upp har fallit ännu mer. Varberg Energis avgift täcker
          även spotprisoptimering, som inte räknas här.
        </p>
      </div>
    </div>
  );
}

function Slider(p: { label: string; value: number; min: number; max: number; step: number; unit: string; onChange: (v: number) => void; hint?: string }) {
  const id = p.label.replace(/\s/g, "-");
  return (
    <div className="mb-5">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-semibold text-ink/70">{p.label}</label>
        <span className="font-extrabold tabular-nums">{p.value} {p.unit}</span>
      </div>
      <input
        id={id}
        type="range"
        min={p.min}
        max={p.max}
        step={p.step}
        value={p.value}
        onChange={(e) => p.onChange(Number(e.target.value))}
        className="w-full mt-2 accent-[#0b7a5e]"
      />
      {p.hint && <p className="text-xs text-ink/55 mt-1">{p.hint}</p>}
    </div>
  );
}
