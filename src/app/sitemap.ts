import type { MetadataRoute } from "next";
import {
  categories,
  comparisons,
  coreStaticRoutes,
  guides,
  reviews,
} from "@/lib/content";
import { SITE_URL } from "@/lib/site";

function routeToEntry(path: string, now: Date): MetadataRoute.Sitemap[number] {
  return {
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.6,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const detailRoutes = [
    ...categories.map((entry) => `/categorie/${entry.slug}`),
    ...guides.map((entry) => `/koopgids/${entry.slug}`),
    ...reviews.map((entry) => `/reviews/${entry.slug}`),
    ...comparisons.map((entry) => `/vergelijk/${entry.slug}`),
  ];

  return [...coreStaticRoutes, ...detailRoutes].map((path) =>
    routeToEntry(path, now),
  );
}

