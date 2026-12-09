import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import type { LandingPage, Service, ServiceCategory } from "@nammapros/types";
import { ApiError } from "@nammapros/api-client";
import { ServiceCatalogGrid } from "@/components/service-catalog-grid";
import { api, getCatalog } from "@/lib/catalog";
import { areaLocalities, cityServiceSlug, getServiceAreas, primaryLocalitySlug, serviceLocalityPath, slugify } from "@/lib/service-areas";
import { site, toParagraphs } from "@/lib/site";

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
  const area = areas.find((candidate) => slugify(candidate.city) === cityPage.city?.slug
    && primaryLocalitySlug(candidate) === locality);
  if (!area) notFound();
  const availableIds = new Set(area.service_ids ?? []);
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
  return { area, areas, cityPage, category: categoryData.category, services, faqs: categoryData.faqs, editorial, otherCategories };
});

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { landing, locality } = await params;
  const { area, category, services, editorial } = await load(landing, locality);
  const name = areaLocalities(area)[0];
  const title = editorial?.title || `${category.name} in ${name}, ${area.city}`;
  const description = editorial?.description || `Explore ${category.name.toLowerCase()} options available in ${name}, ${area.city}. Compare current service details and check your address before booking.`;
  const path = serviceLocalityPath(category.slug, area);
  return { title, description, alternates: { canonical: path },
    robots: { index: services.length > 0, follow: true },
    openGraph: { title, description, url: path } };
}

export default async function LocalityServicePage({ params }: Params) {
  const { landing, locality } = await params;
  const { area, areas, category, services, faqs, editorial, otherCategories } = await load(landing, locality);
  const name = areaLocalities(area)[0];
  const path = serviceLocalityPath(category.slug, area);
  const nearby = areas.filter((candidate) => candidate.id !== area.id && candidate.city === area.city
    && (candidate.service_ids ?? []).some((id) => services.some((service) => service.id === id))).slice(0, 9);
  const heading = editorial?.heading || `${category.name} in ${name}`;
  const intro = editorial?.summary || `Find ${category.name.toLowerCase()} options serving ${name} and nearby parts of ${area.city}. The services shown here have active local pricing for this area.`;
  const origin = site.url.replace(/\/+$/, "");
  const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: origin },
    { "@type": "ListItem", position: 2, name: `${category.name} in ${area.city}`, item: `${origin}/${landing}` },
    { "@type": "ListItem", position: 3, name: heading, item: `${origin}${path}` },
  ] };
  const serviceSchema = { "@context": "https://schema.org", "@type": "Service", name: heading,
    serviceType: category.name, provider: { "@type": "Organization", name: site.name, url: origin },
    areaServed: { "@type": "Place", name: `${name}, ${area.city}`, address: { "@type": "PostalAddress", postalCode: area.postal_code, addressLocality: area.city } } };

  return <main className="bg-white">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
    {services.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />}
    <section className="border-b border-[#EAE3DC] bg-[#FBF8F5]"><div className="container py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="text-xs text-[#57534E]"><Link href={`/${landing}`} className="hover:text-[#800020]">{category.name} in {area.city}</Link> / {name}</nav>
      <h1 className="mt-4 max-w-3xl font-serif text-3xl font-semibold text-[#1C1917] sm:text-5xl">{heading}</h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-[#57534E]">{intro}</p>
      <p className="mt-3 text-xs text-[#57534E]">Also covering {areaLocalities(area).join(", ")} · PIN {area.postal_code}</p>
    </div></section>
    <section className="container py-10" aria-labelledby="local-services"><h2 id="local-services" className="mb-5 text-xl font-bold text-[#1C1917]">Available {category.name.toLowerCase()} services</h2>
      {services.length ? <ServiceCatalogGrid services={services} /> : <p className="text-sm text-[#57534E]">This service is not bookable in this locality yet. Check another area or choose a different service.</p>}
      <p className="mt-5 text-sm text-[#57534E]">Enter your full address when booking to confirm coverage, the final price and open appointment slots.</p>
    </section>
    {editorial?.content && <section className="container max-w-3xl space-y-3 pb-10 text-sm leading-6 text-[#292524]">{toParagraphs(editorial.content).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</section>}
    {faqs.length > 0 && <section className="container max-w-3xl pb-10"><h2 className="mb-4 text-xl font-bold">Frequently asked questions</h2><div className="space-y-2">{faqs.slice(0, 6).map((faq) => <details key={faq.id} className="rounded-lg border border-[#EAE3DC] p-4"><summary className="cursor-pointer font-semibold">{faq.question}</summary><p className="mt-2 text-sm text-[#57534E]">{faq.answer}</p></details>)}</div></section>}
    {nearby.length > 0 && <section className="container pb-14"><h2 className="mb-4 text-xl font-bold">{category.name} nearby</h2><ul className="flex flex-wrap gap-2">{nearby.map((candidate) => <li key={candidate.id}><Link href={serviceLocalityPath(category.slug, candidate)} className="inline-block rounded-full border border-[#EAE3DC] px-3 py-2 text-xs hover:border-[#800020] hover:text-[#800020]">{areaLocalities(candidate)[0]}</Link></li>)}</ul></section>}
    {otherCategories.length > 0 && <section className="container pb-14"><h2 className="mb-4 text-xl font-bold">Other services in {name}</h2><ul className="flex flex-wrap gap-2">{otherCategories.map((other) => <li key={other.id}><Link href={serviceLocalityPath(other.slug, area)} className="inline-block rounded-full border border-[#EAE3DC] px-3 py-2 text-xs hover:border-[#800020] hover:text-[#800020]">{other.name}</Link></li>)}</ul></section>}
  </main>;
}
