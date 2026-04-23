import type { ContentEntry } from "@/lib/content";
import { AffiliateOffers } from "@/components/affiliate-offers";

type ContentPageProps = {
  entry: ContentEntry;
};

export function ContentPage({ entry }: ContentPageProps) {
  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-8">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
          {entry.keyword}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
          {entry.title}
        </h1>
        <p className="mt-3 text-base text-slate-600">{entry.description}</p>
      </header>

      <section className="mb-8 space-y-4 text-slate-700">
        {entry.intro.map((paragraph) => (
          <p key={`${entry.slug}-${paragraph}`}>{paragraph}</p>
        ))}
      </section>

      <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-semibold text-slate-900">Snelle checklist</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          {entry.checklist.map((point) => (
            <li key={`${entry.slug}-${point}`}>{point}</li>
          ))}
        </ul>
      </section>

      <AffiliateOffers offers={entry.offers} contextSlug={entry.slug} />

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-semibold text-slate-900">Veelgestelde vragen</h2>
        <div className="mt-4 space-y-4">
          {entry.faq.map((faqItem) => (
            <details
              key={`${entry.slug}-${faqItem.question}`}
              className="rounded-md border border-slate-200 p-3"
            >
              <summary className="cursor-pointer font-medium text-slate-800">
                {faqItem.question}
              </summary>
              <p className="mt-2 text-sm text-slate-600">{faqItem.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}

