import type { ReviewEntry } from "@/lib/content";
import { AffiliateOffers } from "@/components/affiliate-offers";

type ReviewPageProps = {
  entry: ReviewEntry;
};

export function ReviewPage({ entry }: ReviewPageProps) {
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

      <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-semibold text-slate-900">Belangrijkste specs</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {entry.specs.map((spec) => (
            <div
              key={`${entry.slug}-${spec.label}`}
              className="rounded-md border border-slate-200 p-3"
            >
              <dt className="text-xs uppercase tracking-wide text-slate-500">
                {spec.label}
              </dt>
              <dd className="mt-1 font-medium text-slate-800">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mb-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
          <h3 className="font-semibold text-emerald-900">Pluspunten</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-emerald-900">
            {entry.pros.map((point) => (
              <li key={`${entry.slug}-${point}`}>{point}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="font-semibold text-amber-900">Aandachtspunten</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-amber-900">
            {entry.cons.map((point) => (
              <li key={`${entry.slug}-${point}`}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 text-slate-700">
        {entry.intro.map((paragraph) => (
          <p key={`${entry.slug}-${paragraph}`} className="mb-3 last:mb-0">
            {paragraph}
          </p>
        ))}
      </section>

      <AffiliateOffers offers={entry.offers} contextSlug={entry.slug} />

      <section className="mt-8 rounded-xl border border-sky-200 bg-sky-50 p-5">
        <h2 className="text-xl font-semibold text-sky-900">Ons verdict</h2>
        <p className="mt-2 text-sky-900">{entry.verdict}</p>
      </section>
    </article>
  );
}

