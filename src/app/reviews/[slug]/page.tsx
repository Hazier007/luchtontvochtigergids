import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReviewPage } from "@/components/review-page";
import { getReviewBySlug, reviews } from "@/lib/content";

type ReviewDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return reviews.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata(
  props: ReviewDetailPageProps,
): Promise<Metadata> {
  const params = await props.params;
  const entry = getReviewBySlug(params.slug);

  if (!entry) {
    return { title: "Review niet gevonden" };
  }

  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: `/reviews/${entry.slug}` },
  };
}

export default async function ReviewDetailPage(props: ReviewDetailPageProps) {
  const params = await props.params;
  const entry = getReviewBySlug(params.slug);

  if (!entry) {
    notFound();
  }

  return <ReviewPage entry={entry} />;
}

