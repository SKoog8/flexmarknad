"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AKTIVA, ALLA_MARKEN, ELOMRADEN, type Elomrade, type Tjanst } from "@/lib/tjanster";
import { TjanstMark } from "./Badge";
import { IconArrow, IconCheck, IconX } from "./Icons";

type Krav = { ok: boolean; text: string };

function prova(t: Tjanst, omrade: Elomrade | "", marke: string, behallaElavtal: boolean, solceller: boolean): Krav[] {
  const krav: Krav[] = [];
  if (omrade) krav.push({ ok: t.elomraden.includes(omrade), text: t.elomraden.includes(omrade) ? `Finns i ${omrade}` : `Inte i ${omrade}` });
  if (marke) krav.push({ ok: t.marken.includes(marke), text: t.marken.includes(marke) ? `Stöder ${marke}` : `Stöder inte ${marke}` });
  if (behallaElavtal)
    krav.push({ ok: t.elavtalKrav === null, text: t.elavtalKrav === null ? "Du kan behålla elavtalet" : `Kräver ${t.elavtalKrav}` });
  if (t.kraverSolceller) krav.push({ ok: solceller, text: solceller ? "Du har solceller" : "Kräver solceller" });
  return krav;
}

export default function Hitta() {
  const [omrade, setOmrade] = useState<Elomrade | "">("");
  const [marke, setMarke] = useState("");
  const [behalla, setBehalla] = useState(false);
  const [solceller, setSolceller] = useState(true);

  const resultat = useMemo(
    () =>
      AKTIVA.map((t) => {
        const krav = prova(t, omrade, marke, behalla, solceller);
        return { t, krav, passar: krav.every((k) => k.ok) };
      }).sort((a, b) => Number(b.passar) - Number(a.passar)),
    [omrade, marke, behalla, solceller]
  );
  const antal = resultat.filter((r) => r.passar).length;

  const select = "w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-grid";

  return (
    <div className="grid lg:grid-cols-[320px_1fr] gap-6">
      <div className="card p-6 h-fit lg:sticky lg:top-24">
        <p className="font-bold text-lg mb-4">Ditt hus</p>
        <label className="block text-sm font-semibold text-ink/70 mb-1.5" htmlFor="omrade">Elområde</label>
        <select id="omrade" className={select} value={omrade} onChange={(e) => setOmrade(e.target.value as Elomrade | "")}>
          <option value="">Vet inte / alla</option>
          {ELOMRADEN.map((o) => (
            <option key={o} value={o}>{o} – {{ SE1: "Luleå", SE2: "Sundsvall", SE3: "Stockholm", SE4: "Malmö" }[o]}</option>
          ))}
        </select>

        <label className="block text-sm font-semibold text-ink/70 mb-1.5 mt-4" htmlFor="marke">Batteri eller växelriktare</label>
        <select id="marke" className={select} value={marke} onChange={(e) => setMarke(e.target.value)}>
          <option value="">Har inget ännu / alla</option>
          {ALLA_MARKEN.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>

        <div className="mt-5 space-y-3">
          <Toggle checked={solceller} onChange={setSolceller} label="Jag har solceller" />
          <Toggle checked={behalla} onChange={setBehalla} label="Jag vill behålla mitt elavtal" />
        </div>
        <p className="mt-5 text-sm text-ink/60 leading-relaxed">
          Märkeslistan är en fingervisning – även inom ett märke fungerar vissa modeller men inte andra.
        </p>
      </div>

      <div>
        <p className="mb-4 font-semibold text-ink/70" aria-live="polite">
          {antal === 0 ? "Ingen tjänst passar alla dina val – se vad som skiljer nedan." : `${antal} av ${AKTIVA.length} tjänster passar ditt hus`}
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {resultat.map(({ t, krav, passar }) => (
            <Link
              key={t.slug}
              href={`/tjanster/${t.slug}`}
              className={`card p-5 group transition-all hover:-translate-y-0.5 ${passar ? "" : "opacity-55 hover:opacity-90"}`}
            >
              <div className="flex items-center gap-3">
                <TjanstMark t={t} />
                <div className="min-w-0">
                  <p className="font-extrabold leading-tight">{t.namn}</p>
                  <p className="text-sm text-ink/60 truncate">{t.produkt}</p>
                </div>
                {passar && <span className="ml-auto rounded-full bg-volt px-2.5 py-1 text-xs font-bold">Passar</span>}
              </div>
              <ul className="mt-4 space-y-1.5 text-sm">
                {krav.length === 0 && <li className="text-ink/60">{t.kort}</li>}
                {krav.map((k) => (
                  <li key={k.text} className="flex items-start gap-2">
                    {k.ok ? <IconCheck className="w-4 h-4 mt-0.5 text-grid shrink-0" /> : <IconX className="w-4 h-4 mt-0.5 text-[#c2410c] shrink-0" />}
                    <span className={k.ok ? "text-ink/80" : "text-ink/70"}>{k.text}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink/60">
                <span className="font-semibold text-ink">Din andel:</span> {t.andelTal !== null ? `${Math.round(t.andelTal * 100)} %` : t.andel.split(" – ")[0]}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-grid group-hover:gap-2 transition-all">
                Läs mer <IconArrow />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex items-center justify-between gap-3 cursor-pointer select-none">
      <span className="font-semibold">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? "bg-grid" : "bg-ink/20"}`}
      >
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-6" : "left-1"}`} />
      </button>
    </label>
  );
}
