type LocationLabelInput = {
  locality?: string | null;
  city?: string | null;
  service_area_name?: string | null;
  formatted_address?: string | null;
};

export function specificLocality(location: LocationLabelInput, selectedName = ""): string {
  const city = location.city?.trim() || "";
  for (const name of [location.locality, selectedName, location.service_area_name]) {
    const value = name?.trim() || "";
    if (value && value.toLocaleLowerCase() !== city.toLocaleLowerCase()) return value;
  }
  const firstAddressPart = location.formatted_address?.split(",")[0]?.trim() || "";
  if (firstAddressPart && firstAddressPart.toLocaleLowerCase() !== city.toLocaleLowerCase()) {
    return firstAddressPart;
  }
  return location.locality?.trim() || city;
}
