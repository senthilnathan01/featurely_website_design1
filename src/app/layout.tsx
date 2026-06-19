import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import "./globals.css";

const SITE_URL = "https://featurely.ai";
const TITLE = "Featurely: Synthetic Human as a Service";
const DESCRIPTION =
  "Understand the why behind every decision, at population scale. Featurely simulates pricing, messaging, and product decisions across thousands of synthetic humans, with every prediction traced to a named behavioral driver.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Featurely",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Featurely AI, Inc.",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/logo-256.png`,
      sameAs: [
        "https://www.linkedin.com/company/featurely-ai",
        "https://krishnanamasivayam.substack.com/",
      ],
      address: { "@type": "PostalAddress", addressRegion: "DE", addressCountry: "US" },
    },
    {
      "@type": "Product",
      "@id": `${SITE_URL}/#product`,
      name: "Featurely",
      description: DESCRIPTION,
      brand: { "@id": `${SITE_URL}/#organization` },
      url: SITE_URL,
      category: "Behavioral simulation software",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
