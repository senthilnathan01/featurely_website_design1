import { AGENT_SECTIONS, AGENT_SUMMARY, AGENT_TITLE } from "@/lib/agentSpec";

function isUrl(s: string) {
  return /^https?:\/\//.test(s);
}

/**
 * The AGENT view: the same facts as the marketing page, rendered as one clean,
 * low-chrome structured document. Mirrors /llms.txt.
 */
export default function AgentDoc() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-28 pb-24 font-mono">
      <p className="text-xs tracking-[0.18em] text-violet-bright uppercase">Agent-readable view</p>
      <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
        {AGENT_TITLE}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{AGENT_SUMMARY}</p>
      <p className="mt-3 text-xs text-muted">
        Machine-readable copy at{" "}
        <a href="/llms.txt" className="text-violet-bright underline-offset-4 hover:underline">
          /llms.txt
        </a>
        .
      </p>

      <div className="mt-10 space-y-9">
        {AGENT_SECTIONS.map((section) => (
          <section key={section.heading}>
            <h2 className="border-b border-line pb-2 text-sm font-semibold tracking-wide text-paper">
              ## {section.heading}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
              {section.blocks.map((block, i) => {
                if (block.type === "p") return <p key={i}>{block.text}</p>;
                if (block.type === "list")
                  return (
                    <ul key={i} className="space-y-1.5">
                      {block.items.map((item, j) => (
                        <li key={j} className="flex gap-2">
                          <span className="text-violet-bright">-</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                return (
                  <dl key={i} className="grid gap-1.5">
                    {block.items.map(([k, v], j) => (
                      <div key={j} className="flex flex-wrap gap-x-2">
                        <dt className="text-muted">{k}:</dt>
                        <dd className="text-paper">
                          {isUrl(v) ? (
                            <a href={v} className="text-violet-bright underline-offset-4 hover:underline">
                              {v}
                            </a>
                          ) : (
                            v
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
