import { describe, expect, it } from "vitest";
import { specificLocality } from "@/lib/location-label";

describe("selected location label", () => {
  it("keeps the area selected from Google when geocoding returns only Chennai", () => {
    expect(specificLocality({ locality: "Chennai", city: "Chennai" }, "Mylapore")).toBe("Mylapore");
  });

  it("uses the service area for a GPS or saved address with no locality", () => {
    expect(specificLocality({ locality: "", city: "Chennai", service_area_name: "Adyar" })).toBe("Adyar");
  });

  it("keeps a specific locality from geocoding", () => {
    expect(specificLocality({ locality: "T. Nagar", city: "Chennai" }, "Pondy Bazaar")).toBe("T. Nagar");
  });
});
