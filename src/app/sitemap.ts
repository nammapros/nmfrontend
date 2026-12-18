import type { MetadataRoute } from "next";
import { api } from "@/lib/catalog";
import { SEO_LANDING_PAGES } from "@/lib/seo-keywords";
import { areaLocalities, areaPath, cityServiceSlug, getServiceAreas, localityServicePath } from "@/lib/service-areas";
import { site } from "@/lib/site";
import { isCanonicalStaticLanding, RETAINED_LOCALITY_PATHS } from "@/lib/seo-indexing";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = site.url.replace(/\/+$/, "");

  const [data, landing, blog, areas] = await Promise.all([
    api.catalog(),
    api.landingPages(),
    api.blogPosts(),
    getServiceAreas(),
  ]);

  const entries: MetadataRoute.Sitemap = [];

  // 1. Homepage
  entries.push({
    url: origin,
    changeFrequency: "daily",
    priority: 1.0,
  });

  // 2. Category Pages
  const activeServices = data.services.filter((service) => service.is_active);
  const activeCategories = data.categories.filter((category) =>
    category.is_active && activeServices.some((service) => service.category === category.slug));
  for (const cat of activeCategories) {
    entries.push({
      url: `${origin}/services?category=${cat.slug}`,
      changeFrequency: "daily",
      priority: 0.9,
    });
  }

  // 3. City & Service SEO Landing Pages (Backend + Static Keyword Research Pages)
  const landingSlugSet = new Set<string>([
    ...landing.slugs,
    ...SEO_LANDING_PAGES.filter(isCanonicalStaticLanding).map((p) => p.slug),
  ]);
  for (const slug of landingSlugSet) {
    entries.push({
      url: `${origin}/${slug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  // Locality pages come from active service areas, so removed areas leave the sitemap.
  entries.push({ url: `${origin}/areas`, changeFrequency: "weekly", priority: 0.7 });
  for (const area of areas) {
    entries.push({ url: `${origin}${areaPath(area)}`, changeFrequency: "weekly", priority: 0.6 });
  }
  const localServiceUrls = new Set<string>();
  for (const area of areas) {
    const available = new Set(area.service_ids ?? []);
    for (const category of activeCategories) {
      const citySlug = cityServiceSlug(category.slug, area.city);
      if (!landingSlugSet.has(citySlug)) continue;
      if (!activeServices.some((service) => service.category === category.slug && available.has(service.id))) continue;
      for (const locality of areaLocalities(area)) {
        localServiceUrls.add(`${origin}${localityServicePath(category.slug, area.city, locality)}`);
      }
    }
  }
  const approvedLocalityPaths = new Set([
    ...RETAINED_LOCALITY_PATHS,
    ...(landing.locality_paths ?? []),
  ]);
  for (const url of localServiceUrls) {
    if (approvedLocalityPaths.has(url.slice(origin.length))) {
      entries.push({ url, changeFrequency: "weekly", priority: 0.7 });
    }
  }

  // 4. Blog Posts
  entries.push({
    url: `${origin}/blog`,
    changeFrequency: "daily",
    priority: 0.7,
  });
  for (const p of blog.results) {
    entries.push({
      url: `${origin}/blog/${p.slug}`,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  // 5. Informational Pages
  const infoPages = ["/about", "/faq", "/support", "/join-as-technician", "/partners"];
  for (const path of infoPages) {
    entries.push({
      url: `${origin}${path}`,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  // 6. Legal Pages
  const legalPages = ["/terms", "/privacy-policy", "/cancellation-policy", "/warranty", "/partner-terms", "/delete-account"];
  for (const path of legalPages) {
    entries.push({
      url: `${origin}${path}`,
      changeFrequency: "monthly",
      priority: 0.4,
    });
  }

  // A locality can be represented by multiple service areas; emit its URL once.
  return [...new Map(entries.map((entry) => [entry.url, entry])).values()];
}
