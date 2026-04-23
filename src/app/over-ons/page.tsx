import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Over ons",
  description: "Over Luchtontvochtiger Gids Belgie en onze redactionele aanpak.",
  alternates: { canonical: "/over-ons" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Over ons
      </h1>
      <div className="mt-4 space-y-4 text-slate-700">
        <p>
          Luchtontvochtiger Gids Belgie is een nicheproject van Hazier met focus
          op praktische vergelijkingen en koopadvies voor Belgische huishoudens.
        </p>
        <p>
          Onze methode: keywordgedreven contentclusters, duidelijke
          affiliate-disclosure en regelmatige updates van koopgidsen en reviews.
        </p>
      </div>
    </div>
  );
}

