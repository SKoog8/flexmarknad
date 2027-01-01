import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { CHECKED_AT, TJANSTER } from "@/lib/tjanster";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: "2027-01-01", changeFrequency: "weekly", priority: 1 },
    ...TJANSTER.map((t) => ({
      url: `${SITE_URL}/tjanster/${t.slug}`,
      lastModified: t.updatedAt && t.updatedAt > t.checkedAt ? t.updatedAt : t.checkedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/sa-fungerar-det`, lastModified: "2027-01-01", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/guider/fcr-d-och-fcr-n`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/guider/jamfor-aggregator`, lastModified: "2027-01-01", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/om`, lastModified: CHECKED_AT, changeFrequency: "yearly", priority: 0.3 },
  ];
}
