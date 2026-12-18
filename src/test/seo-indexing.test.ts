import { describe, expect, it } from "vitest";
import { hasReviewedLocalityContent, isCanonicalStaticLanding, isIndependentLocalityPage, RETAINED_LOCALITY_PATHS } from "@/lib/seo-indexing";

describe("locality indexing", () => {
  it("omits city alias URLs that the API redirects", () => {
    expect(isCanonicalStaticLanding({ slug: "mosquito-net-chennai", categorySlug: "mosquito-net", cityName: "Chennai" })).toBe(false);
    expect(isCanonicalStaticLanding({ slug: "sofa-repair-chennai", categorySlug: "sofa", cityName: "Chennai" })).toBe(false);
    expect(isCanonicalStaticLanding({ slug: "sofa-service-chennai", categorySlug: "sofa", cityName: "Chennai" })).toBe(true);
    expect(isCanonicalStaticLanding({ slug: "sofa-upholstery-chennai", categorySlug: "sofa", cityName: "Chennai" })).toBe(true);
  });

  it("preserves already indexed locality pages", () => {
    expect(RETAINED_LOCALITY_PATHS.size).toBe(13);
    expect(isIndependentLocalityPage("/ac-service-chennai/madras-university", null)).toBe(true);
  });

  it("consolidates generated pages and permits reviewed editorial content", () => {
    const path = "/ac-service-chennai/ambattur-industrial-estate";
    expect(isIndependentLocalityPage(path, null)).toBe(false);
    expect(hasReviewedLocalityContent({ title: "AC service", description: "Local details", content: "Short" })).toBe(false);
    expect(isIndependentLocalityPage(path, {
      title: "AC service in Ambattur Industrial Estate",
      description: "Verified local AC service details",
      content: "Confirmed service coverage and useful local booking details. ".repeat(5),
    })).toBe(true);
  });
});
