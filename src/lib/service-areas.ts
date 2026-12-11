export type ServiceArea = {
  id: string;
  name: string;
  city: string;
  postal_code: string;
  locality_aliases: string[];
  service_ids: string[];
};

// PIN codes in the supplied Chennai and nearby-area coverage directory.
const REFERENCE_PIN_CODES = new Set(`
600001 600002 600003 600004 600005 600006 600007 600008 600009 600010
600011 600012 600013 600014 600015 600016 600017 600018 600019 600020
600021 600022 600023 600024 600025 600026 600028 600030 600031 600032
600033 600034 600035 600036 600037 600038 600039 600040 600041 600042
600043 600044 600045 600046 600047 600048 600049 600050 600051 600053
600057 600058 600059 600060 600061 600063 600064 600066 600068 600070
600073 600074 600075 600076 600077 600078 600081 600082 600083 600084
600085 600086 600087 600088 600089 600090 600091 600092 600093 600094
600095 600096 600097 600099 600100 600101 600102 600103 600104 600106
600107 600113 600115 600116 600117 600118 600119 600125 600126 600127
600129 600130 600131 603103 603112 603202 603210
`.trim().split(/\s+/));

// Fill the locality names that are abbreviated in the live service-area records.
const LOCALITY_NAMES: Record<string, string> = {
  "600001": "Chennai GPO, Flower Bazaar, Mannady, Mint, Sowcarpet",
  "600002": "Anna Salai, Anna Road, Chintadripet",
  "600017": "T. Nagar, Thyagaraya Nagar",
  "600018": "Teynampet, Teynampet AG Office",
  "600020": "Adyar, Shastri Nagar",
};

export function isListedServiceArea(area: Pick<ServiceArea, "postal_code">): boolean {
  return REFERENCE_PIN_CODES.has(area.postal_code);
}

const apiBase = process.env.API_BASE_URL ?? "http://127.0.0.1:8000";

export async function getServiceAreas(): Promise<ServiceArea[]> {
  const response = await fetch(`${apiBase.replace(/\/+$/, "")}/api/v1/service-areas/`, {
    next: { revalidate: 3600 },
  });
  if (!response.ok) throw new Error(`Service areas unavailable (${response.status})`);
  const data = (await response.json()) as { results?: ServiceArea[] };
  return (data.results ?? []).filter(isListedServiceArea);
}

export function slugify(value: string): string {
  return value.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function areaPath(area: Pick<ServiceArea, "name" | "city" | "postal_code">): string {
  const locality = (LOCALITY_NAMES[area.postal_code] ?? area.name).split(",")[0].trim();
  return `/areas/${slugify(locality)}-${slugify(area.city)}`;
}

export function legacyAreaPath(area: Pick<ServiceArea, "name" | "city" | "postal_code">): string {
  const locality = area.name.split(",")[0].trim();
  return `/areas/${slugify(locality)}-${slugify(area.city)}-${area.postal_code}`;
}

export function areaLocalities(area: ServiceArea): string[] {
  const names = LOCALITY_NAMES[area.postal_code] ?? area.name;
  return [...new Set([...names.split(","), ...area.locality_aliases].map((name) => name.trim()).filter(Boolean))];
}

const SERVICE_WORDS = ["service", "services", "repair", "repairs", "cleaning", "installation", "maintenance"];

export function cityServiceSlug(categorySlug: string, city: string): string {
  const base = SERVICE_WORDS.some((word) => categorySlug.endsWith(`-${word}`))
    ? categorySlug : `${categorySlug}-service`;
  return `${base}-${slugify(city)}`;
}

export function primaryLocalitySlug(area: ServiceArea): string {
  return slugify(areaLocalities(area)[0]);
}

export function serviceLocalityPath(categorySlug: string, area: ServiceArea): string {
  return `/${cityServiceSlug(categorySlug, area.city)}/${primaryLocalitySlug(area)}`;
}

export function localityServicePath(categorySlug: string, city: string, locality: string): string {
  return `/${cityServiceSlug(categorySlug, city)}/${slugify(locality)}`;
}

// These categories have city landing pages backed by locality routes.
const LOCALITY_CATEGORY_SLUGS = new Set([
  "ac", "bathroom-cleaning", "carpenter", "cctv", "chimney", "dishwasher",
  "electrician", "full-house-cleaning", "geyser", "kitchen-cleaning",
  "microwave-oven", "mosquito-net", "plumber", "refrigerator", "sofa",
  "tv", "washing-machine", "water-purifier", "water-tank-cleaning",
]);

export function categoryForCityLanding(pathname: string, city: string): string | null {
  const landing = pathname.split("/").filter(Boolean)[0];
  return [...LOCALITY_CATEGORY_SLUGS].find((slug) => cityServiceSlug(slug, city) === landing) ?? null;
}

export function selectedLocalityServicePath(categorySlug: string, location: {
  city: string;
  locality: string;
  postal_code: string;
  supported: boolean | null;
  service_area_name?: string | null;
} | null): string | null {
  if (!location?.supported || !location.service_area_name || !location.postal_code || !LOCALITY_CATEGORY_SLUGS.has(categorySlug)) return null;
  const localities = areaLocalities({
    id: "", name: location.service_area_name, city: location.city,
    postal_code: location.postal_code, locality_aliases: [], service_ids: [],
  });
  const selected = localities.find((name) => slugify(name) === slugify(location.locality));
  return localityServicePath(categorySlug, location.city, selected ?? localities[0]);
}

export function selectedLocalityServiceHref(service: { category: string; slug: string }, location: Parameters<typeof selectedLocalityServicePath>[1]): string | null {
  const path = selectedLocalityServicePath(service.category, location);
  return path ? `${path}?service=${encodeURIComponent(service.slug)}` : null;
}

export function serviceFamilyName(name: string): string {
  return SERVICE_WORDS.some((word) => name.toLowerCase().endsWith(` ${word}`)) ? name : `${name} service`;
}
