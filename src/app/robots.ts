import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const origin = site.url.replace(/\/+$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/book",
          "/account",
          "/bookings",
          "/bookings/*",
          "/checkout",
          "/payments",
          "/finance",
          "/search",
          "/api/*",
          "/_next/*",
        ],
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
