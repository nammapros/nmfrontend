import Link from "next/link";
import { areaLocalities, getServiceAreas, serviceLocalityPath } from "@/lib/service-areas";

export async function ServiceLocalityLinks({ categorySlug, categoryName, city, serviceIds }: {
  categorySlug: string; categoryName: string; city: string; serviceIds: string[];
}) {
  const areas = await getServiceAreas().catch(() => []);
  const eligible = areas.filter((area) => area.city.toLowerCase() === city.toLowerCase()
    && (area.service_ids ?? []).some((id) => serviceIds.includes(id)));
  if (!eligible.length) return null;
  return <section className="container pb-12" aria-labelledby="locality-links-heading">
    <h2 id="locality-links-heading" className="mb-4 text-xl font-bold text-[#1C1917]">Service areas near you</h2>
    <ul className="flex flex-wrap gap-2">{eligible.slice(0, 9).map((area) =>
      <li key={area.id}><Link href={serviceLocalityPath(categorySlug, area)} className="inline-block rounded-full border border-[#EAE3DC] bg-white px-3 py-2 text-xs text-[#44403C] hover:border-[#800020] hover:text-[#800020]">
        {categoryName} in {areaLocalities(area)[0]}
      </Link></li>)}</ul>
  </section>;
}
