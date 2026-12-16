import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, Section } from "@/components/content-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What personal data NammaPros collects, why, who we share it with, how long we keep it, and your rights.",
  alternates: { canonical: "/privacy-policy" },
};

const link = "font-semibold text-[#800020] underline";
const cell = "border border-[#EAE3DC] px-3 py-2 align-top";
const KYC_REJECTED_DAYS = process.env.NEXT_PUBLIC_KYC_RETENTION_REJECTED_DAYS ?? "90";
const KYC_LEFT_DAYS = process.env.NEXT_PUBLIC_KYC_RETENTION_OFFBOARDED_DAYS ?? "365";

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead className="bg-[#FBF8F5] text-left">
          <tr>{head.map((h) => <th key={h} className={`${cell} font-bold`}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={cell}>{c}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <ContentPage white eyebrow="Policies" title="Privacy policy" updated={site.policyUpdated} version={site.policyVersion}
      effective={site.policyEffective}
      intro={<>This policy explains how {site.legalName} handles your personal data when you use our website, the NammaPros app or the
        NammaPros Partner app. It follows India&apos;s Digital Personal Data Protection Act, 2023.</>}>
      <Section title="1. Who we are">
        <p>{site.operator} Address: {site.legalAddress}. Contact: <a href={`mailto:${site.supportEmail}`} className={link}>{site.supportEmail}</a>,{" "}
          <a href={`tel:${site.supportPhone}`} className={link}>{site.supportPhone}</a>.</p>
      </Section>

      <Section title="2. What we collect">
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Account:</strong> your phone number and, if you add them, your name and email.</li>
          <li><strong>Bookings:</strong> service addresses (and a map pin if you pick one), time slots, problem descriptions, photos you upload, quotations you approve and reviews.</li>
          <li><strong>Location:</strong> see section 3.</li>
          <li><strong>Payments:</strong> payment status, amounts and references from our payment partner. We never see or store card numbers, CVVs or UPI PINs.</li>
          <li><strong>Device and security data:</strong> app version, device type, IP address and sign-in records, used to keep accounts safe.</li>
          <li><strong>Website analytics:</strong> pages visited and general usage on our website, through Google Analytics (loaded by Google Tag Manager). This is not used inside our apps. We do not use the Meta (Facebook) Pixel.</li>
          <li><strong>Partners only:</strong> KYC documents (Aadhaar, PAN, address proof, live photo, optional bank passbook), experience, services and work areas, and job collections.</li>
        </ul>
      </Section>

      <Section title="3. Location">
        <Table head={["", "Your location (customers)", "Professional's location during a visit"]} rows={[
          ["When it starts", "Only when you tap “use my location” in the app to fill in or check an address.", "When the professional taps “Start travel” for your booking."],
          ["Who can see it", "NammaPros systems, to match your address to a service area.", "You (for your booking only) and NammaPros support."],
          ["When it stops", "Straight away: it is read once, not tracked in the background.", "When the professional arrives or the job moves on. Updates older than 10 minutes are not shown."],
          ["How long it is kept", "Only the address or map pin you save. It stays until you delete the address or your account.", "Only the latest position is kept, and it is erased when the trip ends. No route history is stored."],
          ["If you say no", "Type your address and PIN code instead. Everything else works.", "Partners can still work; the customer sees the job status without a map."],
        ]} />
        <p>Partners: the Partner app may also read your location once while you register, to match you with nearby jobs. It is saved with your application.</p>
      </Section>

      <Section title="4. Why we use it">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>To take, schedule and complete bookings and send updates (SMS, WhatsApp, email or app notifications, as you choose).</li>
          <li>To process payments, refunds and invoices, and meet tax and legal obligations.</li>
          <li>To check and approve partners, and send them jobs in their areas.</li>
          <li>To keep the service safe, prevent fraud and resolve complaints.</li>
          <li>To understand how the website is used and improve it.</li>
        </ul>
      </Section>

      <Section title="5. Who we share it with">
        <p>The partner assigned to your booking sees your name, phone number and address for that visit only. We do not sell your personal data. Our service providers process data only on our instructions:</p>
        <Table head={["Provider", "What is shared", "Why"]} rows={[
          ["Razorpay (payments)", "Amount, booking reference, your phone and email. Card and UPI details go directly to Razorpay, not to us.", "To take payments and refunds"],
          ["Google Firebase", "Your phone number", "To send and check sign-in codes"],
          ["MSG91 (SMS / WhatsApp)", "Your phone number and the message about your booking", "Booking updates and codes"],
          ["Expo push service", "Your device's push token and the notification text", "App notifications"],
          ["Google Maps", "The address or map position you enter", "To find and check addresses"],
          ["Google Cloud, Neon, Cloudinary (hosting, database, images)", "All data we hold, stored on their servers", "To run the website and apps"],
          ["Google Analytics (website only)", "Pages visited, device and approximate location (from IP)", "Website usage statistics"],
        ]} />
        <p>
          Our hosting and database servers may be outside India (for example in Singapore). We only use providers who protect data with
          encryption and access controls. We may also share data when the law requires it, for example with tax authorities or the police
          under a lawful order.
        </p>
      </Section>

      <Section title="6. How long we keep it">
        <Table head={["Data", "How long", "Why"]} rows={[
          ["Account (phone, name, email), saved addresses", "Until you delete your account", "To run your account"],
          ["Bookings, payments, invoices, refunds", "As long as tax and accounting law requires (GST and income-tax rules, currently up to 8 years). After account deletion they are kept without your name, phone or address.", "Legal and tax obligations, disputes"],
          ["Problem descriptions, photos and reviews for a booking", "With the booking record; on account deletion your review text is removed and the review hidden", "Service record and complaints"],
          ["Professional's live location", "Erased when the trip ends", "Arrival tracking only"],
          ["Sign-in codes and security records", "Codes expire within minutes; security records only as long as needed to prevent fraud and resolve disputes", "Account security"],
          ["Partner KYC documents", `Deleted ${KYC_REJECTED_DAYS} days after an application is rejected, and ${KYC_LEFT_DAYS} days after a partner leaves`, "Verification and legal checks"],
          ["Website analytics", "As set in our Google Analytics account (Google keeps such data for at most 14 months)", "Usage statistics"],
        ]} />
      </Section>

      <Section title="7. Deleting your account">
        <p>
          Request deletion from your <Link href="/account" className={link}>account page</Link>, from the app, or by email. We acknowledge
          the request within {site.ackHours} hours and complete it within 30 days (see our <Link href="/delete-account" className={link}>account deletion page</Link>).
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Deleted:</strong> your name, phone number, email, saved address details and map pins, message preferences, device tokens and (for partners) KYC files and profile details.</li>
          <li><strong>Kept, without your identity:</strong> booking, payment, invoice and refund records that tax and accounting law requires us to keep. Your reviews are hidden.</li>
          <li><strong>Open bookings:</strong> deletion waits until any open booking or assigned job is finished or cancelled.</li>
        </ul>
      </Section>

      <Section title="8. How we protect your data">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>All traffic uses encrypted HTTPS connections. Data is stored with our cloud providers&apos; encryption at rest.</li>
          <li>Sign-in uses one-time codes; staff accounts use passwords that lock after repeated wrong attempts. Staff see only what their role needs.</li>
          <li>Partner KYC documents are kept in private storage, opened only by authorised staff through short-lived links, and deleted on the schedule above.</li>
          <li>Secrets such as payment keys are kept in a secure secrets store, not in our code.</li>
          <li><strong>If a data breach happens</strong>, we will contain it, inform the Data Protection Board of India and the people affected as the law requires, tell you what happened and what you can do, and fix the cause.</li>
        </ul>
      </Section>

      <Section title="9. Your rights and how to use them">
        <p>You can ask to see or download your data, correct it, delete it, withdraw consent, or nominate someone to act for you. To make a request:</p>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Use your <Link href="/account" className={link}>account page</Link> (download or delete), or email{" "}
            <a href={`mailto:${site.grievanceEmail}`} className={link}>{site.grievanceEmail}</a> from your registered details with your phone number and request.</li>
          <li>We may ask you to confirm your identity with a code sent to your registered phone.</li>
          <li>We acknowledge within {site.ackHours} hours and respond within {site.decisionDays} business days (deletion: within 30 days).</li>
          <li>If you are not satisfied, write to our grievance officer (below). If the issue is still not resolved, you may complain to the Data Protection Board of India.</li>
        </ol>
        <p>Withdrawing consent does not affect processing already done, and we may still keep records the law requires.</p>
      </Section>

      <Section title="10. Grievance officer">
        <p>
          {site.grievanceOfficer}, {site.legalName}, {site.legalAddress}. Email{" "}
          <a href={`mailto:${site.grievanceEmail}`} className={link}>{site.grievanceEmail}</a>, phone{" "}
          <a href={`tel:${site.supportPhone}`} className={link}>{site.supportPhone}</a> ({site.supportHours}). This is the same customer care
          number used on all our pages.
        </p>
      </Section>

      <Section title="11. Changes to this policy">
        <p>We will show the new version and date at the top of this page, and tell you in the app or by message before important changes apply.</p>
      </Section>
    </ContentPage>
  );
}
