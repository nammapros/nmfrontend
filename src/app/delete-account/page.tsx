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

      <Section title="What gets deleted">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Your {site.name} account profile, including your name, email address, and phone number association.</li>
          <li>Your saved service addresses and location preferences.</li>
          <li>Your notification and marketing communication preferences.</li>
        </ul>
      </Section>

      <Section title="What is kept">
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
          {site.legalName}, {site.legalAddress}. For questions about your deletion request, contact our grievance officer,{" "}
          {site.grievanceOfficer}, at{" "}
          <a href={`mailto:${site.grievanceEmail}`} className="font-semibold text-[#800020] underline">{site.grievanceEmail}</a>.
        </p>
      </Section>
    </ContentPage>
  );
}
