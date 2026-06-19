import Reveal from "./Reveal";
import { PILLARS } from "@/lib/content";

export default function NeurosymbolicExplainer() {
  return (
    <section className="border-y border-line bg-ink-2 py-24 sm:py-32" aria-label="Neurosymbolic approach">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.18em] text-violet-bright uppercase">
            The approach
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-5xl">
            Neurosymbolic. Not a black box.
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Every prediction links back to specific behavioral drivers, each with a clear weight.
            You can audit the reasoning instead of just trusting the output.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <div className="h-full rounded-lg border border-line bg-ink p-6">
                <h3 className="font-display text-xl font-semibold capitalize">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
