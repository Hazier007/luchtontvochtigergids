import type { Metadata } from "next";
import { ContentGrid } from "@/components/content-grid";
import { reviews } from "@/lib/content";

export const metadata: Metadata = {
  title: "Reviews luchtontvochtigers",
  description:
    "Productreviews van populaire luchtontvochtigers in Belgie met specs, pluspunten en aandachtspunten.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsIndexPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Productreviews
      </h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Vergelijk veelgekozen modellen op capaciteit, gebruiksgemak en
        prijs-kwaliteit.
      </p>
      <div className="mt-6">
        <ContentGrid items={reviews} basePath="/reviews" />
      </div>
    </div>
  );
}

