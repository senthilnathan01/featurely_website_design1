import Reveal from "./Reveal";
import { LINKS, RESEARCH_POSTS } from "@/lib/content";

export default function Evidence() {
  return (
    <section
      id="proof"
      className="border-y border-line bg-ink-2 py-24 sm:py-32"
      aria-label="Evidence and research"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.18em] text-violet-bright uppercase">
            Evidence
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-5xl">
            Evidence, not claims.
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            We publish predictions before outcomes, then show our work. Here&apos;s the latest from
            our research.
          </p>
        </Reveal>

        {/* Research posts */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {RESEARCH_POSTS.map((post, i) => (
            <Reveal key={post.url} delay={i * 0.08} className="h-full">
              <a
                href={post.url}
                className="group flex h-full flex-col rounded-xl border border-line bg-ink p-6 transition-colors hover:border-violet/60"
              >
                <span className="text-xs font-medium text-muted">{post.date} · Substack</span>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-paper">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{post.blurb}</p>
                <span className="mt-4 text-sm font-medium text-violet-bright">
                  Read on Substack{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <a
            href={LINKS.substack}
            className="text-sm font-medium text-paper underline-offset-4 hover:text-violet-bright hover:underline"
          >
            View all research on Substack →
          </a>
        </Reveal>

        {/* Compliance + trust */}
        <Reveal delay={0.15} className="mt-12 flex flex-wrap items-center gap-3 border-t border-line pt-8">
          {["SOC2", "CCPA"].map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-line px-4 py-1.5 font-mono text-xs tracking-wider text-paper"
            >
              {badge} COMPLIANT
            </span>
          ))}
          <span className="text-sm text-muted">
            Trusted by 37 teams, from YC startups to enterprises.
          </span>
        </Reveal>
      </div>
    </section>
  );
}
