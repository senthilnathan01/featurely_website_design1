import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Processing Addendum | Featurely",
  description: "How Featurely handles and protects your data when you use our services.",
  alternates: { canonical: "/data-processing-addendum" },
};

export default function DPA() {
  return (
    <>
      <h1>Data Processing Addendum</h1>
      <p>
        Our Data Processing Addendum (DPA) outlines how we handle and protect your data when you
        use our services. It covers:
      </p>
      <ul>
        <li>Security protocols</li>
        <li>Data breach procedures</li>
        <li>Sub-processor oversight</li>
        <li>Data access and deletion rights</li>
        <li>Data protection compliance</li>
      </ul>
      <p>
        For the full document or a signed copy tailored to your requirements, contact{" "}
        <a href="mailto:privacy@featurely.ai">privacy@featurely.ai</a>.
      </p>
    </>
  );
}
