import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, IndianRupee, MapPin, Wrench } from "lucide-react";
import { ContentPage, Section } from "@/components/content-page";
import { SERVICE_CATEGORIES, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About NammaPros",
  description: "NammaPros connects homes in Chennai with verified independent home-service professionals, with prices shown before you book.",
  alternates: { canonical: "/about" },
};

const link = "font-semibold text-[#800020] underline";


const promises = [
  { icon: BadgeCheck, title: "Checked professionals", body: "ID, live photo, address proof and work experience are checked before a professional can take jobs." },
  { icon: IndianRupee, title: "Price before you book", body: "Packages show what is included. Extra work or parts are charged only after you approve them." },
  { icon: Wrench, title: `${site.reworkDays}-day rework`, body: "If the same problem returns, we send a professional back at no labour cost." },
  { icon: MapPin, title: "Chennai first", body: "We serve Chennai today and add new areas step by step." },
];

export default function AboutPage() {
  return (
    <ContentPage eyebrow="Namma area, namma pros" title="About NammaPros"
      intro="NammaPros is a home-services platform. You book a service at a clear price, and we assign a checked independent professional near you to do the work.">
      <div className="grid gap-3 sm:grid-cols-2">
        {promises.map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-lg border border-[#EAE3DC] bg-white p-4">
            <Icon size={20} strokeWidth={1.75} className="text-[#800020]" aria-hidden="true" />
            <h2 className="mt-2 text-sm font-bold text-[#1C1917]">{title}</h2>
            <p className="mt-1 text-sm text-[#57534E]">{body}</p>
          </div>
        ))}
      </div>

      <Section title="Who does the work">
        <p>
          Services are carried out by independent, self-employed professionals (&quot;partners&quot;) who accept jobs through the NammaPros
          Partner app. They are not NammaPros employees. NammaPros runs the platform: it lists services and prices, takes bookings and
          payments, assigns a partner, and handles support, refunds and complaints.
        </p>
      </Section>

      <Section title="How we check professionals">
        <p>Before a professional can take jobs, our team checks:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Identity:</strong> Aadhaar card (front and back) and PAN card, matched against a live photo taken in the app.</li>
          <li><strong>Address:</strong> an address-proof document.</li>
          <li><strong>Experience:</strong> at least 3 years in the trade, confirmed by our team (by phone, a skill check or references).</li>
        </ul>
        <p>
          We do not currently carry out police or third-party background verification. Each service a professional offers is marked
          verified only after our team has checked it.
        </p>
      </Section>

      <Section title="Where we work and what you can book">
        <p>We currently serve <strong>Chennai</strong>, Tamil Nadu. Services you can book:</p>
        <ul className="grid list-disc gap-x-6 gap-y-1 pl-5 sm:grid-cols-2">
          {SERVICE_CATEGORIES.map((name) => <li key={name}>{name}</li>)}
        </ul>
        <p>
          To check your area, see our <Link href="/areas" className={link}>service areas</Link> or enter your PIN code when you book: the
          website and app show whether we serve that address and which services are available there before you pay.
        </p>
      </Section>

      <Section title="How booking works">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Choose a service and see the price.</li>
          <li>Pick a time slot and confirm with a one-time code.</li>
          <li>Follow your professional, approve any extra work in the app, and pay the way that suits you.</li>
        </ol>
      </Section>

      <Section title="Customer support and complaints">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Phone and WhatsApp: <a href={`tel:${site.supportPhone}`} className={link}>{site.supportPhone}</a> ({site.supportHours})</li>
          <li>Email: <a href={`mailto:${site.supportEmail}`} className={link}>{site.supportEmail}</a></li>
          <li>Online: <Link href="/support" className={link}>Help &amp; support</Link>, or Help in the app.</li>
        </ul>
        <p>
          To raise a complaint, give your booking ID and what went wrong (photos help). We acknowledge it within {site.ackHours} hours,
          tell you our decision within {site.decisionDays} business days and aim to resolve it within {site.resolutionDays} days. If you are
          not satisfied, write to our grievance officer, {site.grievanceOfficer}, at{" "}
          <a href={`mailto:${site.grievanceEmail}`} className={link}>{site.grievanceEmail}</a>. You can also approach the consumer
          commission or the National Consumer Helpline (1915) at any time.
        </p>
      </Section>

      <Section title="Work with us">
        <p>
          Skilled technician? Read <Link href="/partners" className={link}>how partnering with NammaPros works</Link>, or{" "}
          <Link href="/join-as-technician" className={link}>apply to join</Link>.
        </p>
      </Section>

      <Section title="Business details">
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Name:</strong> {site.legalName}</li>
          <li><strong>Who runs it:</strong> {site.operator}</li>
          <li><strong>Registration:</strong> {site.registration}</li>
          <li><strong>Address:</strong> {site.legalAddress}</li>
          <li><strong>Phone:</strong> {site.supportPhone} · <strong>Email:</strong> {site.supportEmail}</li>
          <li><strong>Website:</strong> <a href={site.url} className={link}>{site.url.replace(/^https?:\/\//, "")}</a></li>
        </ul>
      </Section>
    </ContentPage>
  );
}
