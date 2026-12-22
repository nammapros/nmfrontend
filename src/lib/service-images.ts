export interface ServiceImageFields {
  name?: string;
  main_image?: string | null;
  banner_image?: string | null;
  cover_image?: string | null;
  landing_thumbnail?: string | null;
  list_image?: string | null;
  popup_cover_image?: string | null;
  popup_content_image?: string | null;
}

const API_ORIGIN = (
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  process.env.API_BASE_URL ??
  "http://127.0.0.1:8000"
).replace(/\/$/, "");

export function resolveUploadedMediaUrl(src: string | null | undefined): string | null {
  const clean = src?.trim();
  if (!clean) return null;
  if (clean.startsWith("http://") || clean.startsWith("https://")) {
    return clean;
  }
  if (clean.startsWith("/images/")) {
    return clean;
  }
  if (clean.startsWith("/")) {
    return `${API_ORIGIN}${clean}`;
  }
  return `${API_ORIGIN}/${clean}`;
}

/** Deliver uploaded Cloudinary images at the width the browser actually needs. */
export function cloudinaryImageUrl(src: string, width: number): string {
  try {
    const url = new URL(src);
    if (url.protocol !== "https:" || url.hostname !== "res.cloudinary.com" || !url.pathname.includes("/image/upload/")) {
      return src;
    }
    const safeWidth = Math.max(1, Math.round(width));
    url.pathname = url.pathname.replace(
      "/image/upload/",
      `/image/upload/c_limit,w_${safeWidth}/f_auto/q_auto/`,
    );
    return url.toString();
  } catch {
    return src;
  }
}

export function isCloudinaryImage(src: string): boolean {
  try {
    const url = new URL(src);
    return url.protocol === "https:" && url.hostname === "res.cloudinary.com" && url.pathname.includes("/image/upload/");
  } catch {
    return false;
  }
}

export function cloudinaryImageSrcSet(src: string, widths: number[]): string {
  return widths.map((width) => `${cloudinaryImageUrl(src, width)} ${width}w`).join(", ");
}

export function serviceBannerImage(service: ServiceImageFields): string | null {
  return resolveUploadedMediaUrl(service.banner_image || service.landing_thumbnail);
}

export function serviceMainImage(service: ServiceImageFields): string | null {
  return resolveUploadedMediaUrl(service.main_image || service.cover_image);
}

export function serviceHeroImage(service: ServiceImageFields): string | null {
  return resolveUploadedMediaUrl(service.banner_image || service.landing_thumbnail || service.main_image || service.cover_image);
}

export function serviceListImage(service: ServiceImageFields): string | null {
  return resolveUploadedMediaUrl(service.list_image || service.cover_image || service.main_image);
}

export function servicePopupCoverImage(service: ServiceImageFields): string | null {
  return resolveUploadedMediaUrl(
    service.popup_cover_image || service.cover_image || service.main_image || service.landing_thumbnail || service.banner_image
  );
}

export function servicePopupContentImage(service: ServiceImageFields): string | null {
  return resolveUploadedMediaUrl(service.popup_content_image || service.cover_image || service.main_image);
}

export function getCategoryVisualSrc(category: { image_url?: string | null }): string | null {
  return resolveUploadedMediaUrl(category.image_url);
}

export function getCategoryIconSrc(category: { icon_url?: string | null }): string | null {
  return resolveUploadedMediaUrl(category.icon_url);
}

export function getCategoryBannerSrc(category: { banner_image?: string | null }): string | null {
  return resolveUploadedMediaUrl(category.banner_image);
}
