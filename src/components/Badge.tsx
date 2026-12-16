import type { Tjanst } from "@/lib/tjanster";

// Ett runt märke med tjänstens initial i dess färg – vi använder inga logotyper.
export function TjanstMark({ t, size = "w-11 h-11 text-lg" }: { t: Tjanst; size?: string }) {
  return (
    <span
      className={`${size} shrink-0 grid place-items-center rounded-2xl font-extrabold text-white`}
      style={{ background: t.farg }}
      aria-hidden="true"
    >
      {t.namn.charAt(0).toUpperCase()}
    </span>
  );
}

export function Chip({ children, tone = "mint" }: { children: React.ReactNode; tone?: "mint" | "butter" | "clay" | "sky" | "ink" }) {
  const cls = {
    mint: "bg-mint text-grid-dark",
    butter: "bg-butter text-[#7a5600]",
    clay: "bg-clay text-[#9a3412]",
    sky: "bg-sky text-[#1e4b6e]",
    ink: "bg-ink text-volt",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>{children}</span>;
}

export function StatusChip({ t }: { t: Tjanst }) {
  if (t.status === "avslutad") return <Chip tone="clay">Avslutad</Chip>;
  if (t.status === "via-partner") return <Chip tone="sky">Via partner</Chip>;
  return null;
}
