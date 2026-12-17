import Link from "next/link";
import { Brand } from "./brand";

export function Footer() {
  return (
    <footer className="bg-[#1C1614] text-[#D6CEC6]">
      <div className="container grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <div className="inline-flex">
            <Brand variant="dark" compact />
          </div>
          <p className="text-xs leading-relaxed text-[#A89F96]">
            Home services across Tamil Nadu, starting in Chennai. Verified professionals, upfront pricing, and a 30-day rework guarantee.
          </p>
          <div className="flex items-center gap-3 pt-1" aria-label="Social media links">
            <a
              href="https://www.instagram.com/nammapros"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NammaPros on Instagram"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-white/5 text-white transition hover:border-[#800020] hover:bg-[#800020]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61596482846172"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NammaPros on Facebook"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-white/5 text-white transition hover:border-[#800020] hover:bg-[#800020]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://youtube.com/@nammapros?si=v4mCm0_YiIuauxcA"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NammaPros on YouTube"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-white/5 text-white transition hover:border-[#800020] hover:bg-[#800020]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3v6Z" />
              </svg>
            </a>
          </div>
        </div>

        <nav aria-label="Popular services" className="flex flex-col gap-2 text-xs">
          <b className="mb-1 text-white">Services</b>
          <Link href="/ac-service-chennai" className="text-white hover:underline underline-offset-2">AC Service in Chennai</Link>
          <Link href="/services?city=chennai&category=water-tank-cleaning" className="text-white hover:underline underline-offset-2">Water Tank Cleaning</Link>
          <Link href="/services?city=chennai&category=washing-machine" className="text-white hover:underline underline-offset-2">Washing Machine Repair</Link>
          <Link href="/#categories" className="text-white hover:underline underline-offset-2">All categories</Link>
        </nav>

        <div className="flex flex-col gap-2 text-xs">
          <b className="mb-1 text-white">Company</b>
          <Link href="/about" className="text-white hover:underline underline-offset-2">About us</Link>
          <Link href="/areas" className="text-white hover:underline underline-offset-2">Service areas</Link>
          <Link href="/blog" className="text-white hover:underline underline-offset-2">Home care guides</Link>
          <Link href="/join-as-technician" className="text-white hover:underline underline-offset-2">Join as a pro</Link>
          <Link href="/partners" className="text-white hover:underline underline-offset-2">Partner information</Link>
        </div>

        <div className="flex flex-col gap-2 text-xs">
          <b className="mb-1 text-white">Help</b>
          <Link href="/support" className="text-white hover:underline underline-offset-2">Help &amp; support</Link>
          <Link href="/faq" className="text-white hover:underline underline-offset-2">FAQs</Link>
          <Link href="/bookings" className="text-white hover:underline underline-offset-2">My bookings</Link>
          <Link href="/cancellation-policy" className="text-white hover:underline underline-offset-2">Cancellation &amp; refunds</Link>
          <Link href="/warranty" className="text-white hover:underline underline-offset-2">Service warranty</Link>
          <Link href="/terms" className="text-white hover:underline underline-offset-2">Terms of service</Link>
          <Link href="/partner-terms" className="text-white hover:underline underline-offset-2">Partner terms</Link>
          <Link href="/privacy-policy" className="text-white hover:underline underline-offset-2">Privacy policy</Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-wrap items-center justify-between gap-2 py-4 text-[11px] text-[#8C8278]">
          <span>© {new Date().getFullYear()} NammaPros. Prices shown are inclusive of visit charges unless stated.</span>
          <span>Namma area, namma pros · Chennai &amp; Tamil Nadu</span>
        </div>
      </div>
    </footer>
  );
}
