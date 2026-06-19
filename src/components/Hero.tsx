import Reveal from "./Reveal";
import { LINKS, STATS } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-24" aria-label="Introduction">
      {/* Faint signal field behind the headline */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
        aria-hidden="true"
      >
        {[
          [8, 22], [16, 64], [24, 38], [33, 78], [41, 18], [52, 52], [61, 30],
          [68, 72], [77, 24], [84, 58], [91, 40], [12, 86], [47, 90], [88, 82],
        ].map(([x, y], i) => (
          <circle
            key={i}
            className="signal-particle"
            style={{ animationDelay: `${(i % 5) * -1.4}s` } as React.CSSProperties}
            cx={`${x}%`}
            cy={`${y}%`}
            r={i % 3 === 0 ? 2.5 : 1.5}
            fill="var(--color-violet)"
            opacity="0.5"
          />
        ))}
      </svg>

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.2em] text-violet-bright uppercase">
            Neurosymbolic behavioral simulation
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-6xl">
            Synthetic Human as a Service
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Understand the <em className="text-paper not-italic font-semibold">why</em> behind every
            decision, at population scale. Surveys give you numbers with no reasons. Interviews give
            you reasons with no numbers.{" "}
            <strong className="text-paper">Featurely gives you both</strong>: thousands of synthetic
            humans that show you why people choose what they choose.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={LINKS.signup}
            className="rounded-md bg-violet px-6 py-3 font-semibold text-ink transition-colors hover:bg-violet-bright"
          >
            Try it for free
          </a>
          <a
            href={LINKS.commissionStudy}
            className="rounded-md border border-line px-6 py-3 font-semibold text-paper transition-colors hover:border-violet-bright hover:text-violet-bright"
          >
            Commission a Study
          </a>
          <a href="#how-it-works" className="text-sm text-muted underline-offset-4 hover:underline">
            Discover how it works ↓
          </a>
        </Reveal>

        <Reveal delay={0.3}>
          <ul className="mt-16 grid list-none grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
            {STATS.map((s) => (
              <li key={s.label}>
                <p className="font-display text-3xl font-bold text-paper sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
