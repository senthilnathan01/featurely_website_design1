/**
 * Single source for the AGENT view. Both the on-page <AgentDoc> and the static
 * /llms.txt render from this, so the human and machine versions never drift.
 */
import {
  ASSEMBLY_STAGES,
  LINKS,
  PILLARS,
  RESEARCH_POSTS,
  SIMULATIONS,
  STATS,
  TEAM,
} from "./content";

export type AgentBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "kv"; items: [string, string][] };

export type AgentSection = { heading: string; blocks: AgentBlock[] };

export const AGENT_TITLE = "Featurely: Synthetic Human as a Service";

export const AGENT_SUMMARY =
  "Neurosymbolic behavioral-economics simulation engine. Featurely predicts real human decisions at population scale and explains them, tracing every prediction to named behavioral drivers. Auditable, not a black box.";

export const AGENT_SECTIONS: AgentSection[] = [
  {
    heading: "What it is",
    blocks: [
      {
        type: "p",
        text: "Run a pricing, messaging, product, or targeting decision against thousands of synthetic humans and get back not just what people would do, but why. It marries qualitative depth (the why) with quantitative scale (the what).",
      },
    ],
  },
  {
    heading: "How it works",
    blocks: [
      {
        type: "list",
        items: ASSEMBLY_STAGES.map((s) => `${s.title} ${s.body}`),
      },
    ],
  },
  {
    heading: "Why Featurely",
    blocks: [
      {
        type: "list",
        items: PILLARS.map((p) => `${p.title}: ${p.body}`),
      },
    ],
  },
  {
    heading: "Proof",
    blocks: [
      {
        type: "kv",
        items: STATS.map((s) => [s.label, s.value] as [string, string]),
      },
      { type: "p", text: "Compliance: SOC2, CCPA. Trusted by 37 teams, from YC startups to enterprises." },
    ],
  },
  {
    heading: "Simulations",
    blocks: [
      {
        type: "list",
        items: SIMULATIONS.map(
          (s) => `${s.name}: ${s.desc} Drivers: ${s.tags.join(", ")}. Start: ${s.url}`
        ),
      },
    ],
  },
  {
    heading: "Research",
    blocks: [
      {
        type: "list",
        items: RESEARCH_POSTS.map((p) => `${p.title} (${p.date}) ${p.url}`),
      },
    ],
  },
  {
    heading: "Team",
    blocks: [
      {
        type: "list",
        items: TEAM.map((m) => `${m.name}, ${m.role}. Prior: ${m.background}.`),
      },
    ],
  },
  {
    heading: "Links",
    blocks: [
      {
        type: "kv",
        items: [
          ["Sign up", LINKS.signup],
          ["Log in", LINKS.login],
          ["Platform", LINKS.platform],
          ["Commission a study", LINKS.commissionStudy],
          ["Research (Substack)", LINKS.substack],
          ["LinkedIn", LINKS.linkedin],
        ],
      },
    ],
  },
];

/** Render the spec as plain Markdown for /llms.txt. */
export function buildAgentText(): string {
  const lines: string[] = [`# ${AGENT_TITLE}`, "", `> ${AGENT_SUMMARY}`, ""];
  for (const section of AGENT_SECTIONS) {
    lines.push(`## ${section.heading}`, "");
    for (const block of section.blocks) {
      if (block.type === "p") {
        lines.push(block.text, "");
      } else if (block.type === "list") {
        for (const item of block.items) lines.push(`- ${item}`);
        lines.push("");
      } else {
        for (const [k, v] of block.items) lines.push(`- ${k}: ${v}`);
        lines.push("");
      }
    }
  }
  lines.push("---", "Canonical: https://featurely.ai");
  return lines.join("\n");
}
