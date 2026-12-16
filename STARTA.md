# Flexmarknad — Komma igång

Jämför tjänster som låter svenska hembatterier sälja stödtjänster och flexibilitet till elnätet
(CheckWatt, Tibber, Flower, Greenely, Svea Solar, Varberg Energi m.fl.). Next.js + Tailwind på Vercel,
samma upplägg som Smartstyra och Cashbacka.

## Starta

```
npm install
npm run dev
```

Öppna http://localhost:3290.

## Uppdatera jämförelsen

All data ligger i `src/lib/tjanster.ts`:

- En tjänst = ett block i `TJANSTER`. Varje uppgift ska ha en källa i `kallor`.
- Skriv "Publiceras inte" hellre än att gissa. `andelTal` och `avgiftPerAr` används i kalkylatorn och ska bara
  fyllas i när tjänsten själv publicerar dem.
- Uppdatera `CHECKED_AT` och tjänstens `checkedAt` när villkoren är genomgångna.
- Prisnivåerna i kalkylatorn ligger i `NIVAER` (kr per kW och år, FCR-N, Svenska kraftnäts Mimer).
- Ny tjänst får automatiskt en egen sida under `/tjanster/<slug>`, en rad i tabellen, sitemap och sidfot.

## Publicera på Vercel med flexmarknad.se

1. Skapa ett GitHub-repo och ett Vercel-projekt som importerar det.
2. Sätt `NEXT_PUBLIC_SITE_URL=https://flexmarknad.se` under Settings → Environment Variables.
3. Lägg till `flexmarknad.se` och `www.flexmarknad.se` under Settings → Domains och lägg in DNS-posterna hos registraren.
4. Slå på Analytics om du vill ha besöksstatistik.
