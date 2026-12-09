import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { BadgeCheck, MapPin } from "lucide-react";
import { getCatalog } from "@/lib/catalog";
import { areaLocalities, areaPath, getServiceAreas, legacyAreaPath, type ServiceArea } from "@/lib/service-areas";
import { site } from "@/lib/site";

export const revalidate = 3600;
export const dynamic = "force-dynamic";

async function loadArea(slug: string): Promise<ServiceArea> {
  const areas = await getServiceAreas();
  const area = areas.find((candidate) => areaPath(candidate) === `/areas/${slug}`);
  if (area) return area;
  const previous = areas.find((candidate) => legacyAreaPath(candidate) === `/areas/${slug}`);
  if (previous) permanentRedirect(areaPath(previous));
  notFound();
}

export async function generateMetadata({ params }: { params: Promise<{ area: string }> }): Promise<Metadata> {
  const { area: slug } = await params;
  const area = await loadArea(slug);
  const locality = areaLocalities(area)[0];
  const title = `Home services in ${locality}, ${area.city} ${area.postal_code}`;
  const description = `Explore NammaPros home services near ${areaLocalities(area).join(", ")} (${area.postal_code}). Check your full address and available slots before booking.`;
  return {
    title,
    description,
    alternates: { canonical: areaPath(area) },
    openGraph: { title, description, url: areaPath(area) },
  };
}

export default async function AreaPage({ params }: { params: Promise<{ area: string }> }) {
  const { area: slug } = await params;
  const [area, { data }] = await Promise.all([loadArea(slug), getCatalog()]);
  const localities = areaLocalities(area);
  const categories = data?.categories.filter((category) => category.is_active !== false) ?? [];
  const origin = site.url.replace(/\/+$/, "");
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: origin },
      { "@type": "ListItem", position: 2, name: "Service areas", item: `${origin}/areas` },
      { "@type": "ListItem", position: 3, name: localities[0], item: `${origin}${areaPath(area)}` },
    ],
  };

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <section className="border-b border-[#EAE3DC] bg-[#FBF8F5]">
        <div className="container py-10 sm:py-14">
          <Link href="/areas" className="text-xs font-semibold text-[#800020] hover:underline">All service areas</Link>
          <h1 className="mt-3 max-w-3xl font-serif text-3xl font-semibold text-[#1C1917] sm:text-5xl">Home services in {localities[0]}</h1>
          <p className="mt-4 flex items-center gap-2 text-sm text-[#57534E]"><MapPin size={16} aria-hidden="true" /> {area.city}, {area.postal_code}</p>
          {localities.length > 1 && <p className="mt-3 text-sm text-[#57534E]">This service area also includes {localities.slice(1).join(", ")}.</p>}
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#57534E]">Browse home services available through NammaPros in this part of {area.city}. Enter your exact address to check coverage, prices and appointment slots before confirming a booking.</p>
        </div>
      </section>

      <section className="container py-10 sm:py-14" aria-labelledby="area-services">
        <h2 id="area-services" className="font-serif text-2xl font-semibold text-[#1C1917]">Explore services near {localities[0]}</h2>
        <p className="mt-2 text-sm text-[#57534E]">Choose a service to view its details and check availability for {area.postal_code}.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.id}>
              <Link href={`/services?category=${category.slug}`} className="flex h-full items-center justify-between gap-3 rounded-xl border border-[#EAE3DC] p-4 text-sm font-semibold text-[#1C1917] transition hover:border-[#800020] hover:bg-[#FBF8F5]">
                <span>{category.name}</span><span aria-hidden="true" className="text-[#800020]">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 flex items-start gap-2 rounded-xl border border-[#EAE3DC] bg-[#FBF8F5] p-4 text-sm text-[#57534E]">
          <BadgeCheck size={18} className="mt-0.5 shrink-0 text-[#800020]" aria-hidden="true" />
          Service availability depends on your full address, selected service and open appointment slots.
        </p>
      </section>
    </main>
  );
}
