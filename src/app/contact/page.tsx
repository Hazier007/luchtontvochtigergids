import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contacteer de redactie van Luchtontvochtiger Gids Belgie.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Contact
      </h1>
      <div className="mt-4 space-y-4 text-slate-700">
        <p>
          Vragen over reviews, partnerships of correcties? Mail ons op
          deblock.bart@gmail.com.
        </p>
        <p>
          Vermeld bij productvragen altijd het model en je gebruikssituatie,
          zodat we gericht kunnen antwoorden.
        </p>
      </div>
    </div>
  );
}

