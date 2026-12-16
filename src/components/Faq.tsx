import JsonLd from "./JsonLd";

export interface FaqItem {
  q: string;
  a: string;
}

export default function Faq({ title, items }: { title: string; items: FaqItem[] }) {
  return (
    <section className="not-prose">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mb-6">{title}</h2>
      <div className="card divide-y divide-ink/10 px-6">
        {items.map((item) => (
          <details key={item.q} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {item.q}
              <span className="grid place-items-center w-7 h-7 shrink-0 rounded-full bg-mint text-grid text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-2 text-ink/75 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
    </section>
  );
}
