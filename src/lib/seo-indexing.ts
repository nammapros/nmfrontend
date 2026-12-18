/** Locality URLs already indexed in the 18 Dec 2026 Search Console export. */
import { cityServiceSlug, slugify } from "@/lib/service-areas";

const SERVICE_WORDS = ["service", "services", "repair", "repairs", "cleaning", "installation", "maintenance"];

export function isCanonicalStaticLanding(page: { slug: string; categorySlug: string; cityName?: string }): boolean {
  if (!page.cityName) return true;
  const suffix = `-${slugify(page.cityName)}`;
  if (!page.slug.endsWith(suffix)) return true;
  const prefix = page.slug.slice(0, -suffix.length);
  const backendAlias = prefix === page.categorySlug
    || SERVICE_WORDS.some((word) => prefix === `${page.categorySlug}-${word}`);
  return !backendAlias || page.slug === cityServiceSlug(page.categorySlug, page.cityName);
}

export const RETAINED_LOCALITY_PATHS = new Set([
  "/tv-service-chennai/injambakkam",
  "/mosquito-net-service-chennai/madras-university",
  "/ac-service-chennai/madras-university",
  "/cctv-service-chennai/tambaram-east",
  "/full-house-cleaning-chennai/anna-nagar-western-extension",
  "/full-house-cleaning-chennai/neelankarai",
  "/microwave-oven-service-chennai/madras-university",
  "/full-house-cleaning-chennai/anakaputhur",
  "/full-house-cleaning-chennai/anna-salai",
  "/full-house-cleaning-chennai/sowcarpet",
  "/tv-service-chennai/dpi",
  "/sofa-service-chennai/ramapuram",
  "/sofa-service-chennai/guindy-north",
]);

export function hasReviewedLocalityContent(editorial: {
  title?: string;
  description?: string;
  content?: string;
} | null): boolean {
  return Boolean(editorial?.title?.trim() && editorial.description?.trim()
    && editorial.content?.trim() && editorial.content.trim().length >= 200);
}

export function isIndependentLocalityPage(path: string, editorial: Parameters<typeof hasReviewedLocalityContent>[0]): boolean {
  return RETAINED_LOCALITY_PATHS.has(path) || hasReviewedLocalityContent(editorial);
}
