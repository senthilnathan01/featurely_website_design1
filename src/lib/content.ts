/**
 * Single source of truth for site copy, links, and facts.
 * All factual claims sourced from featurely.ai (June 2026).
 */

export const LINKS = {
  signup: "https://app.featurely.ai/signup",
  login: "https://app.featurely.ai/login",
  platform: "https://app.featurely.ai/",
  commissionStudy: "https://calendar.app.google/EsgSBDF4r2YoqL9v9",
  linkedin: "https://www.linkedin.com/company/featurely-ai",
  substack: "https://krishnanamasivayam.substack.com/",
} as const;

export const NAV_ITEMS = [
  { label: "Why Featurely", href: "#why-featurely" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Simulations", href: "#simulations" },
  { label: "Evidence", href: "#proof" },
  { label: "About", href: "#team" },
] as const;

export const STATS = [
  { value: "<2%", label: "mean error vs. real election results" },
  { value: "96.4%", label: "candidate-ranking accuracy" },
  { value: "13/13", label: "election winners called correctly" },
  { value: "37", label: "teams, from YC startups to enterprises" },
] as const;

export const DRIVERS = [
  { id: "anchoring", label: "Anchoring", weight: 0.31 },
  { id: "loss-aversion", label: "Loss aversion", weight: 0.42 },
  { id: "identity", label: "Identity", weight: 0.17 },
  { id: "wtp", label: "Willingness to pay", weight: 0.1 },
] as const;

export const ASSEMBLY_STAGES = [
  {
    id: "signals",
    kicker: "Stage 01 · Signals",
    title: "It starts with raw human signals.",
    body: "The demographic and behavioral traces real people leave behind when they decide. On their own, they're just noise.",
  },
  {
    id: "drivers",
    kicker: "Stage 02 · Drivers",
    title: "Signals become named behavioral drivers.",
    body: "Anchoring. Loss aversion. Identity. Willingness to pay. Named forces from decision science: real causes, not just patterns in the data.",
  },
  {
    id: "model",
    kicker: "Stage 03 · Causal model",
    title: "Drivers connect into a causal model.",
    body: "Every connection carries a weight you can open up and inspect. It's neurosymbolic, not a black box.",
  },
  {
    id: "population",
    kicker: "Stage 04 · Population",
    title: "One human becomes thousands.",
    body: "Thousands of realistic individuals, each with their own traits, motivations, and constraints. Not segments. Real behavioral agents.",
  },
  {
    id: "decision",
    kicker: "Stage 05 · Decision",
    title: "Every prediction, traced to its why.",
    body: "Run your pricing, message, or product decision against the population. Each answer links back to the drivers that caused it.",
  },
] as const;

export const PILLARS = [
  {
    title: "The why",
    body: "The named forces behind each choice, like anchoring, loss aversion, and identity. Causes you can point to, not just correlations.",
  },
  {
    title: "At scale",
    body: "Thousands of realistic individuals, each with their own traits, motivations, and constraints. Not broad segments, but real agents.",
  },
  {
    title: "Auditable",
    body: "Every decision is explainable. Each prediction links back to specific behavioral drivers with clear weightings.",
  },
] as const;

// Real simulation products, with live deep-links into the app.
export const SIMULATIONS = [
  {
    id: "pricing",
    name: "Pricing Simulation",
    symbol: "$",
    desc: "Simulate how 1,000+ buyers react to your pricing and see what drives willingness to pay.",
    tags: ["Anchoring", "Loss Aversion", "WTP Curves"],
    cta: "Start Pricing Simulation",
    url: "https://app.featurely.ai/instant-pricing",
  },
  {
    id: "vc-chat",
    name: "VC Chat",
    symbol: "◴",
    desc: "Test your pitch with Series A investors. See what wins or loses them in the first 90 seconds.",
    tags: ["Investor Framing", "Social Proof", "Conviction Signals"],
    cta: "Start VC Chat Simulation",
    url: "https://app.featurely.ai/vc-chat",
  },
  {
    id: "conversion",
    name: "Conversion Simulation",
    symbol: "◧",
    desc: "Test which landing-page elements drive or block conversion, before you ship them.",
    tags: ["Cognitive Fluency", "CTA Placement", "Scroll Depth"],
    cta: "Start Landing Page Simulation",
    url: "https://app.featurely.ai/instant-review",
  },
] as const;

// Real research posts from the founder's Substack.
export const RESEARCH_POSTS = [
  {
    title: "79 vs 80. Then the number that mattered.",
    blurb: "Sampling methodology: how a one-point gap changed the read.",
    date: "Apr 30",
    url: "https://krishnanamasivayam.substack.com/p/79-vs-80-then-the-number-that-mattered",
  },
  {
    title: "We showed 10 synthetic homeowners a $1,899 gazebo. One bought.",
    blurb: "A pricing simulation, and the drivers behind who said yes.",
    date: "Apr 7",
    url: "https://krishnanamasivayam.substack.com/p/we-showed-10-synthetic-homeowners",
  },
  {
    title: "We ran 6 synthetic founders through Instantly's landing page. Twice.",
    blurb: "Context is everything: what changed conversion the second time.",
    date: "Apr 8",
    url: "https://krishnanamasivayam.substack.com/p/we-ran-6-synthetic-founders-through",
  },
  {
    title: "53% of enterprise software seats go unused. We simulated end users to find out why.",
    blurb: "A retention problem, traced to the behavior behind it.",
    date: "Apr 8",
    url: "https://krishnanamasivayam.substack.com/p/53-of-enterprise-software-seats-go",
  },
] as const;

// Drop a real headshot into /public/brand/team and set `image` to use it;
// otherwise a monogram avatar renders.
export const TEAM = [
  {
    name: "Krishna Namasivayam",
    role: "CEO & Founder",
    background: "Meta · Dropbox · NVIDIA · Berkeley · USC",
    image: "/brand/team/kn.jpg" as string,
  },
  {
    name: "Sowrabh N R S",
    role: "CTO",
    background: "Google · Microsoft · IIT",
    image: "/brand/team/sn.jpg" as string,
  },
  {
    name: "Prajit Prakash",
    role: "CSO & COO",
    background: "Meta · Amazon · Yahoo · NUS · Harvard",
    image: "/brand/team/pp.jpg" as string,
  },
] as const;

export const FOOTER_LEGAL = [
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "DPA", href: "/data-processing-addendum" },
] as const;
