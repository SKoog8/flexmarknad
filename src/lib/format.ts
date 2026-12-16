export const kr = (n: number) => `${Math.round(n).toLocaleString("sv-SE")} kr`;

export const datum = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString("sv-SE", { day: "numeric", month: "long", year: "numeric" });
