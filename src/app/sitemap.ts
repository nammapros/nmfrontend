import type { MetadataRoute } from "next";
import { api } from "@/lib/catalog";
import { SEO_LANDING_PAGES } from "@/lib/seo-keywords";
import { areaLocalities, areaPath, cityServiceSlug, getServiceAreas, localityServicePath } from "@/lib/service-areas";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = site.url.replace(/\/+$/, "");

  const [data, landing, blog, areas] = await Promise.all([
    api.catalog(),
    api.landingPages(),
    api.blogPosts(),
    getServiceAreas(),
  ]);

  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  // 1. Homepage
  entries.push({
    url: origin,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  // 2. Category Pages
  for (const cat of data.categories) {
    entries.push({
      url: `${origin}/services?category=${cat.slug}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    });
  }

  // 3. City & Service SEO Landing Pages (Backend + Static Keyword Research Pages)
  const landingSlugSet = new Set<string>([
    ...landing.slugs,
    ...SEO_LANDING_PAGES.map((p) => p.slug),
  ]);
  for (const slug of landingSlugSet) {
    entries.push({
      url: `${origin}/${slug}`,
      lastModified: now,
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
    for (const category of data.categories) {
      const citySlug = cityServiceSlug(category.slug, area.city);
      if (!landingSlugSet.has(citySlug)) continue;
      if (!data.services.some((service) => service.is_active && service.category === category.slug && available.has(service.id))) continue;
      for (const locality of areaLocalities(area)) {
        localServiceUrls.add(`${origin}${localityServicePath(category.slug, area.city, locality)}`);
      }
    }
  }
  for (const url of localServiceUrls) entries.push({ url, changeFrequency: "weekly", priority: 0.7 });

  // 4. Blog Posts
  entries.push({
    url: `${origin}/blog`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.7,
  });
  for (const p of blog.results) {
    entries.push({
      url: `${origin}/blog/${p.slug}`,
      lastModified: p.published_at ? new Date(p.published_at) : now,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  // 5. Informational Pages
  const infoPages = ["/about", "/faq", "/support", "/join-as-technician", "/partners"];
  for (const path of infoPages) {
    entries.push({
      url: `${origin}${path}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  // 6. Legal Pages
  const legalPages = ["/terms", "/privacy-policy", "/cancellation-policy", "/warranty", "/partner-terms", "/delete-account"];
  for (const path of legalPages) {
    entries.push({
      url: `${origin}${path}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    });
  }

  return entries;
}
