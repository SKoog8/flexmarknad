// Små ikoner i Heroicons-stil (outline), ritade direkt i SVG.
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const IconCheck = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={p.className ?? "w-5 h-5"} {...base}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const IconX = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={p.className ?? "w-5 h-5"} {...base}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const IconBolt = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={p.className ?? "w-6 h-6"} {...base}><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>
);
export const IconBattery = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={p.className ?? "w-6 h-6"} {...base}><rect x="3" y="7" width="16" height="10" rx="2" /><path d="M21 10.5v3M7 10v4M10.5 10v4" /></svg>
);
export const IconPool = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={p.className ?? "w-6 h-6"} {...base}><circle cx="6" cy="7" r="2.2" /><circle cx="18" cy="7" r="2.2" /><circle cx="6" cy="17" r="2.2" /><circle cx="18" cy="17" r="2.2" /><circle cx="12" cy="12" r="3" /><path d="m7.7 8.6 2.2 2M16.3 8.6l-2.2 2M7.7 15.4l2.2-2M16.3 15.4l-2.2-2" /></svg>
);
export const IconWave = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={p.className ?? "w-6 h-6"} {...base}><path d="M2 12c2 0 2-5 4-5s2 10 4 10 2-10 4-10 2 10 4 10 2-5 4-5" /></svg>
);
export const IconCoins = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={p.className ?? "w-6 h-6"} {...base}><ellipse cx="9" cy="7" rx="6" ry="3" /><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7" /><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.6-2.4-2.9-5.5-3" /></svg>
);
export const IconArrow = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={p.className ?? "w-4 h-4"} {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const IconWarn = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={p.className ?? "w-6 h-6"} {...base}><path d="M12 3 2 20h20z" /><path d="M12 10v4M12 17v.5" /></svg>
);
