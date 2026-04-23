import Link from "next/link";
import { categories, comparisons, guides, reviews } from "@/lib/content";

function quickCards(
  items: Array<{ slug: string; title: string; description: string }>,
  basePath: string,
) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <Link
          key={`${basePath}-${item.slug}`}
          href={`${basePath}/${item.slug}`}
          className="rounded-xl border border-slate-200 bg-white p-5 hover:border-sky-300"
        >
          <h2 className="text-base font-semibold text-slate-900">{item.title}</h2>
          <p className="mt-2 text-sm text-slate-600">{item.description}</p>
        </Link>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <section className="rounded-2xl border border-sky-200 bg-sky-50 p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
          België
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
          Luchtontvochtiger Gids België
        </h1>
        <p className="mt-3 max-w-3xl text-slate-700">
          Onafhankelijke koopgidsen, vergelijkingen en reviews voor wie vocht,
          condens of schimmel wil aanpakken. Alle pagina&apos;s bevatten praktische
          selectiecriteria en affiliate links naar relevante shops.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm">
          <Link
            href="/capaciteit-calculator"
            className="rounded-md bg-white px-4 py-2 font-medium text-sky-800"
          >
            Bereken je capaciteit
          </Link>
          <Link
            href="/koopgids"
            className="rounded-md bg-sky-700 px-4 py-2 font-medium text-white"
          >
            Start met de koopgids
          </Link>
          <Link
            href="/reviews"
            className="rounded-md border border-slate-300 bg-white px-4 py-2 font-medium text-slate-800"
          >
            Bekijk productreviews
          </Link>
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
          Gratis online tool
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          Luchtontvochtiger capaciteit calculator
        </h2>
        <p className="mt-3 max-w-3xl text-slate-700">
          Bereken in enkele seconden hoeveel liter per dag jouw ontvochtiger moet
          aankunnen op basis van ruimtegrootte, luchtvochtigheid en
          vochtbelasting.
        </p>
        <Link
          href="/capaciteit-calculator"
          className="mt-4 inline-flex rounded-md bg-emerald-700 px-4 py-2 text-sm font-medium text-white"
        >
          Open de calculator
        </Link>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Top koopgidsen</h2>
          <Link href="/koopgids" className="text-sm font-medium text-sky-700">
            Alles bekijken
          </Link>
        </div>
        {quickCards(guides.slice(0, 3), "/koopgids")}
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Nieuwste reviews</h2>
          <Link href="/reviews" className="text-sm font-medium text-sky-700">
            Alle reviews
          </Link>
        </div>
        {quickCards(reviews.slice(0, 3), "/reviews")}
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Vergelijkingen</h2>
          <Link href="/vergelijk" className="text-sm font-medium text-sky-700">
            Alle vergelijkingen
          </Link>
        </div>
        {quickCards(comparisons, "/vergelijk")}
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Per ruimte</h2>
          <Link href="/categorie" className="text-sm font-medium text-sky-700">
            Alle categorieen
          </Link>
        </div>
        {quickCards(categories, "/categorie")}
      </section>
    </div>
  );
}
