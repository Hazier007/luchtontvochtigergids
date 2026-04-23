import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/content-page";
import { comparisons, getComparisonBySlug } from "@/lib/content";

type ComparisonPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return comparisons.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata(
  props: ComparisonPageProps,
): Promise<Metadata> {
  const params = await props.params;
  const entry = getComparisonBySlug(params.slug);

  if (!entry) {
    return { title: "Vergelijking niet gevonden" };
  }

  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: `/vergelijk/${entry.slug}` },
  };
}

export default async function ComparisonDetailPage(props: ComparisonPageProps) {
  const params = await props.params;
  const entry = getComparisonBySlug(params.slug);

  if (!entry) {
    notFound();
  }

  return <ContentPage entry={entry} />;
}

