# NammaPros SEO indexing audit — 18 December 2026

## Sources and scope

- Live `https://nammapros.com/sitemap.xml` before the change: 3,683 unique URLs.
- User-provided Search Console Valid export: 355 indexed URLs.
- User-provided Search Console Duplicate without user-selected canonical export: 3,304 affected pages; the exported table contains the first 1,000 URLs, including 991 locality URLs and 9 service query URLs.
- Other Search Console issue totals provided by the owner: 34 discovered but not indexed, 3 crawled but not indexed, 19 excluded by noindex, 3 blocked by robots.txt, and 1 redirect. Individual URL exports for those issues are deferred by the owner.
- `2026-12-18-transition-crawl-sample.csv`: 2,625 of the 3,683 old sitemap URLs, fetched while the first frontend rollout was taking place. It contains both old and new page responses. The run was stopped after the production API began rate-limiting the crawl; 63 requests had transport errors and 1 returned 401. These are not evidence that the corresponding pages normally fail.
- `2026-12-18-throttled-crawl-sample.csv`: 108 URLs from the new sitemap. During the API throttle, 50 returned 500 and 6 returned 404; the sampled URLs returned 200 when rechecked after the crawl stopped. This is a reliability finding, not a list of permanently invalid pages.
- `2026-12-18-final-sitemap-audit.csv`: complete low-rate GET crawl of all 351 final sitemap URLs after the API throttle change.

## Findings

1. Generated locality pages accounted for almost all of the supplied duplicate examples. The old sitemap listed 3,312 service-locality combinations. Most had self-canonicals even though their main visible service catalogue was shared with the city page.
2. The root layout supplied a homepage canonical and `index, follow` to routes without their own metadata. Missing routes could therefore have both homepage canonical/index directives and an injected noindex directive.
3. The root loading boundary started HTML streaming before route validation completed. Missing routes and old aliases could return HTTP 200 rather than 404 or 308. In the transition crawl, 1,854 of 2,625 responses lacked an H1 in initial HTML; the crawler's high request rate also caused transport errors, so this is not a clean prechange rate.
4. The old sitemap gave many URLs a new `lastmod` timestamp on every request, regardless of whether content changed. It also contained redirecting city aliases, including `/mosquito-net-chennai` and `/sofa-repair-chennai`.
5. The old sitemap was assembled from four API requests for every uncached request. During the broad crawl, API 429 throttling caused temporary sitemap 500 responses. The site and API returned 200 again after the crawl stopped.
6. `www.nammapros.com` currently has no DNS record (public DNS returns NXDOMAIN), so an HTTPS www-to-apex redirect cannot work until its DNS and hosting domain mapping are restored.
7. The API's shared anonymous limit was 120 requests per minute per source IP. Many server-rendered pages call public read endpoints from the same frontend server IP, so crawler bursts could exhaust that limit. A static landing-page fallback also converted some temporary API failures into 404 responses.

## Changes

- Preserve the 13 locality URLs shown as indexed in the Valid export. A new locality page can also qualify when it has published, substantial editorial content and matching service coverage.
- Generated locality pages remain accessible for bookings but canonicalize to their city service page unless they qualify independently. The sitemap excludes those duplicate locality URLs.
- Exclude inactive categories and redirecting static city aliases from the sitemap. Deduplicate entries and omit `lastmod` when no reliable modification date is available.
- Remove inherited homepage canonical and site-wide robots directives. Route-specific directives remain.
- Remove the site-wide loading boundary so valid pages deliver their H1 in initial HTML and missing/redirecting routes get truthful HTTP statuses. The loaded page design is unchanged.
- Cache successful sitemap generation in each server instance for one hour and retry once after a brief API failure. Existing cached entries remain available if regeneration fails.
- Use a last-known-good 351-URL sitemap snapshot for up to one minute if a cold instance cannot reach the API. Retry a throttled GET once. The backend gives public read endpoints a separate 1,200-per-minute limit; auth, OTP, booking, and payment throttles remain unchanged.
- Propagate temporary API failures from static landing-page fallback rather than mislabeling those pages as permanently missing.

## Local verification

- Frontend production build and TypeScript check passed.
- Final local sitemap contained 351 unique URLs, including all 13 preserved indexed locality pages. It excludes static pages whose category is now inactive.
- Of the 355 URLs in the indexed export, 31 do not appear verbatim in the final sitemap: 14 now-inactive bathroom pages, 12 city aliases that redirect, 3 service query variants canonicalized to category pages, the sitemap URL itself, and a homepage trailing-slash variant. No indexed locality URL was removed.
- A second local sitemap request was served from the in-process cache in 0.03 seconds after the first request took 2.64 seconds.
- With the local API deliberately unavailable, the sitemap returned 200 with 351 URLs from the fallback snapshot.
- Local examples: unknown locality and invalid category returned 404; `/mosquito-net-chennai` returned 308; valid locality page returned 200 with an H1 in initial HTML.
- `/ac-service-chennai/ambattur-industrial-estate` canonicalized to `/ac-service-chennai`; indexed `/ac-service-chennai/madras-university` remained self-canonical.
- Backend catalogue and foundation tests: 28 passed; `makemigrations --check --dry-run` reported no changes. Frontend SEO/retry tests: 4 passed.

## Production verification after the reliability release

- Firebase App Hosting rollout `rollout-2026-12-18-003` succeeded. The API deploy workflow for commit `7dad9c0` succeeded on Cloud Run revision `nammapros-api-production-00073-lkq`.
- The live sitemap returned 200 with 351 unique URLs. A generated Ambattur Industrial Estate AC page pointed its canonical to `/ac-service-chennai`; the previously indexed Madras University AC page remained self-canonical. An unknown locality returned 404 and an old city alias returned 308.
- The full final sitemap crawl found 351/351 HTTP 200 responses, 0 request errors, 0 missing titles, descriptions, canonicals or H1s, 0 canonical mismatches, 0 noindex directives, and 0 multiple H1s.
- No API 429 responses were observed on revision `nammapros-api-production-00073-lkq` during the final crawl.

## Remaining follow-up

- Search Console exclusion totals and Google-selected canonicals can lag a deployment. Review them after recrawling; indexing decisions remain Google's.
- The owner deferred individual investigation of the 34 discovered, 3 crawled, 19 noindex, and 3 robots-blocked URLs until their URL exports are available.
- Restore the `www.nammapros.com` DNS record and configure a hosting redirect to the apex domain when domain-management access is available.
- Continue monitoring API throttling and sitemap errors. Avoid a high-concurrency crawl against production.
- The read-only audit utility is `scripts/audit_seo.py` (Python `requests` and `beautifulsoup4`); its default is two concurrent requests and it can resume an existing CSV output.
