"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LINKS, NAV_ITEMS } from "@/lib/content";
import { useViewMode } from "./ViewMode";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { mode } = useViewMode();
  // In agent mode the marketing sections aren't rendered, so their anchors lead nowhere.
  const sectionLinks = mode === "agent" ? [] : NAV_ITEMS;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/80 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Featurely home">
          <Image
            src="/brand/featurely-logo-light.svg"
            alt="Featurely"
            width={127}
            height={30}
            priority
          />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {sectionLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 text-sm text-muted transition-colors hover:text-paper"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={LINKS.login} className="py-2 text-sm text-muted transition-colors hover:text-paper">
            Log in
          </a>
          <a
            href={LINKS.signup}
            className="rounded-md bg-violet px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-violet-bright"
          >
            Sign up
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-md p-2 text-paper lg:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            {open ? (
              <path d="M4 4 L18 18 M18 4 L4 18" stroke="currentColor" strokeWidth="2" />
            ) : (
              <path d="M3 6 H19 M3 11 H19 M3 16 H19" stroke="currentColor" strokeWidth="2" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-ink px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {sectionLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm text-muted hover:text-paper"
              >
                {item.label}
              </a>
            ))}
            <hr className="border-line" />
            <a href={LINKS.login} className="text-sm text-muted hover:text-paper">
              Log in
            </a>
            <a
              href={LINKS.signup}
              className="rounded-md bg-violet px-4 py-2 text-center text-sm font-semibold text-ink"
            >
              Sign up
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
