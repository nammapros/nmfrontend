import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { areaLocalities, areaPath, getServiceAreas } from "@/lib/service-areas";

export const revalidate = 3600;
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Home service areas in Chennai and nearby suburbs",
  description: "Find NammaPros home service areas around Chennai by locality and PIN code. Check your exact address and available services when booking.",
  alternates: { canonical: "/areas" },
};

export default async function AreasPage() {
  const areas = await getServiceAreas();
  return (
    <main className="bg-[#FBF8F5]">
      <section className="container py-10 sm:py-14">
        <p className="text-xs font-bold uppercase tracking-widest text-[#800020]">Service coverage</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917] sm:text-5xl">Areas we serve around Chennai</h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-[#57534E]">
          Explore our active service areas by locality and PIN code. A PIN code can cover more than one neighbourhood; enter your full address when booking to confirm availability.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => (
            <li key={area.id}>
              <Link href={areaPath(area)} className="flex h-full items-start gap-3 rounded-xl border border-[#EAE3DC] bg-white p-4 transition hover:border-[#800020] hover:shadow-sm">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#800020]" aria-hidden="true" />
                <span>
                  <strong className="block text-sm text-[#1C1917]">{areaLocalities(area).join(", ")}</strong>
                  <span className="mt-1 block text-xs text-[#57534E]">{area.city} · {area.postal_code}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
