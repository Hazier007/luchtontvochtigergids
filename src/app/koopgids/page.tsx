import type { Metadata } from "next";
import { ContentGrid } from "@/components/content-grid";
import { guides } from "@/lib/content";

export const metadata: Metadata = {
  title: "Koopgids luchtontvochtigers",
  description:
    "Complete koopgidsen voor luchtontvochtigers: capaciteit, geluid, energieverbruik en onderhoud.",
  alternates: { canonical: "/koopgids" },
};

export default function GuideIndexPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Koopgidsen
      </h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Praktische gidsen om de juiste luchtontvochtiger te kiezen voor jouw
        woning en vochtprobleem.
      </p>
      <div className="mt-6">
        <ContentGrid items={guides} basePath="/koopgids" />
      </div>
    </div>
  );
}

