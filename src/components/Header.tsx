import Link from "next/link";
import Logo from "./Logo";

const NAV = [
  ["/#jamfor", "Jämför"],
  ["/#hitta", "Hitta din tjänst"],
  ["/#kalkylator", "Räkna"],
  ["/sa-fungerar-det", "Så fungerar det"],
  ["/om", "Om"],
];

export default function Header() {
  return (
    <header className="bg-paper/90 backdrop-blur sticky top-0 z-30 border-b border-ink/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 gap-3 flex flex-col md:flex-row md:items-center md:justify-between md:h-[4.5rem] md:py-0">
        <Link href="/" aria-label="Flexmarknad – till startsidan" className="self-start md:self-auto">
          <Logo />
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.95rem]">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} className="font-semibold text-ink/75 hover:text-grid transition-colors">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
