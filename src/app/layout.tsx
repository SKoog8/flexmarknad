import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// The same Latin font files as the previous production deployment, bundled locally to
// avoid a build-time Google Fonts request. Both fonts are licensed under SIL OFL 1.1.
const sans = localFont({ src: "./fonts/Manrope.woff2", weight: "400 800", style: "normal", variable: "--font-sans", display: "swap" });
const mono = localFont({ src: "./fonts/JetBrainsMono.woff2", weight: "400 600", style: "normal", variable: "--font-mono", display: "swap", adjustFontFallback: false });

const title = "Flexmarknad – jämför tjänster som låter ditt hembatteri tjäna pengar";
const description =
  "Jämför CheckWatt, Tibber Grid Rewards, Flower Hub, Greenely, Svea Solar, Varberg Energi och fler. Avgifter, din andel av intäkterna, krav på elavtal och vilka batterier som fungerar.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${SITE_NAME}` },
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "sv_SE", title, description },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-paper">
        <Header />
        {children}
        <Footer />
        {/* Besöksstatistik utan kakor. Slås på under Analytics i Vercel; utan det skickas ingenting. */}
        <Analytics />
      </body>
    </html>
  );
}
