import type { Metadata } from "next";
import { SITE_NAME } from "./site";

/** Titel, beskrivning och canonical-adress för en sida, även när sidan delas (Open Graph). */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "sv_SE",
      title,
      description,
      url: path,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Flexmarknad – jämför tjänster för ditt hembatteri" }],
    },
  };
}
