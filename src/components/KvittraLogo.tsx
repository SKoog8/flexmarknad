// Kvittra Medias logga (sparven och ordbilden), samma som på kvittramedia.se. Gjord för mörk bakgrund.
export function KvittraLogo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <span className="flex items-center gap-2.5 font-sans">
      <svg viewBox="0 0 150 112" className={className} aria-hidden="true">
        <path d="M36 72 L6 90 Q2 97 9 98 L42 84 Z" fill="#F5F3EE" />
        <ellipse cx="58" cy="70" rx="34" ry="25" transform="rotate(-14 58 70)" fill="#F5F3EE" />
        <circle cx="86" cy="44" r="19" fill="#F5F3EE" />
        <path d="M68.2 37.5 A19 19 0 0 1 103.9 37.5 Q86 29 68.2 37.5 Z" fill="#E08A5A" />
        <path d="M103 40 L118 46.5 L103 52 Z" fill="#E08A5A" />
        <ellipse cx="89" cy="51" rx="8" ry="5.5" fill="#231F1A" />
        <circle cx="92" cy="42" r="2.8" fill="#231F1A" />
        <path d="M34 66 Q58 49 84 61 Q73 87 40 85 Q28 78 34 66 Z" fill="#E08A5A" />
        <path d="M44 73 Q58 66 74 69" stroke="#231F1A" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M54 92 L50 104 M64 93 L67 104" stroke="#F5F3EE" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M124 41 Q127.5 47 124 53" stroke="#E08A5A" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M132 36 Q137.5 47 132 58" stroke="#E08A5A" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M140 31 Q147.5 47 140 63" stroke="#E08A5A" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[1.35rem] font-extrabold tracking-[-0.04em] text-[#F5F3EE]">Kvittra</span>
        <span className="mt-0.5 pl-px text-[0.6rem] font-bold tracking-[0.42em] text-[#E08A5A]">MEDIA</span>
      </span>
    </span>
  );
}
