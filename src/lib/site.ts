/**
 * Business and legal details shown on the support and policy pages.
 * Keep the customer-facing NammaPros identity and support contacts consistent across pages.
 */
const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/+$/, "");
const canonicalSiteUrl =
  rawSiteUrl &&
  !rawSiteUrl.includes("localhost") &&
  !rawSiteUrl.includes("hosted.app") &&
  !rawSiteUrl.includes("web.app") &&
  !rawSiteUrl.includes("vercel.app")
    ? rawSiteUrl
    : "https://nammapros.com";

export const site = {
  name: "NammaPros",
  url: canonicalSiteUrl,
  whatsappNumber: ((process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").trim() || "919944650306").replace(/\D/g, ""),
  supportPhone: "+919944650306",
  supportEmail: "support@nammapros.com",
  supportHours: (process.env.NEXT_PUBLIC_SUPPORT_HOURS ?? "").trim() || "8 AM – 9 PM, every day",
  legalName: "NammaPros",
  /** Who runs NammaPros. Update with the registered name and numbers once the business is registered. */
  operator: "NammaPros is run by its founder, Dinesh, as a sole business. It is not yet registered as a company, LLP or partnership firm; registration details will be published here once completed.",
  registration: "Not yet registered (no CIN, LLPIN or GSTIN at present).",
  legalAddress: (process.env.NEXT_PUBLIC_LEGAL_ADDRESS ?? "").trim() || "Duvara Pillaiyar Kovil Street, Tirupathur, Tamil Nadu 635601",
  legalCity: (process.env.NEXT_PUBLIC_LEGAL_CITY ?? "").trim() || "Tirupathur",
  grievanceOfficer: (process.env.NEXT_PUBLIC_GRIEVANCE_OFFICER ?? "").trim() || "Dinesh",
  grievanceEmail: "support@nammapros.com",
  policyUpdated: "16 December 2026",
  /** Version and effective date shown on every policy page. */
  policyVersion: "2026.12",
  policyEffective: "16 December 2026",
  /** Service timelines the policies promise (business days unless stated). */
  ackHours: 48,
  decisionDays: 7,
  refundInitiationDays: 7,
  resolutionDays: 15,
  noShowWaitMinutes: 15,
  reworkDays: Number(process.env.NEXT_PUBLIC_REWORK_DAYS ?? "30"),
};

export function whatsappLink(text = "Hi NammaPros, I need help with a booking.") {
  if (!site.whatsappNumber) return "";
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** Turn admin-entered HTML or plain text into safe paragraphs (no HTML is injected into the page). */
export function toParagraphs(content: string): string[] {
  const text = (content || "")
    .replace(/<\s*(br|\/p|\/h[1-6]|\/li|\/div)\s*\/?>/gi, "\n\n")
    .replace(/<li[^>]*>/gi, "• ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
  return text
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+\n/g, "\n").trim())
    .filter(Boolean);
}

export function formatPostDate(value?: string | null) {
  if (!value) return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

/** The services customers can book today (one list for the About page and the partner page). */
export const SERVICE_CATEGORIES = [
  "AC service and repair", "Refrigerator repair", "Washing machine repair", "Microwave oven repair", "TV repair",
  "Geyser repair", "Water purifier service", "Dishwasher repair", "Chimney cleaning and repair", "Electrician",
  "Plumber", "Carpenter", "CCTV installation and repair", "Sofa cleaning", "Kitchen cleaning",
  "Full house cleaning", "Water tank cleaning", "Mosquito net installation",
];
