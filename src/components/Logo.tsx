// Märket är en frekvenskurva (50 Hz) som ett batteri håller i balans.
export function LogoMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 36" aria-hidden="true">
      <rect width="36" height="36" rx="10" fill="#0d2a2c" />
      <path d="M5 19c3 0 3-7 6.5-7S15 26 18.5 26 22 10 25.5 10 28 19 31 19" fill="none" stroke="#c8f03c" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className={`text-[1.35rem] font-extrabold tracking-[-0.04em] ${dark ? "text-white" : "text-ink"}`}>
        flexmarknad<span className={dark ? "text-volt" : "text-grid"}>.se</span>
      </span>
    </span>
  );
}
