import Image from "next/image";
import Link from "next/link";
import { FOOTER_LEGAL, LINKS } from "@/lib/content";
import AgentToggle from "./AgentToggle";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/brand/featurely-logo-light.svg"
              alt="Featurely"
              width={127}
              height={30}
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Synthetic Human as a Service. Understand the why behind every decision, at population
              scale.
            </p>
          </div>

          <nav aria-label="Product">
            <h3 className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Product</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href={LINKS.platform} className="inline-block py-1 text-paper hover:text-violet-bright">
                  Platform
                </a>
              </li>
              <li>
                <a href={LINKS.signup} className="inline-block py-1 text-paper hover:text-violet-bright">
                  Sign up
                </a>
              </li>
              <li>
                <a href={LINKS.login} className="inline-block py-1 text-paper hover:text-violet-bright">
                  Log in
                </a>
              </li>
              <li>
                <a href={LINKS.commissionStudy} className="inline-block py-1 text-paper hover:text-violet-bright">
                  Commission a Study
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Company</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#team" className="inline-block py-1 text-paper hover:text-violet-bright">
                  About
                </a>
              </li>
              <li>
                <a href={LINKS.linkedin} className="inline-block py-1 text-paper hover:text-violet-bright">
                  LinkedIn
                </a>
              </li>
              {FOOTER_LEGAL.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1 text-paper hover:text-violet-bright">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Research">
            <h3 className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Research</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href={LINKS.substack} className="inline-block py-1 text-paper hover:text-violet-bright">
                  Substack
                </a>
              </li>
              <li>
                <a href={LINKS.substack} className="inline-block py-1 text-paper hover:text-violet-bright">
                  View all on Substack →
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-xs text-muted">© 2026 Featurely AI, Inc. Delaware, USA</p>
          <AgentToggle />
        </div>
      </div>
    </footer>
  );
}
