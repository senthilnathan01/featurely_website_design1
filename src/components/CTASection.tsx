import Reveal from "./Reveal";
import { LINKS } from "@/lib/content";

export default function CTASection() {
  return (
    <section id="contact" className="border-t border-line py-24 sm:py-32" aria-label="Get started">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold sm:text-5xl">
            See why your customers decide,{" "}
            <span className="text-violet-bright">before they do.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Run your first simulation free, or commission a study with the team.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={LINKS.signup}
            className="rounded-md bg-violet px-7 py-3 font-semibold text-ink transition-colors hover:bg-violet-bright"
          >
            Sign up →
          </a>
          <a
            href={LINKS.commissionStudy}
            className="rounded-md border border-line px-7 py-3 font-semibold text-paper transition-colors hover:border-violet-bright hover:text-violet-bright"
          >
            Get in touch →
          </a>
        </Reveal>

        <Reveal delay={0.25} className="mt-6">
          <a
            href={LINKS.substack}
            className="text-sm text-muted underline-offset-4 hover:text-paper hover:underline"
          >
            Read the research on Substack
          </a>
        </Reveal>
      </div>
    </section>
  );
}
