import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, Section } from "@/components/content-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Service warranty",
  description: `NammaPros ${site.reworkDays}-day service warranty: free rework if the same problem returns, and how to claim it.`,
  alternates: { canonical: "/warranty" },
};

const link = "font-semibold text-[#800020] underline";

export default function WarrantyPage() {
  return (
    <ContentPage white eyebrow="Policies" title="Service warranty" updated={site.policyUpdated} version={site.policyVersion}
      effective={site.policyEffective}
      intro={`Every service booked through ${site.legalName} comes with a ${site.reworkDays}-day rework warranty.`}>
      <Section title="1. What is covered">
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>All services:</strong> if the same problem we worked on comes back within {site.reworkDays} days of the service date, we send a professional back to fix it with no labour or visit charge.</li>
          <li>For cleaning services, the warranty covers the areas and items in your package that were not cleaned as described; tell us within the same {site.reworkDays} days and we redo them free.</li>
          <li><strong>Spare parts:</strong> parts fitted during the service carry the manufacturer&apos;s or seller&apos;s warranty shown on your quotation or invoice. If a fitted part is faulty within that period, we help you claim it and refit it with no labour charge within the first {site.reworkDays} days.</li>
          <li>The {site.reworkDays} days start on the date the job is marked complete, shown on your invoice.</li>
        </ul>
      </Section>

      <Section title="2. What is not covered">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>A different fault from the one we worked on (we quote it separately, and you decide).</li>
          <li>Physical damage, misuse, power surges, water or pest damage after the service, or normal wear and tear.</li>
          <li>Work done on the same item by anyone else after our visit.</li>
          <li>Parts you supplied yourself, and consumables (such as filters or bulbs) unless stated on the invoice.</li>
        </ul>
        <p>None of this limits any warranty or right you have under law.</p>
      </Section>

      <Section title="3. How to claim">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Contact us from the booking in the app or on the website, or call <a href={`tel:${site.supportPhone}`} className={link}>{site.supportPhone}</a> / email{" "}
            <a href={`mailto:${site.supportEmail}`} className={link}>{site.supportEmail}</a>, with your booking ID and what has gone wrong (photos or a short video help).</li>
          <li>We acknowledge within {site.ackHours} hours and confirm whether it is covered within {site.decisionDays} business days, telling you why if it is not.</li>
          <li>For covered claims we book a rework visit at the earliest slot that suits you.</li>
          <li>If the problem cannot be fixed under warranty, we offer a fair resolution, such as a refund of the labour charge for that job.</li>
        </ol>
      </Section>

      <Section title="4. Related policies">
        <p>
          See our <Link href="/cancellation-policy" className={link}>cancellation &amp; refund policy</Link> and{" "}
          <Link href="/terms" className={link}>terms of service</Link>.
        </p>
      </Section>
    </ContentPage>
  );
}
