import Reveal from "./Reveal";

export default function QualVsQuant() {
  return (
    <section id="why-featurely" className="py-24 sm:py-32" aria-label="Why Featurely">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.18em] text-violet-bright uppercase">
            Why Featurely
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-5xl">
            You can broadcast to millions. You can personalize to one.{" "}
            <span className="text-violet-bright">You couldn&apos;t understand both at once.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Surveys scale but can&apos;t tell you why. Interviews tell you why but can&apos;t scale.
            Featurely is the first method that does both.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <Reveal>
            <div className="h-full rounded-lg border border-line bg-ink-2 p-6">
              <h3 className="font-display text-lg font-semibold">Qualitative</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Deep understanding of a few people. The <em>why</em> behind decisions.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm">
                <li className="flex items-center gap-2 text-paper">
                  <span className="text-violet-bright">✓</span> The why
                </li>
                <li className="flex items-center gap-2 text-muted">
                  <span>✗</span> No scale
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="h-full rounded-lg border border-line bg-ink-2 p-6">
              <h3 className="font-display text-lg font-semibold">Quantitative</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Patterns across millions of users. <em>What</em> happens, without <em>why</em>.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm">
                <li className="flex items-center gap-2 text-paper">
                  <span className="text-violet-bright">✓</span> Scale
                </li>
                <li className="flex items-center gap-2 text-muted">
                  <span>✗</span> No why
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="h-full rounded-lg border border-violet/50 bg-ink-2 p-6 shadow-[0_0_40px_-12px_var(--color-violet)]">
              <h3 className="font-display text-lg font-semibold text-violet-bright">Featurely</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Start with scale. Then go person by person. Simulate real decisions across
                thousands of users, and uncover the behavioral forces behind each one.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-paper">
                <li className="flex items-center gap-2">
                  <span className="text-violet-bright">✓</span> The why
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-violet-bright">✓</span> At scale
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
