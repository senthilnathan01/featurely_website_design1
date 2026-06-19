import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Featurely",
  description: "How Featurely collects, uses, and protects your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>Last updated: April 13, 2026</p>
      <p>
        Featurely is committed to protecting your privacy and handling your personal information
        with care. We maintain CCPA compliance and SOC 2 standards, and design our practices in
        line with GDPR and ISO 27001 principles.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Account identifiers (name, email, credentials)</li>
        <li>Billing information, processed through third-party payment processors</li>
        <li>Content you upload for testing purposes</li>
        <li>Technical usage data and IP addresses</li>
        <li>Cookies for analytics and functionality</li>
      </ul>
      <h2>How we use information</h2>
      <p>
        Information supports service delivery, communications, payment processing, security
        monitoring, and legal compliance. Synthetic personas are designed in a privacy-first
        manner that does not use real user data.
      </p>
      <h2>Sharing</h2>
      <p>
        Data is shared with service providers, business partners, analytics services, and when
        legally required. Featurely does not sell your personal information to data brokers or
        third parties for their own marketing purposes.
      </p>
      <h2>Your rights</h2>
      <p>
        You may request access, correction, deletion, and data portability by contacting{" "}
        <a href="mailto:privacy@featurely.ai">privacy@featurely.ai</a>. Requests are typically
        answered within 30 days.
      </p>
      <h2>Data retention</h2>
      <ul>
        <li>Active account content: stored for the lifetime of the account</li>
        <li>Account metadata: 90 days after deletion</li>
        <li>Financial records: 7 years (tax compliance)</li>
      </ul>
      <h2>Governing law</h2>
      <p>California law applies, with data processed in the United States.</p>
    </>
  );
}
