import { ImageResponse } from "next/og";

export const alt = "Flexmarknad – jämför tjänster som låter ditt hembatteri tjäna pengar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0d2a2c", padding: 72, color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 40, fontWeight: 800 }}>
          <svg width="64" height="64" viewBox="0 0 36 36"><rect width="36" height="36" rx="10" fill="#173b3e" /><path d="M5 19c3 0 3-7 6.5-7S15 26 18.5 26 22 10 25.5 10 28 19 31 19" fill="none" stroke="#c8f03c" strokeWidth="3" strokeLinecap="round" /></svg>
          flexmarknad<span style={{ color: "#c8f03c" }}>.se</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Låt ditt hembatteri tjäna pengar</div>
          <div style={{ fontSize: 34, color: "rgba(255,255,255,0.7)", marginTop: 20 }}>Jämför avgifter, din andel och krav hos alla tjänster i Sverige</div>
        </div>
        <svg width="1056" height="80" viewBox="0 0 1056 80"><path d="M0 40c44 0 44-30 88-30s44 60 88 60 44-60 88-60 44 60 88 60 44-60 88-60 44 60 88 60 44-60 88-60 44 60 88 60 44-60 88-60 44 60 88 60 44-30 88-30" fill="none" stroke="#c8f03c" strokeWidth="6" /></svg>
      </div>
    ),
    size
  );
}
