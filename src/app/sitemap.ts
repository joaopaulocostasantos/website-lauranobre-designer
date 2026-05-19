import type { MetadataRoute } from "next";
import { locales } from "@/lib/locale";
import { getAllSlugs } from "@/data/portfolio";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://lauranobre.design";

export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = getAllSlugs();

  const staticRoutes = ["", "/contato", "/privacidade", "/termos", "/bio"];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${SITE_URL}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1.0 : 0.8,
      });
    }

    for (const slug of slugs) {
      entries.push({
        url: `${SITE_URL}/${locale}/portfolio/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
