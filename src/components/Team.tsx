import Image from "next/image";
import Reveal from "./Reveal";
import { TEAM } from "@/lib/content";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function Avatar({ name, image }: { name: string; image: string }) {
  if (image) {
    return (
      <Image
        src={image}
        alt={`Portrait of ${name}`}
        width={160}
        height={160}
        quality={90}
        className="h-16 w-16 rounded-full object-cover ring-1 ring-line"
      />
    );
  }
  // Photo-ready monogram fallback (the live site uses placeholder images here).
  return (
    <div
      className="flex h-16 w-16 items-center justify-center rounded-full bg-ink-3 font-display text-lg font-semibold text-paper ring-1 ring-violet/40"
      style={{ background: "radial-gradient(120% 120% at 30% 20%, rgba(124,107,255,0.35), var(--color-ink-3) 70%)" }}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  );
}

export default function Team() {
  return (
    <section id="team" className="py-24 sm:py-32" aria-label="Team">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.18em] text-violet-bright uppercase">About</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-5xl">
            Built by operators who shipped at scale.
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            50+ years combined at the world&apos;s largest platforms.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.12}>
              <div className="flex h-full items-start gap-4 rounded-xl border border-line bg-ink-2 p-6">
                <Avatar name={member.name} image={member.image} />
                <div>
                  <h3 className="font-display text-lg font-semibold">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-violet-bright">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{member.background}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
