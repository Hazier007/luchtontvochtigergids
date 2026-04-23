import type { Metadata } from "next";
import { ContentGrid } from "@/components/content-grid";
import { comparisons } from "@/lib/content";

export const metadata: Metadata = {
  title: "Vergelijk luchtontvochtigers",
  description:
    "Vergelijk merken en technologieen: Qlima, Trotec, Comfee, Duux en meer.",
  alternates: { canonical: "/vergelijk" },
};

export default function ComparisonIndexPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Vergelijkingen
      </h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Directe vergelijkingen van merken, technologieen en gebruiksscenario&apos;s.
      </p>
      <div className="mt-6">
        <ContentGrid items={comparisons} basePath="/vergelijk" />
      </div>
    </div>
  );
}

