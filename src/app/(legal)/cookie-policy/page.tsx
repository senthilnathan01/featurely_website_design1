import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | Featurely",
  description: "What cookies Featurely uses, why, and the choices you have.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicy() {
  return (
    <>
      <h1>Cookie Policy</h1>
      <p>
        This Cookie Policy explains what cookies are, how and why we use them on our website and
        platform, and your choices regarding their use.
      </p>
      <h2>What are cookies?</h2>
      <p>
        Cookies are small text files stored on your device (computer, smartphone, tablet) when
        you visit a website. They can be first-party or third-party, and session or persistent.
      </p>
      <h2>Types of cookies we use</h2>
      <ul>
        <li>
          <strong>Strictly necessary:</strong> essential for platform functionality, including
          authentication and security.
        </li>
        <li>
          <strong>Analytics:</strong> we may use Google Analytics or similar tools to understand
          aggregate usage statistics.
        </li>
        <li>
          <strong>Functional:</strong> remember preferences and settings.
        </li>
        <li>
          <strong>Advertising/targeting:</strong> currently, Featurely does not use any advertising
          or targeting cookies on our site.
        </li>
      </ul>
      <h2>Your choices</h2>
      <p>
        EU/EEA users are covered by GDPR consent mechanisms; California residents have CCPA/CPRA
        rights including opt-out protections. You can manage preferences via browser settings or
        tools like the Google Analytics Opt-Out Browser Add-on.
      </p>
      <h2>Contact</h2>
      <p>
        Questions: <a href="mailto:privacy@featurely.ai">privacy@featurely.ai</a>
      </p>
    </>
  );
}
