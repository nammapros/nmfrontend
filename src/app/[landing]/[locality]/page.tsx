import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import type { LandingPage, Service, ServiceCategory } from "@nammapros/types";
import { ApiError } from "@nammapros/api-client";
import { CategoryServiceLayout } from "@/components/category-service-layout";
import { api, getCatalog } from "@/lib/catalog";
import { areaLocalities, cityServiceSlug, getServiceAreas, localityServicePath, serviceFamilyName, serviceLocalityPath, slugify } from "@/lib/service-areas";
import { site } from "@/lib/site";
import { isIndependentLocalityPage } from "@/lib/seo-indexing";

export const dynamic = "force-dynamic";
type Params = { params: Promise<{ landing: string; locality: string }> };
const apiBase = process.env.API_BASE_URL ?? "http://127.0.0.1:8000";

async function editorialPage(landing: string, locality: string): Promise<LandingPage | null> {
  const slug = `${landing}-${locality}`;
  const response = await fetch(`${apiBase.replace(/\/+$/, "")}/api/v1/landing-pages/${slug}/?editorial=1`,
    { next: { revalidate: 300 } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Local SEO content is unavailable.");
  const page = await response.json() as LandingPage;
  return page.kind === "seo_page" && page.area_slug === locality ? page : null;
}

const load = cache(async (landing: string, locality: string) => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(landing) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(locality)) notFound();
  let cityPage: LandingPage;
  try { cityPage = await api.landingPage(landing); }
  catch (error) { if (error instanceof ApiError && error.status === 404) notFound(); throw error; }
  if (cityPage.kind === "redirect" || !cityPage.category || !cityPage.city) notFound();
  if (cityServiceSlug(cityPage.category.slug, cityPage.city.name) !== landing) notFound();

  const areas = await getServiceAreas();
  const matchingAreas = areas.filter((candidate) => slugify(candidate.city) === cityPage.city?.slug
    && areaLocalities(candidate).some((name) => slugify(name) === locality));
  const area = matchingAreas[0];
  if (!area) notFound();
  const availableIds = new Set(area.service_ids ?? []);
  for (const match of matchingAreas.slice(1)) {
    for (const id of availableIds) if (!(match.service_ids ?? []).includes(id)) availableIds.delete(id);
  }
  const localityName = areaLocalities(area).find((name) => slugify(name) === locality) ?? areaLocalities(area)[0];
  const response = await fetch(`${apiBase.replace(/\/+$/, "")}/api/v1/service-categories/${encodeURIComponent(cityPage.category.slug)}/?zone_id=${area.id}`,
    { next: { revalidate: 300 } });
  if (!response.ok) throw new Error("The local service catalog is unavailable.");
  const categoryData = await response.json() as {
    category: ServiceCategory; services: Service[]; faqs: Array<{ id: string; question: string; answer: string }>;
  };
  const services = categoryData.services.filter((service) => service.is_active && availableIds.has(service.id));
  const [editorial, { data: catalog }] = await Promise.all([editorialPage(landing, locality), getCatalog()]);
  const otherCategories = (catalog?.categories ?? []).filter((category) => category.slug !== cityPage.category?.slug
    && catalog?.services.some((service) => service.is_active && service.category === category.slug && availableIds.has(service.id))).slice(0, 8);
  return { area, areas, localityName, category: categoryData.category, services, editorial, otherCategories };
});

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { landing, locality } = await params;
  const { area, category, services, editorial, localityName } = await load(landing, locality);
  const family = serviceFamilyName(category.name);
  const title = editorial?.title || `${family} in ${localityName}, ${area.city}`;
  const description = editorial?.description || `Explore ${family.toLowerCase()} options available in ${localityName}, ${area.city}. Compare current service details and check your address before booking.`;
  const path = localityServicePath(category.slug, area.city, localityName);
  const indexable = services.length > 0 && isIndependentLocalityPage(path, editorial);
  const canonical = indexable ? path : `/${landing}`;
  return { title, description, alternates: { canonical },
    robots: { index: indexable, follow: true },
    openGraph: { title, description, url: canonical } };
}

export default async function LocalityServicePage({ params }: Params) {
  const { landing, locality } = await params;
  const { area, areas, localityName: name, category, services, editorial, otherCategories } = await load(landing, locality);
  const family = serviceFamilyName(category.name);
  const path = localityServicePath(category.slug, area.city, name);
  const nearby = areas.filter((candidate) => candidate.id !== area.id && candidate.city === area.city
    && (candidate.service_ids ?? []).some((id) => services.some((service) => service.id === id))).slice(0, 9);
  const heading = editorial?.heading || `${family} in ${name}`;
  const origin = site.url.replace(/\/+$/, "");
  const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: origin },
    { "@type": "ListItem", position: 2, name: `${category.name} in ${area.city}`, item: `${origin}/${landing}` },
    { "@type": "ListItem", position: 3, name: heading, item: `${origin}${path}` },
  ] };
  const serviceSchema = { "@context": "https://schema.org", "@type": "Service", name: heading,
    serviceType: family, provider: { "@type": "Organization", name: site.name, url: origin },
    areaServed: { "@type": "Place", name: `${name}, ${area.city}`, address: { "@type": "PostalAddress", addressLocality: area.city } } };

  return <main className="bg-white">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
    {services.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />}
    {services.length ? <CategoryServiceLayout category={category} services={services} syncUrl={false} embedded />
      : <section className="container py-10"><p className="text-sm text-[#57534E]">This service is not bookable in this locality yet. Check another area or choose a different service.</p></section>}
    {nearby.length > 0 && <section className="container pb-14"><h2 className="mb-4 text-xl font-bold">{family} nearby</h2><ul className="flex flex-wrap gap-2">{nearby.map((candidate) => <li key={candidate.id}><Link href={serviceLocalityPath(category.slug, candidate)} className="inline-block rounded-full border border-[#EAE3DC] px-3 py-2 text-xs hover:border-[#800020] hover:text-[#800020]">{areaLocalities(candidate)[0]}</Link></li>)}</ul></section>}
    {otherCategories.length > 0 && <section className="container pb-14"><h2 className="mb-4 text-xl font-bold">Other services in {name}</h2><ul className="flex flex-wrap gap-2">{otherCategories.map((other) => <li key={other.id}><Link href={localityServicePath(other.slug, area.city, name)} className="inline-block rounded-full border border-[#EAE3DC] px-3 py-2 text-xs hover:border-[#800020] hover:text-[#800020]">{other.name}</Link></li>)}</ul></section>}
  </main>;
}
