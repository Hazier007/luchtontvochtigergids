import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Disclaimer en affiliate disclosure van Luchtontvochtiger Gids Belgie.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Disclaimer
      </h1>
      <div className="mt-4 space-y-4 text-slate-700">
        <p>
          De informatie op deze website is informatief en vervangt geen
          professioneel bouwkundig of technisch advies.
        </p>
        <p>
          Sommige links zijn affiliate links. Bij aankoop via deze links kan
          Hazier een commissie ontvangen zonder extra kost voor de bezoeker.
        </p>
      </div>
    </div>
  );
}

