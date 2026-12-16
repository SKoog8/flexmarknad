// Sätt NEXT_PUBLIC_SITE_URL till https://flexmarknad.se i Vercel innan sajten publiceras –
// den används i canonical-länkar, sitemap och strukturerad data.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3290").replace(/\/$/, "");
export const SITE_NAME = "Flexmarknad";
export const SITE_DOMAIN = "flexmarknad.se";
