import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/content-page";
import { categories, getCategoryBySlug } from "@/lib/content";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return categories.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata(
  props: CategoryPageProps,
): Promise<Metadata> {
  const params = await props.params;
  const entry = getCategoryBySlug(params.slug);

  if (!entry) {
    return { title: "Categorie niet gevonden" };
  }

  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: `/categorie/${entry.slug}` },
  };
}

export default async function CategoryDetailPage(props: CategoryPageProps) {
  const params = await props.params;
  const entry = getCategoryBySlug(params.slug);

  if (!entry) {
    notFound();
  }

  return <ContentPage entry={entry} />;
}

