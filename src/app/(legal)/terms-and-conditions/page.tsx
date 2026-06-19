import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | Featurely",
  description: "The terms governing your use of the Featurely platform.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function Terms() {
  return (
    <>
      <h1>Terms and Conditions</h1>
      <h2>Acceptance of terms</h2>
      <p>
        These terms are binding upon account creation or use of the service. If you do not agree,
        do not use the platform.
      </p>
      <h2>Accounts</h2>
      <p>
        You must be at least 16 years old to use the service. You are responsible for keeping
        your credentials confidential and must report unauthorized access immediately.
      </p>
      <h2>Payment and refunds</h2>
      <p>
        Subscription fees require timely payment. New subscriptions include a 14-day full refund
        window; annual plans allow 30-day refunds for unused portions on request.
      </p>
      <h2>Your content</h2>
      <p>
        You retain ownership of your content while granting Featurely a non-exclusive, worldwide,
        royalty-free license to process and store it for service delivery and improvement.
      </p>
      <h2>Data retention</h2>
      <p>
        Deleted content remains recoverable for 30 days before permanent removal. Account
        metadata persists 90 days post-termination; financial records are kept 7 years.
      </p>
      <h2>Service limitations</h2>
      <p>
        The platform uses AI simulations that are not actual human feedback. Results serve
        informational purposes only and are not guaranteed predictions of real-world outcomes.
      </p>
      <h2>Liability</h2>
      <p>
        Damages are limited to amounts paid in the preceding year or $100, whichever is greater.
      </p>
      <h2>Governing law</h2>
      <p>
        California state law applies; disputes proceed in San Francisco courts. Questions:{" "}
        <a href="mailto:collaborate@featurely.ai">collaborate@featurely.ai</a>.
      </p>
    </>
  );
}
