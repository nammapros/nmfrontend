import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, Section } from "@/components/content-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cancellation & refund policy",
  description: "How to reschedule or cancel a NammaPros booking, the charges (currently none), refund timelines, no-shows and complaints.",
  alternates: { canonical: "/cancellation-policy" },
};

const link = "font-semibold text-[#800020] underline";
const cell = "border border-[#EAE3DC] px-3 py-2 align-top";

/** Cancellation windows (hours before the slot) used by the app and server. */
const FREE_HOURS = 8;
const LATE_HOURS = 3;

export default function CancellationPolicyPage() {
  return (
    <ContentPage white eyebrow="Policies" title="Cancellation & refund policy" updated={site.policyUpdated} version={site.policyVersion}
      effective={site.policyEffective}
      intro="Change or cancel your plans without charges today, get your money back if we can't serve you, and know how long each step takes.">
      <Section title="1. Charges at a glance">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-[#FBF8F5] text-left">
              <tr><th className={`${cell} font-bold`}>When</th><th className={`${cell} font-bold`}>Charge today</th></tr>
            </thead>
            <tbody>
              <tr><td className={cell}>Cancel {FREE_HOURS} hours or more before your slot</td><td className={cell}>No charge</td></tr>
              <tr><td className={cell}>Cancel {LATE_HOURS}–{FREE_HOURS} hours before</td><td className={cell}>No charge</td></tr>
              <tr><td className={cell}>Cancel less than {LATE_HOURS} hours before</td><td className={cell}>No charge</td></tr>
              <tr><td className={cell}>Cancel after the professional has started travelling</td><td className={cell}>No charge (no travel or visit charge)</td></tr>
              <tr><td className={cell}>Reschedule</td><td className={cell}>No charge</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          If we ever introduce a charge, it will be shown with the amount and conditions before you book, and it will apply only to
          bookings made after that. The terms shown when you book are the ones that apply to that booking.
        </p>
      </Section>

      <Section title="2. Cancelling">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Cancel from <Link href="/bookings" className={link}>My bookings</Link> on the website or in the app, or contact customer care.</li>
          <li>Any advance or full online payment is refunded in full, as described in section 6.</li>
        </ul>
      </Section>

      <Section title="3. Rescheduling">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>You can move your booking once yourself, free, if you do it at least {FREE_HOURS} hours before the slot, to any free slot shown.</li>
          <li>For later changes or a second reschedule, contact customer care. We will move it free of charge to another slot when a professional is available; if none is, you can cancel for a full refund.</li>
          <li>If we or the professional need to reschedule, you choose: a new slot, or a full refund of what you paid for that service.</li>
        </ul>
      </Section>

      <Section title="4. If you are not available (customer no-show)">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>The professional waits at least {site.noShowWaitMinutes} minutes at your address and calls you at least twice; our support team also tries to reach you once.</li>
          <li>If we still cannot reach you, the visit is marked as missed and you get a message. There is no charge for a missed visit today.</li>
          <li>You can book again, or ask for a refund of any advance, which is handled as in section 6.</li>
        </ul>
      </Section>

      <Section title="5. If the professional does not arrive">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Tell us if your professional has not arrived by the end of your slot. We register a complaint and send you its reference.</li>
          <li>We notify you of what happened and offer the earliest available slot with another professional.</li>
          <li>If you prefer, we cancel the booking and refund everything you paid for it in full. A partner who misses visits may be suspended.</li>
        </ul>
      </Section>

      <Section title="6. Refunds: steps and timelines">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li><strong>Request received:</strong> from the app, website or customer care. We acknowledge within {site.ackHours} hours.</li>
          <li><strong>Review:</strong> we check the booking, payment and service record, and may ask you for details or photos.</li>
          <li><strong>Decision:</strong> we approve or reject within {site.decisionDays} business days of your request and tell you why. Cancellations eligible for a full refund are approved straight away.</li>
          <li><strong>Refund initiated:</strong> within {site.refundInitiationDays} business days of approval, with a refund reference. Your bank or UPI app then usually takes 5–7 business days to show it.</li>
        </ol>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Paid online:</strong> refunded to the same card, UPI account or bank account you paid with.</li>
          <li><strong>Paid by cash or directly to the professional by UPI:</strong> we refund by UPI or bank transfer to an account in your name that you give us, after confirming your identity with a code sent to your registered phone. Same timelines.</li>
          <li><strong>Partial refunds:</strong> when a service is only partly done, we send you an itemised statement: what you paid, the value of the work done and parts fitted that you approved, and the amount refunded.</li>
          <li>A refund will not be refused only because you made a genuine complaint.</li>
        </ul>
      </Section>

      <Section title="7. Extra work and spare parts">
        <p>
          Extra repairs or parts are charged only after you approve the professional&apos;s itemised quotation in the app. If you decline,
          you pay only for the booked service or inspection. Parts ordered specially for you follow the supplier&apos;s return rules, which
          we explain before you approve the order.
        </p>
      </Section>

      <Section title="8. Service complaints">
        <p>
          Report a problem with the work as soon as reasonably possible, with your booking ID and photos if you can. We acknowledge within{" "}
          {site.ackHours} hours, investigate and decide within {site.decisionDays} business days, and aim to resolve it (rework, repair or
          refund) within {site.resolutionDays} days. Problems within {site.reworkDays} days are covered by our{" "}
          <Link href="/warranty" className={link}>service warranty</Link>.
        </p>
      </Section>

      <Section title="9. Offers and referral codes">
        <p>If a booking that used an offer or referral code is cancelled, the code becomes available again where its rules allow.</p>
      </Section>

      <Section title="10. Contact and your rights">
        <p>
          Customer care: <a href={`tel:${site.supportPhone}`} className={link}>{site.supportPhone}</a> ·{" "}
          <a href={`mailto:${site.supportEmail}`} className={link}>{site.supportEmail}</a> ({site.supportHours}), or{" "}
          <Link href="/support" className={link}>Help &amp; support</Link>. Never share your UPI PIN, card PIN or OTP with anyone offering
          to process a refund. Nothing in this policy limits your rights under the Consumer Protection Act, 2019; you can approach the
          consumer commission or the National Consumer Helpline (1915) at any time.
        </p>
      </Section>
    </ContentPage>
  );
}
