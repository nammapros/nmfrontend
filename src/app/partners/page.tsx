import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, Section } from "@/components/content-page";
import { SERVICE_CATEGORIES, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Partner with NammaPros",
  description: "How independent professionals work with NammaPros: who can join, verification, how leads work, fees and support.",
  alternates: { canonical: "/partners" },
};

const link = "font-semibold text-[#800020] underline";
const cell = "border border-[#EAE3DC] px-3 py-2 align-top";

/** Partner fees as set on the platform today (shown in the Partner app before any payment). */
const JOINING_FEE = "₹1,500";
const LEAD_CHARGE = "₹150";
const WALLET_RECHARGE = "₹6,000";

export default function PartnersPage() {
  return (
    <ContentPage eyebrow="For professionals" title="Partner with NammaPros"
      intro="NammaPros sends customer job requests to skilled, independent professionals in Chennai through the NMPRO Partner app.">
      <Section title="1. How the relationship works">
        <p>
          Partners are independent, self-employed service providers, not NammaPros employees. You choose when to go online and which job
          requests to accept. Your rights and duties are set out in the Vendor Partner Agreement you accept in the Partner app before you
          join, including our rules on behaviour, pricing, customer privacy and cancellations. Read the full{" "}
          <Link href="/partner-terms" className={link}>partner terms</Link>.
        </p>
      </Section>

      <Section title="2. What NammaPros provides: customer leads">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Customers book and pay through NammaPros at fixed package prices. We send each booking as a job request to approved partners who do that service in that area.</li>
          <li>The request shows the service, package, time slot and area before you accept. The first partner to accept gets the job.</li>
          <li>Once you accept, the app gives you the customer&apos;s contact and address, the job steps, and a way to collect payment.</li>
        </ul>
        <p>
          NammaPros does not currently provide training, tools, products or uniforms, and does not guarantee a minimum number of jobs.
        </p>
      </Section>

      <Section title="3. Who can join">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>At least 3 years of experience in one or more of these services: {SERVICE_CATEGORIES.join(", ")}.</li>
          <li>Working in Chennai.</li>
          <li>Aadhaar card, PAN card, an address proof and a smartphone to take a live photo.</li>
        </ul>
      </Section>

      <Section title="4. Joining and verification">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Register in the NMPRO Partner app: your details, the services you do, your city, your documents and the agreement.</li>
          <li>Our team checks your identity (Aadhaar, PAN and live photo), your address proof and your experience (by phone, a skill check or references), usually within 48 hours.</li>
          <li>Once your documents are verified, you pay the joining fee in the app.</li>
          <li>We activate your account. After approval you add the areas you work in, and start receiving job requests.</li>
        </ol>
      </Section>

      <Section title="5. Fees">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-[#FBF8F5] text-left">
              <tr><th className={`${cell} font-bold`}>Fee</th><th className={`${cell} font-bold`}>Amount</th><th className={`${cell} font-bold`}>When</th></tr>
            </thead>
            <tbody>
              <tr><td className={cell}>Joining fee</td><td className={cell}>{JOINING_FEE}</td><td className={cell}>Once, only after your documents are verified</td></tr>
              <tr><td className={cell}>Lead charge</td><td className={cell}>{LEAD_CHARGE} per accepted job</td><td className={cell}>Taken from your prepaid wallet when you accept a job request</td></tr>
              <tr><td className={cell}>Wallet recharge</td><td className={cell}>{WALLET_RECHARGE} per recharge</td><td className={cell}>When you top up your prepaid wallet in the app</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          The app always shows the amount before you pay or accept. If a customer cancels or we cancel an accepted job, the lead charge for
          it is refunded to your wallet. Any change to fees will be shown in the app before it applies.
        </p>
      </Section>

      <Section title="6. Getting paid">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Where the customer pays at the visit, you collect the amount shown in the app by cash or UPI and record it in the app.</li>
          <li>Where the customer has prepaid online, NammaPros settles your share under the payout terms in the Vendor Partner Agreement.</li>
          <li>The Earnings screen shows what you collected by day, month or date range.</li>
        </ul>
      </Section>

      <Section title="7. Support for partners">
        <p>
          Call or WhatsApp <a href={`tel:${site.supportPhone}`} className={link}>{site.supportPhone}</a> or email{" "}
          <a href={`mailto:${site.supportEmail}`} className={link}>{site.supportEmail}</a> ({site.supportHours}).{" "}
          <Link href="/join-as-technician" className={link}>Apply to join</Link>.
        </p>
      </Section>
    </ContentPage>
  );
}
