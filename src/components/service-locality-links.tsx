import Link from "next/link";
import { areaLocalities, getServiceAreas, localityServicePath } from "@/lib/service-areas";

export async function ServiceLocalityLinks({ categorySlug, categoryName, city, serviceIds }: {
  categorySlug: string; categoryName: string; city: string; serviceIds: string[];
}) {
  const areas = await getServiceAreas().catch(() => []);
  const eligible = areas.filter((area) => area.city.toLowerCase() === city.toLowerCase()
    && (area.service_ids ?? []).some((id) => serviceIds.includes(id)))
    .flatMap((area) => areaLocalities(area).map((locality) => ({ area, locality })));
  if (!eligible.length) return null;
  const unique = eligible.filter((item, index) => eligible.findIndex((other) => other.locality.toLowerCase() === item.locality.toLowerCase()) === index);
  return <section className="container pb-12" aria-labelledby="locality-links-heading">
    <h2 id="locality-links-heading" className="mb-4 text-xl font-bold text-[#1C1917]">Service areas near you</h2>
    <ul className="flex flex-wrap gap-2">{unique.slice(0, 9).map(({ area, locality }) =>
      <li key={`${area.id}-${locality}`}><Link href={localityServicePath(categorySlug, area.city, locality)} className="inline-block rounded-full border border-[#EAE3DC] bg-white px-3 py-2 text-xs text-[#44403C] hover:border-[#800020] hover:text-[#800020]">
        {categoryName} in {locality}
      </Link></li>)}</ul>
  </section>;
}
