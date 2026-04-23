import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/content-page";
import { getGuideBySlug, guides } from "@/lib/content";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return guides.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata(
  props: GuidePageProps,
): Promise<Metadata> {
  const params = await props.params;
  const entry = getGuideBySlug(params.slug);

  if (!entry) {
    return { title: "Koopgids niet gevonden" };
  }

  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: `/koopgids/${entry.slug}` },
  };
}

export default async function GuideDetailPage(props: GuidePageProps) {
  const params = await props.params;
  const entry = getGuideBySlug(params.slug);

  if (!entry) {
    notFound();
  }

  return <ContentPage entry={entry} />;
}

