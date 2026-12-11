import { describe, expect, it } from "vitest";
import { categoryForCityLanding, selectedLocalityServiceHref, selectedLocalityServicePath } from "@/lib/service-areas";

describe("service locality navigation", () => {
  it("uses the selected Chennai locality in the service URL", () => {
    expect(selectedLocalityServicePath("ac", {
      city: "Chennai", locality: "Shastri Nagar", postal_code: "600020",
      supported: true, service_area_name: "Adyar",
    })).toBe("/ac-service-chennai/shastri-nagar");
  });

  it("uses the named locality for a zone whose stored name is Chennai", () => {
    expect(selectedLocalityServicePath("ac", {
      city: "Chennai", locality: "Flower Bazaar", postal_code: "600001",
      supported: true, service_area_name: "Chennai",
    })).toBe("/ac-service-chennai/flower-bazaar");
  });

  it("does not route unsupported areas to a bookable locality page", () => {
    expect(selectedLocalityServicePath("ac", {
      city: "Chennai", locality: "Adyar", postal_code: "600020",
      supported: false, service_area_name: "Adyar",
    })).toBeNull();
  });

  it("recognizes the service family on city and locality pages", () => {
    expect(categoryForCityLanding("/ac-service-chennai", "Chennai")).toBe("ac");
    expect(categoryForCityLanding("/ac-service-chennai/adyar", "Chennai")).toBe("ac");
  });

  it("keeps a service pop-up on its locality page", () => {
    expect(selectedLocalityServiceHref({ category: "ac", slug: "general-ac-service" }, {
      city: "Chennai", locality: "Adyar", postal_code: "600020",
      supported: true, service_area_name: "Adyar",
    })).toBe("/ac-service-chennai/adyar?service=general-ac-service");
  });
});
