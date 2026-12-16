import Link from "next/link";

export default function NotFound() {
  return (
    <main className="max-w-xl mx-auto px-4 py-24 text-center">
      <p className="font-mono text-grid text-sm">49,8 Hz</p>
      <h1 className="text-4xl font-extrabold mt-2">Sidan hittades inte</h1>
      <p className="mt-3 text-ink/70">Frekvensen sjönk lite. Gå tillbaka till jämförelsen så är balansen återställd.</p>
      <Link href="/" className="btn-ink mt-8">Till startsidan</Link>
    </main>
  );
}
