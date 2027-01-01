import Link from "next/link";
import Logo from "./Logo";
import { KvittraLogo } from "./KvittraLogo";
import { AKTIVA, CHECKED_AT } from "@/lib/tjanster";
import { datum } from "@/lib/format";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70 mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-sm leading-relaxed">
              Oberoende jämförelse av tjänsterna som låter ditt hembatteri tjäna pengar på elnätets flexmarknader.
            </p>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">Tjänster</p>
            <ul className="space-y-2">
              {AKTIVA.map((t) => (
                <li key={t.slug}>
                  <Link href={`/tjanster/${t.slug}`} className="hover:text-white transition-colors">
                    {t.namn} {t.produkt !== "Via partner" && <span className="text-white/45">– {t.produkt}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">Flexmarknad</p>
            <ul className="space-y-2">
              <li><Link href="/sa-fungerar-det" className="hover:text-white">Så fungerar flexmarknaden</Link></li>
              <li><Link href="/#kalkylator" className="hover:text-white">Räkna på ditt batteri</Link></li>
              <li><Link href="/guider/fcr-d-och-fcr-n" className="hover:text-white">FCR-D och FCR-N</Link></li>
              <li><Link href="/guider/jamfor-aggregator" className="hover:text-white">Jämför aggregatoravtal</Link></li>
              <li><Link href="/om" className="hover:text-white">Om jämförelsen</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4 rounded-xl bg-white/[0.04] px-4 py-4 sm:px-5">
          <a
            href="https://www.kvittramedia.se"
            aria-label="En sajt från Kvittra Media"
            className="group flex flex-wrap items-center gap-4 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-white/70">En sajt från</span>
            <span className="transition-opacity group-hover:opacity-80">
              <KvittraLogo className="h-7 w-auto" />
            </span>
          </a>
        </div>
        <div className="border-t border-white/10 mt-8 pt-6 text-sm text-white/50 leading-relaxed">
          © {new Intl.DateTimeFormat("sv-SE", { year: "numeric", timeZone: "Europe/Stockholm" }).format(new Date())} Flexmarknad. Grundjämförelsen kontrollerades {datum(CHECKED_AT)}; se mer aktuella käll- och kontrolldatum på respektive tjänstesida. Ersättningar för
          stödtjänster varierar kraftigt – inget här är ett löfte om vad ditt batteri kommer att tjäna. Vi har inga
          betalda samarbeten med tjänsterna som jämförs.
        </div>
      </div>
    </footer>
  );
}
