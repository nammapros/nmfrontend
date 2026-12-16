import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, Section } from "@/components/content-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms that apply when you book home services through NammaPros.",
  alternates: { canonical: "/terms" },
};

const link = "font-semibold text-[#800020] underline";

export default function TermsPage() {
  return (
    <ContentPage white eyebrow="Policies" title="Terms of service" updated={site.policyUpdated} version={site.policyVersion}
      effective={site.policyEffective}
      intro={<>These terms apply when you use the {site.legalName} website or app to book a service. {site.operator}</>}>
      <Section title="1. Our role">
        <p>
          {site.legalName} runs an online platform. We list services and prices, take bookings and payments, assign a professional, and
          handle support, refunds and complaints. The work is done by independent, self-employed professionals (&quot;partners&quot;) who
          accept jobs through our Partner app; they are not our employees. We check each partner before they can take jobs (see{" "}
          <Link href="/about" className={link}>how we check professionals</Link>) and we remain responsible to you for the booking as
          described in these terms.
        </p>
      </Section>

      <Section title="2. Your account">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>You sign in with a one-time code sent to your phone. Never share the code. You are responsible for bookings made from your account.</li>
          <li><strong>Unauthorised use:</strong> if you think someone else used your account, contact us at once. We will block further use, review the bookings and help you sign in again.</li>
          <li><strong>Misuse and fraud:</strong> we may cancel bookings or suspend an account used for fake bookings, abuse of offers or referral codes, payment fraud, or abuse of our partners or staff. We tell you why and you can reply before a final decision.</li>
          <li><strong>Termination:</strong> after a serious or repeated breach, we may close the account. Amounts we owe you are still refunded.</li>
          <li><strong>Deleting your account:</strong> you can do this any time, as explained in our <Link href="/privacy-policy" className={link}>privacy policy</Link>.</li>
        </ul>
      </Section>

      <Section title="3. Bookings and prices">
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Package price:</strong> the price at checkout is for the package shown, in your area. Each package lists what is included and not included.</li>
          <li><strong>Taxes:</strong> any tax or fee is shown in the bill before you pay. Your invoice shows the final breakdown.</li>
          <li><strong>Inspection services:</strong> you pay the inspection amount shown. Any repair is quoted after inspection.</li>
          <li><strong>Extra work and spare parts:</strong> charged only after you approve the partner&apos;s itemised quotation (labour and each part) in the app. If you decline, you pay only for the booked service or inspection. Partners may not ask for any charge you have not approved.</li>
          <li><strong>Final invoice:</strong> available in the app and on the website after the service, listing the package, approved extras, parts, taxes and payments.</li>
          <li><strong>Offers and referral codes:</strong> follow the rules shown with each code; one code per booking; no cash value.</li>
        </ul>
      </Section>

      <Section title="4. Payments">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Pay online through our payment partner Razorpay, or at the visit by cash or UPI where the service allows it. We never ask for your card number, OTP or UPI PIN by phone or WhatsApp.</li>
          <li><strong>Failed payment:</strong> if money left your account but the booking is not confirmed, do not pay again. The payment is either matched to your booking or reversed to you by Razorpay or your bank, usually within 5–7 business days. Contact us with the payment reference if it is not.</li>
          <li><strong>Duplicate payment:</strong> if you are charged twice for the same booking, we refund the extra payment in full. Refunds are initiated within {site.refundInitiationDays} business days of our confirming it.</li>
          <li><strong>Disputes:</strong> raise any payment problem with support or the grievance officer. We acknowledge within {site.ackHours} hours and decide within {site.decisionDays} business days.</li>
        </ul>
      </Section>

      <Section title="5. What our partners must do">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Arrive within the booked slot, or tell you and us in advance if they are delayed.</li>
          <li>Behave professionally and respectfully, and carry their identity in the app.</li>
          <li>Keep your details private and use them only for your booking.</li>
          <li>Charge nothing beyond the booked price and the extras you approve in the app.</li>
          <li>Work safely, follow the service&apos;s safety practices, and refuse work that is unsafe.</li>
          <li>Take reasonable care of your home and belongings, and report any damage straight away.</li>
        </ul>
        <p>Report any partner who breaks these rules to support; we investigate and may suspend or remove them.</p>
      </Section>

      <Section title="6. What we ask of you">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Be available at the address during the slot and share the start code when work begins.</li>
          <li>Provide safe access, water and electricity where the service needs them.</li>
          <li>Treat partners with respect. Partners may decline work that is unsafe or outside the booked service.</li>
        </ul>
      </Section>

      <Section title="7. Cancellations, refunds and rework">
        <p>In short (full details in our <Link href="/cancellation-policy" className={link}>cancellation &amp; refund policy</Link>):</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>There is currently no cancellation, travel or rescheduling charge. If that changes, the charge will be shown before you book and will apply only to bookings made after the change.</li>
          <li>If we or the partner cancel, or the partner does not arrive, you can pick another slot or get a full refund.</li>
          <li>Refund decisions within {site.decisionDays} business days; approved refunds are initiated within {site.refundInitiationDays} business days.</li>
          <li>Work is covered by our <Link href="/warranty" className={link}>{site.reworkDays}-day service warranty</Link>.</li>
        </ul>
      </Section>

      <Section title="8. Reviews">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Only customers with a completed booking can review it. Reviews must be honest and about that booking. We show your first name and last initial only.</li>
          <li>Fake reviews are not allowed: reviews written for payment or reward, by the partner or their contacts, or about a service you did not receive.</li>
          <li>We may hide a review that is abusive, shares personal information, is unrelated to the service or is fake. We do not remove a review only because it is negative.</li>
          <li><strong>Disputes:</strong> a customer or partner can report a review from the app or by contacting support. We review it within {site.decisionDays} business days, may ask both sides for details, and tell them the outcome and reason.</li>
        </ul>
      </Section>

      <Section title="9. Problems, damage and liability">
        <p>
          If something goes wrong, including damage to your property, report it as soon as reasonably possible through{" "}
          <Link href="/support" className={link}>support</Link> or <a href={`mailto:${site.supportEmail}`} className={link}>{site.supportEmail}</a>{" "}
          with your booking ID and photos. Reporting early, ideally within 48 hours, helps us inspect and fix it, but we will still review a
          later report. We acknowledge within {site.ackHours} hours, decide within {site.decisionDays} business days and aim to resolve it
          within {site.resolutionDays} days, through rework, repair, a refund or compensation as appropriate.
        </p>
        <p>
          We are responsible for loss or damage caused by our own or a partner&apos;s negligence or failure to provide the service as
          described. We are not responsible for faults that already existed in an appliance, normal wear and tear, or damage caused by misuse
          or by someone else&apos;s work. Nothing in these terms limits or excludes any right you have, or any liability we have, under the
          Consumer Protection Act, 2019 or other law that cannot be limited or excluded.
        </p>
      </Section>

      <Section title="10. Changes, governing law and disputes">
        <p>
          We may update these terms; the version and date at the top of this page show which terms apply, and a booking follows the terms in
          force when it was placed. These terms are governed by the laws of India. Subject to your rights below, courts in {site.legalCity},
          Tamil Nadu have jurisdiction. This does not affect your right to file a complaint before any consumer commission with jurisdiction
          under the Consumer Protection Act, 2019, including where you live, or to contact the National Consumer Helpline (1915).
        </p>
      </Section>

      <Section title="11. Contact">
        <p>
          Customer care: <a href={`tel:${site.supportPhone}`} className={link}>{site.supportPhone}</a> ·{" "}
          <a href={`mailto:${site.supportEmail}`} className={link}>{site.supportEmail}</a> ({site.supportHours}). Grievance officer:{" "}
          {site.grievanceOfficer}, {site.grievanceEmail}. Address: {site.legalAddress}.
        </p>
      </Section>
    </ContentPage>
  );
}
