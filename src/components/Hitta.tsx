"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AKTIVA, ALLA_MARKEN, ELOMRADEN, type Elomrade, type Tjanst } from "@/lib/tjanster";
import { TjanstMark } from "./Badge";
import { IconArrow, IconCheck, IconX } from "./Icons";

type Svar = "" | "ja" | "nej";
type Krav = { status: "ok" | "oklart" | "nej"; text: string };

function prova(t: Tjanst, omrade: Elomrade | "", marke: string, behallaElavtal: boolean, solceller: Svar, produktion: Svar, checkwattAvtal: Svar): Krav[] {
  const krav: Krav[] = [];
  if (!omrade) krav.push({ status: "oklart", text: "Välj elområde för att kontrollera tillgänglighet" });
  else if (!t.elomraden.includes(omrade)) krav.push({ status: "nej", text: `Inte i ${omrade} enligt vår jämförelse` });
  else krav.push({ status: "ok", text: `${omrade} finns i listan – bekräfta ledig kapacitet` });
  if (!marke) krav.push({ status: "oklart", text: "Välj märke; exakt modell måste alltid verifieras" });
  else if (!t.marken.includes(marke)) krav.push({ status: "nej", text: `${marke} saknas i vår lista – fråga leverantören om aktuellt stöd` });
  else krav.push({ status: "ok", text: `${marke} finns i listan – kontrollera modell och mjukvara` });

  if (t.slug === "tibber" && marke && t.marken.includes(marke)) {
    krav.push({ status: "oklart", text: "Tibber: att kunna ansluta batteriet är inte samma sak som Grid Rewards; bekräfta exakt modell, utrustning och aktivering i appen" });
  }

  if (t.slug === "greenely" && marke === "Polarium") {
    krav.push({ status: "oklart", text: "Polarium: kontrollera nyanslutning av exakt modell, molntjänstens fortsatta drift och vem som ansvarar för service och garanti" });
  }

  if (t.slug === "checkwatt") {
    if (behallaElavtal && checkwattAvtal === "nej") krav.push({ status: "nej", text: "Nuvarande elhandelsavtal är inte kompatibelt; byte krävs" });
    else if (behallaElavtal && checkwattAvtal === "ja") krav.push({ status: "ok", text: "Du har kontrollerat elhandelsbolaget och elområdet" });
    else krav.push({ status: "oklart", text: "Kontrollera elhandelsbolaget för ditt elområde i CheckWatts lista" });
  } else if (behallaElavtal) {
    krav.push({ status: "oklart", text: t.elavtalKrav ? `Kontrollera att ditt avtal uppfyller kravet: ${t.elavtalKrav}` : "Kontrollera om ditt nuvarande elavtal fungerar" });
  }

  if (t.slug === "flower") {
    if (produktion === "nej") krav.push({ status: "nej", text: "Flower kräver en godkänd produktionsanläggning och aktivt produktionsavtal" });
    else if (produktion === "ja") krav.push({ status: "ok", text: "Du har angett godkänd produktionsanläggning och aktivt produktionsavtal" });
    else krav.push({ status: "oklart", text: "Kontrollera godkänd produktionsanläggning och aktivt produktionsavtal" });
    if (solceller === "nej") krav.push({ status: "oklart", text: "Utan solceller: batteriet kan fungera om produktionskraven uppfylls" });
    else if (solceller === "") krav.push({ status: "oklart", text: "Solceller ej angivet; produktionskravet måste kontrolleras" });
    else krav.push({ status: "ok", text: "Solceller angivet – ersätter inte kontroll av produktionsavtal" });
  } else if (t.kraverSolceller) {
    krav.push(solceller === "" ? { status: "oklart", text: "Solceller ej angivet" } : { status: solceller === "ja" ? "ok" : "nej", text: solceller === "ja" ? "Solceller angivet" : "Kräver solceller" });
  }
  return krav;
}

export default function Hitta() {
  const [omrade, setOmrade] = useState<Elomrade | "">("");
  const [marke, setMarke] = useState("");
  const [behalla, setBehalla] = useState(false);
  const [solceller, setSolceller] = useState<Svar>("");
  const [produktion, setProduktion] = useState<Svar>("");
  const [checkwattAvtal, setCheckwattAvtal] = useState<Svar>("");

  const resultat = useMemo(
    () => AKTIVA.map((t) => {
        const krav = prova(t, omrade, marke, behalla, solceller, produktion, checkwattAvtal);
        const status = krav.some((k) => k.status === "nej") ? "nej" : krav.some((k) => k.status === "oklart") ? "oklart" : "mojlig";
        return { t, krav, status };
      }).sort((a, b) => ["mojlig", "oklart", "nej"].indexOf(a.status) - ["mojlig", "oklart", "nej"].indexOf(b.status)),
    [omrade, marke, behalla, solceller, produktion, checkwattAvtal]
  );
  const mojliga = resultat.filter((r) => r.status === "mojlig").length;
  const kontroll = resultat.filter((r) => r.status === "oklart").length;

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
          <label className="block text-sm font-semibold text-ink/70" htmlFor="solceller">Har du solceller?</label>
          <select id="solceller" className={select} value={solceller} onChange={(e) => setSolceller(e.target.value as Svar)}>
            <option value="">Vet inte / inte valt</option><option value="ja">Ja</option><option value="nej">Nej</option>
          </select>
          <label className="block text-sm font-semibold text-ink/70" htmlFor="produktion">Godkänd produktionsanläggning och aktivt produktionsavtal?</label>
          <select id="produktion" className={select} value={produktion} onChange={(e) => setProduktion(e.target.value as Svar)}>
            <option value="">Vet inte / inte valt</option><option value="ja">Ja</option><option value="nej">Nej</option>
          </select>
          <p className="text-xs text-ink/60">Flower kräver detta även för batteri utan solceller. <a className="underline" href="https://www.flower.se/hub/installation-guide/">Flowers krav</a>.</p>
          <Toggle checked={behalla} onChange={setBehalla} label="Jag vill behålla mitt elavtal" />
          {behalla && <>
            <label className="block text-sm font-semibold text-ink/70" htmlFor="checkwatt-avtal">Är ditt elhandelsbolag kompatibelt med CheckWatt i ditt elområde?</label>
            <select id="checkwatt-avtal" className={select} value={checkwattAvtal} onChange={(e) => setCheckwattAvtal(e.target.value as Svar)}>
              <option value="">Inte kontrollerat</option><option value="ja">Ja, enligt listan</option><option value="nej">Nej, enligt listan</option>
            </select>
            <a className="block text-sm text-grid underline" href="https://checkwatt.se/pdf/KP_elhandelsbolag_kompatibilitet.pdf">CheckWatts lista över kompatibla elhandelsbolag</a>
          </>}
        </div>
        <p className="mt-5 text-sm text-ink/60 leading-relaxed">
          Detta är en preliminär jämförelse, inte ett kompatibilitetsbesked. Exakt modell, mjukvara, anslutning och aktuella avtal måste alltid godkännas av leverantören.
        </p>
      </div>

      <div>
        <p className="mb-4 font-semibold text-ink/70" aria-live="polite">
          {mojliga} möjliga kandidater · {kontroll} behöver kontrolleras · {AKTIVA.length - mojliga - kontroll} utan match i vår jämförelse. Ingen installation är bekräftad.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {resultat.map(({ t, krav, status }) => (
            <Link
              key={t.slug}
              href={`/tjanster/${t.slug}`}
              className={`card p-5 group transition-all hover:-translate-y-0.5 ${status === "nej" ? "opacity-70 hover:opacity-100" : ""}`}
            >
              <div className="flex items-center gap-3">
                <TjanstMark t={t} />
                <div className="min-w-0">
                  <p className="font-extrabold leading-tight">{t.namn}</p>
                  <p className="text-sm text-ink/60 truncate">{t.produkt}</p>
                </div>
                <span className={`ml-auto rounded-full px-2.5 py-1 text-xs font-bold shrink-0 ${status === "nej" ? "bg-clay" : status === "oklart" ? "bg-butter" : "bg-mint"}`}>{status === "nej" ? "Ingen match" : status === "oklart" ? "Kontroll krävs" : "Möjlig kandidat"}</span>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm">
                {krav.length === 0 && <li className="text-ink/60">{t.kort}</li>}
                {krav.map((k) => (
                  <li key={k.text} className="flex items-start gap-2">
                    {k.status === "ok" ? <IconCheck className="w-4 h-4 mt-0.5 text-grid shrink-0" /> : k.status === "nej" ? <IconX className="w-4 h-4 mt-0.5 text-[#c2410c] shrink-0" /> : <span aria-hidden="true" className="font-bold w-4 shrink-0 text-center">?</span>}
                    <span className={k.status === "ok" ? "text-ink/80" : "text-ink/70"}>{k.text}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink/60">
                <span className="font-semibold text-ink">Din andel:</span> {t.andel}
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
