import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, Section } from "@/components/content-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete your NammaPros account",
  description: "How to request deletion of your NammaPros account and personal data, what gets deleted, what records are kept, and processing timelines.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccountPage() {
  return (
    <ContentPage
      white
      eyebrow="Account & privacy"
      title="Delete your NammaPros account"
      updated={site.policyUpdated}
      intro={
        <>
          You can request deletion of your {site.name} account and personal data at any time without needing to sign in on this page.
          This applies to the {site.name} app and website (customers) and to the NMPRO Partner app (service partners), both run by {site.name}.
        </>
      }
    >
      <Section title="How to request account deletion">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>By email (no sign-in required):</strong> Send an email to{" "}
            <a href={`mailto:${site.supportEmail}?subject=Account%20Deletion%20Request`} className="font-semibold text-[#800020] underline">
              {site.supportEmail}
            </a>{" "}
            with the subject <strong>Account Deletion Request</strong> and include your registered mobile number (and email address, if added) so we can verify ownership of the account.
          </li>
          <li>
            <strong>From your account:</strong> If you are signed in to the {site.name} app or website, you can also submit a deletion request from your{" "}
            <Link href="/account" className="font-semibold text-[#800020] underline">account page</Link>.
          </li>
        </ul>
      </Section>

      <Section title="Service partners (NMPRO Partner app)">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>In the app:</strong> open <strong>Profile</strong> and tap <strong>Delete my account</strong>. You will be signed out once the request is sent.
          </li>
          <li>
            <strong>By email (no sign-in required):</strong> write to{" "}
            <a href={`mailto:${site.supportEmail}?subject=Partner%20Account%20Deletion%20Request`} className="font-semibold text-[#800020] underline">
              {site.supportEmail}
            </a>{" "}
            with the subject <strong>Partner Account Deletion Request</strong> from or with your registered mobile number.
          </li>
          <li>Please finish or hand back any jobs you have accepted first; we complete the deletion once no job is still open.</li>
          <li>
            <strong>Deleted:</strong> your partner profile (name, mobile and alternate number, email), services and work areas, GPS location,
            notification settings and the devices registered for job alerts.
          </li>
          <li>
            <strong>Identity documents</strong> (Aadhaar, PAN, address proof and photo) are deleted{" "}
            {process.env.NEXT_PUBLIC_KYC_RETENTION_REJECTED_DAYS ?? "90"} days after an application is rejected and{" "}
            {process.env.NEXT_PUBLIC_KYC_RETENTION_OFFBOARDED_DAYS ?? "365"} days after a partner leaves, so we can handle complaints and legal checks
            about work already done.
          </li>
          <li>
            <strong>Kept:</strong> records of completed jobs, payments collected, joining fee and wallet transactions, as Indian tax and accounting
            law requires, without your name or mobile number.
          </li>
        </ul>
      </Section>

      <Section title="What gets deleted (customers)">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Your {site.name} account profile, including your name, email address, and phone number association.</li>
          <li>Your saved service addresses and location preferences.</li>
          <li>Your notification and marketing communication preferences.</li>
        </ul>
      </Section>

      <Section title="What is kept (customers)">
        <p>
          Completed booking, payment, and invoice records are retained as required by Indian tax, accounting, and legal obligations.
          Once your account is deleted, these records are kept without your name, phone number, or service address.
        </p>
      </Section>

      <Section title="Processing time">
        <p>
          After we verify your request, your {site.name} account deletion is completed within <strong>up to 30 days</strong>.
        </p>
      </Section>

      <Section title="Contact & grievance officer">
        <p>
          NammaPros is a product of {site.legalName}, {site.legalAddress}. For questions about your deletion request, contact our grievance officer,{" "}
          {site.grievanceOfficer}, at{" "}
          <a href={`mailto:${site.grievanceEmail}`} className="font-semibold text-[#800020] underline">{site.grievanceEmail}</a>.
        </p>
      </Section>
    </ContentPage>
  );
}
