import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacybeleid",
  description: "Privacybeleid van Luchtontvochtiger Gids Belgie.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Privacybeleid
      </h1>
      <div className="mt-4 space-y-4 text-slate-700">
        <p>
          We verwerken minimale persoonsgegevens voor contactaanvragen en
          anonieme statistieken. We verkopen geen persoonsgegevens.
        </p>
        <p>
          Je kan altijd een verzoek sturen via de contactpagina om inzage,
          correctie of verwijdering van jouw gegevens te vragen.
        </p>
      </div>
    </div>
  );
}

