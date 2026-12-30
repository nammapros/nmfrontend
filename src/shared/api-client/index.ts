import type { ApiErrorBody, AvailabilityResponse, BlogPost, CatalogResponse, FaqItem, LandingPage, PublicReview, SeoLandingPage, Service, ServiceCategory, ServiceabilityRequest } from "@nammapros/types";

export class ApiError extends Error {
  constructor(message: string, public readonly status: number, public readonly code: string) { super(message); }
}

export function createApiClient(baseUrl: string, timeoutMs = 6000) {
  const origin = baseUrl.replace(/\/$/, "");
  async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const attempts = !init.method || init.method.toUpperCase() === "GET" ? 2 : 1;
    for (let attempt = 0; attempt < attempts; attempt += 1) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const response = await fetch(`${origin}/api/v1${path}`, { ...init, signal: controller.signal, ...((init as { next?: unknown }).next ? {} : { cache: init.cache ?? "no-store" }) });
        if (response.status === 429 && attempt + 1 < attempts) {
          await new Promise((resolve) => setTimeout(resolve, 2000));
          continue;
        }
        if (!response.ok) {
          const body = await response.json().catch(() => null) as ApiErrorBody | null;
          throw new ApiError(body?.error?.message ?? "The service is temporarily unavailable.", response.status, body?.error?.code ?? "API_ERROR");
        }
        return await response.json() as T;
      } catch (error) {
        if (error instanceof ApiError) throw error;
        if (controller.signal.aborted) throw new ApiError("The request timed out. Please try again.", 0, "TIMEOUT");
        throw new ApiError("We cannot reach the service right now.", 0, "NETWORK_ERROR");
      } finally { clearTimeout(timeout); }
      }
    throw new ApiError("The service is temporarily unavailable.", 429, "THROTTLED");
  }
  return {
    catalog: () => request<CatalogResponse>("/catalog/", { next: { revalidate: 300 } } as RequestInit),
    categoryDetail: (slug: string) => request<{ category: ServiceCategory; services: Service[] }>(`/service-categories/${encodeURIComponent(slug)}/`, { next: { revalidate: 300 } } as RequestInit),
    service: (slug: string) => request<CatalogResponse["services"][number]>(`/services/${encodeURIComponent(slug)}/`, { next: { revalidate: 300 } } as RequestInit),
    subServiceDetail: (categorySlug: string, serviceSlug: string) =>
      request<{ category: ServiceCategory; service: Service; related_services: Service[] }>(
        `/services/${encodeURIComponent(categorySlug)}/${encodeURIComponent(serviceSlug)}/`,
        { next: { revalidate: 300 } } as RequestInit,
      ),
    serviceReviews: (serviceIdOrSlug: string) =>
      request<{ average_rating: number | null; review_count: number; rating_breakdown?: Record<string, number>; results: PublicReview[] }>(
        `/services/${encodeURIComponent(serviceIdOrSlug)}/reviews/`,
        { next: { revalidate: 300 } } as RequestInit,
      ),
    publicReviews: () =>
      request<{ average_rating: number | null; review_count: number; results: PublicReview[] }>("/reviews/", { next: { revalidate: 300 } } as RequestInit),
    serviceability: (body: ServiceabilityRequest) => request<{ supported: boolean; zone_id: string | null }>("/serviceability/check/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
    availability: (params: URLSearchParams) => request<AvailabilityResponse>(`/availability/?${params}`),
    blogPosts: () => request<{ results: BlogPost[] }>("/blog-posts/", { next: { revalidate: 300 } } as RequestInit),
    blogPost: (slug: string) => request<BlogPost>(`/blog-posts/${encodeURIComponent(slug)}/`, { cache: "no-store" }),
    faqs: (params?: { service_id?: string; category_id?: string }) =>
      request<{ results: FaqItem[] }>(`/faqs/${params ? `?${new URLSearchParams(params as Record<string, string>)}` : ""}`, { next: { revalidate: 300 } } as RequestInit),
    seoPages: () => request<{ results: SeoLandingPage[] }>("/seo-pages/", { next: { revalidate: 300 } } as RequestInit),
    seoPage: (slug: string) => request<SeoLandingPage>(`/seo-pages/${encodeURIComponent(slug)}/`, { next: { revalidate: 300 } } as RequestInit),
    landingPages: () => request<{ slugs: string[]; locality_paths?: string[] }>("/landing-pages/", { next: { revalidate: 3600 } } as RequestInit),
    landingPage: (slug: string) => request<LandingPage>(`/landing-pages/${encodeURIComponent(slug)}/`, { next: { revalidate: 300 } } as RequestInit),
    popularServices: (limit = 4) => request<{ services: Service[] }>(`/services/?popular=true&limit=${limit}`, { next: { revalidate: 300 } } as RequestInit),
  };
}
