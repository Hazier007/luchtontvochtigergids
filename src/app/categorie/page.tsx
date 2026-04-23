import type { Metadata } from "next";
import { ContentGrid } from "@/components/content-grid";
import { categories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Categorieen per ruimte",
  description:
    "Vind de beste luchtontvochtiger per ruimte: slaapkamer, badkamer, kelder, wasruimte en meer.",
  alternates: { canonical: "/categorie" },
};

export default function CategoryIndexPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Luchtontvochtiger per ruimte
      </h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Kies een ruimte en bekijk welke criteria het belangrijkst zijn voor
        capaciteit, geluid en energieverbruik.
      </p>
      <div className="mt-6">
        <ContentGrid items={categories} basePath="/categorie" />
      </div>
    </div>
  );
}

