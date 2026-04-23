import type { Metadata } from "next";
import Link from "next/link";
import { AffiliateOffers } from "@/components/affiliate-offers";
import { CapacityCalculator } from "@/components/capacity-calculator";
import type { AffiliateOffer, FaqItem } from "@/lib/content";

const calculatorOffers: AffiliateOffer[] = [
  {
    merchant: "coolblue",
    label: "Capaciteit 12-20L bij Coolblue",
    targetUrl:
      "https://www.coolblue.be/nl/zoeken?query=luchtontvochtiger+20+liter",
    offerHint: "Sterk aanbod voor standaard woonkamers en wasruimtes.",
  },
  {
    merchant: "bol",
    label: "Capaciteit 20L+ bij bol.com",
    targetUrl:
      "https://www.bol.com/be/nl/s/?searchtext=luchtontvochtiger+20+liter",
    offerHint: "Veel modellen met gebruikersreviews en prijsvergelijking.",
  },
  {
    merchant: "mediamarkt",
    label: "Vergelijk bij MediaMarkt",
    targetUrl:
      "https://www.mediamarkt.be/nl/search.html?query=luchtontvochtiger",
    offerHint: "Interessant voor promo-acties en snelle beschikbaarheid.",
  },
];

const faqItems: FaqItem[] = [
  {
    question: "Welke luchtvochtigheid is gezond in huis?",
    answer:
      "Voor de meeste Belgische woningen ligt een comfortabele en gezonde band tussen 45% en 55% relatieve luchtvochtigheid.",
  },
  {
    question: "Welke capaciteit heb ik nodig voor een kelder?",
    answer:
      "Kelders hebben vaak een hogere vochtbelasting. Voor middelgrote kelders kom je meestal uit op 20 tot 30 liter per dag.",
  },
  {
    question: "Kan ik een te grote luchtontvochtiger kopen?",
    answer:
      "Een lichte overcapaciteit is vaak positief omdat het toestel sneller stabiliseert en minder lang op vol vermogen draait.",
  },
];

const schemaMarkup = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Luchtontvochtiger Capaciteit Calculator",
      applicationCategory: "CalculatorApplication",
      operatingSystem: "Web",
      inLanguage: "nl-BE",
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      description:
        "Bereken gratis welke luchtontvochtiger capaciteit je nodig hebt op basis van m², plafondhoogte en vochtbelasting.",
      url: "https://luchtontvochtigergids.be/capaciteit-calculator",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: "Luchtontvochtiger capaciteit calculator",
  description:
    "Bereken gratis welke luchtontvochtiger-capaciteit je nodig hebt. Vul m², plafondhoogte en vochtpercentages in en krijg direct een richtwaarde in liter per dag.",
  alternates: { canonical: "/capaciteit-calculator" },
};

export default function CapacityCalculatorPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <header className="mb-8 max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
          Gratis tool
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
          Luchtontvochtiger capaciteit calculator
        </h1>
        <p className="mt-3 text-slate-600">
          Een van de meest gezochte vragen bij vochtproblemen is: hoeveel liter
          per dag moet mijn luchtontvochtiger aankunnen? Deze tool geeft je in
          seconden een realistische richtwaarde op basis van jouw situatie.
        </p>
      </header>

      <CapacityCalculator />

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">1. Meet je ruimte</h2>
          <p className="mt-2 text-sm text-slate-600">
            Start met oppervlakte en plafondhoogte om het volume in m³ correct
            in te schatten.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">2. Kies je vochtdoel</h2>
          <p className="mt-2 text-sm text-slate-600">
            Geef huidige en gewenste luchtvochtigheid in. De calculator vertaalt
            dit naar een vochtverschil.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">3. Vergelijk modellen</h2>
          <p className="mt-2 text-sm text-slate-600">
            Gebruik de uitkomst als filter en vergelijk daarna modellen per
            capaciteit en geluidsniveau.
          </p>
        </div>
      </section>

      <div className="mt-8">
        <AffiliateOffers
          offers={calculatorOffers}
          contextSlug="capaciteit-calculator"
        />
      </div>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-semibold text-slate-900">Veelgestelde vragen</h2>
        <div className="mt-4 space-y-4">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="rounded-md border border-slate-200 p-3"
            >
              <summary className="cursor-pointer font-medium text-slate-800">
                {item.question}
              </summary>
              <p className="mt-2 text-sm text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <Link
            href="/reviews"
            className="rounded-md bg-sky-700 px-4 py-2 font-medium text-white"
          >
            Bekijk productreviews
          </Link>
          <Link
            href="/koopgids"
            className="rounded-md border border-slate-300 bg-white px-4 py-2 font-medium text-slate-800"
          >
            Lees alle koopgidsen
          </Link>
        </div>
      </section>
    </div>
  );
}
