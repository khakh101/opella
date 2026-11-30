// =====================================================================
// Miro lifecycle board — content
// Single source for the 5-step overview, the Framing paths, the gate
// double-click details, the charter / business case templates and the
// example switcher. Sources: Operating model & adoption deck (V16/11),
// slides 34, 35, 37, 39, 40, 41, 45, 46, 47, 49, 51, 52.
// =====================================================================

import { G6_BY_MODE } from "./miroRun";

export type PathId = "T1" | "T2" | "T3" | "SS";

export type StepId = "framing" | "build" | "prescale" | "scale" | "run";

export type ModeId = "for-me" | "with-me" | "enable-me" | "self-service";

export type ExampleNoteKey =
  | "ppc"
  | "g1"
  | "bc"
  | "g2"
  | "g3"
  | "g4"
  | "build"
  | "g5"
  | "t2"
  | "g6";

// ---------------------------------------------------------------------
// Paths (tiers) leaving G1
// ---------------------------------------------------------------------

export interface PathDef {
  id: PathId;
  label: string;
  name: string;
  entryRule: string;
  routeLabel: string; // label on the line leaving G1
  businessCaseName: string;
  forum: string;
  g4Label: string;
  buildLabel: string;
  color: string; // hex, used for lines and accents
  soft: string; // tailwind bg class
  text: string; // tailwind text class
  border: string; // tailwind border class
}

export const PATHS: Record<PathId, PathDef> = {
  T1: {
    id: "T1",
    label: "T1",
    name: "Transform",
    entryRule: "Big bet, Butterfly core platforms or scope, or > €1m",
    routeLabel: "Q1 · yes",
    businessCaseName: "Full business case",
    forum: "Portfolio board (weekly) · G2, G3 then SteerCo",
    g4Label: "Mode selection",
    buildLabel: "Build · selected mode",
    color: "#0d3824",
    soft: "bg-emerald-50",
    text: "text-emerald-900",
    border: "border-emerald-700",
  },
  T2: {
    id: "T2",
    label: "T2",
    name: "Scale",
    entryRule: "Pilot proven + reach, hub capacity or €200k–1m",
    routeLabel: "Q3 · yes",
    businessCaseName: "Light business case",
    forum: "Portfolio board (biweekly)",
    g4Label: "Mode selection",
    buildLabel: "Build · selected mode",
    color: "#0369a1",
    soft: "bg-sky-50",
    text: "text-sky-900",
    border: "border-sky-600",
  },
  T3: {
    id: "T3",
    label: "T3",
    name: "Fast lane",
    entryRule: "No proven pilot, value hypothesis to test, €50k–1m",
    routeLabel: "Otherwise",
    businessCaseName: "One-page canvas",
    forum: "Portfolio board (biweekly)",
    g4Label: "Mode selection",
    buildLabel: "Build · selected mode",
    color: "#b45309",
    soft: "bg-amber-50",
    text: "text-amber-900",
    border: "border-amber-600",
  },
  SS: {
    id: "SS",
    label: "Self-service",
    name: "Register and go",
    entryRule: "Agent confirms value < €50k, approved tools and data",
    routeLabel: "Q2 · yes",
    businessCaseName: "Registry line",
    forum: "No forum",
    g4Label: "—",
    buildLabel: "Self-service AI",
    color: "#7c3aed",
    soft: "bg-violet-50",
    text: "text-violet-900",
    border: "border-violet-600",
  },
};

export const PATH_ORDER: PathId[] = ["T1", "T2", "T3", "SS"];

// ---------------------------------------------------------------------
// Delivery modes (slide 47)
// ---------------------------------------------------------------------

export interface ModeDef {
  id: ModeId;
  label: string;
  motto: string;
  whoBuilds: string;
  hubRole: string;
}

export const MODES: Record<ModeId, ModeDef> = {
  "for-me": {
    id: "for-me",
    label: "Do it for me",
    motto: "Mode 1",
    whoBuilds: "The Data & AI hub builds",
    hubRole: "The function frames the need and validates",
  },
  "with-me": {
    id: "with-me",
    label: "Do it with me",
    motto: "Mode 2",
    whoBuilds: "The function leads, the hub builds the complex scope",
    hubRole: "Shared squad, hub slots in the Data & AI backlog",
  },
  "enable-me": {
    id: "enable-me",
    label: "Enable me",
    motto: "Mode 3",
    whoBuilds: "The function's AI builders build, or buy from a provider",
    hubRole: "The hub reviews and audits",
  },
  "self-service": {
    id: "self-service",
    label: "Self-service AI",
    motto: "Shortcut after G1",
    whoBuilds: "The user configures an approved tool",
    hubRole: "Guardrails, cost caps and an audit agent",
  },
};

export const MODE_ORDER: ModeId[] = ["for-me", "with-me", "enable-me", "self-service"];

// ---------------------------------------------------------------------
// Overview: the 5 steps (slides 45 and 51)
// ---------------------------------------------------------------------

export interface StepGate {
  id: string;
  label: string;
  type: "agent" | "human";
}

export interface StepDef {
  id: StepId;
  numeral: string;
  name: string;
  oneLiner: string;
  bullets: string[];
  gates: StepGate[];
  zone: "agility" | "discipline";
}

export const STEPS: StepDef[] = [
  {
    id: "framing",
    numeral: "I",
    name: "Framing",
    oneLiner: "From an idea to a GO BUILD decision",
    bullets: [
      "Charter gathered by an agent",
      "Routed to T1, T2, T3 or self-service",
      "Allocated to a Butterfly stream",
      "Business case, priority and mode",
    ],
    gates: [
      { id: "G1", label: "Need validated", type: "agent" },
      { id: "G2", label: "Feasible", type: "human" },
      { id: "G3", label: "Priority", type: "human" },
      { id: "G4", label: "Mode", type: "human" },
    ],
    zone: "agility",
  },
  {
    id: "build",
    numeral: "II",
    name: "Build (MVP)",
    oneLiner: "Build and test the MVP in the selected delivery mode",
    bullets: [
      "4 steps: assign roles (RACI), write the backlog, build the MVP, run the user test",
      "3 delivery modes: Do it for me, Do it with me, Enable me (self-service is part of Enable me)",
      "Validated MVP goes to Pre-scale",
    ],
    gates: [],
    zone: "agility",
  },
  {
    id: "prescale",
    numeral: "III",
    name: "Pre-scale",
    oneLiner: "Prove value and readiness before scaling",
    bullets: [
      "T3 and self-service go back to Framing for the T2 assessment",
      "T1 and T2: detailed business case",
      "Complexity, value, adoption, governance",
    ],
    gates: [{ id: "G5", label: "Scale validation", type: "human" }],
    zone: "discipline",
  },
  {
    id: "scale",
    numeral: "IV",
    name: "Scale",
    oneLiner: "Deploy, then roll out",
    bullets: [
      "Deploy: train the users and go live in production",
      "Roll out to other geographies or new markets",
      "Same path for all tiers",
    ],
    gates: [],
    zone: "discipline",
  },
  {
    id: "run",
    numeral: "V",
    name: "Run",
    oneLiner: "Track value and keep it worth running",
    bullets: [
      "Step 1: the app runs and everything goes well",
      "Step 2: a problem arises (broken pipeline or new feature), assessed and reviewed at G6",
      "Step 3: ensure a good adoption",
    ],
    gates: [{ id: "G6", label: "Maintain validation", type: "human" }],
    zone: "discipline",
  },
];

// ---------------------------------------------------------------------
// Double-click details
// ---------------------------------------------------------------------

export interface DetailSection {
  label: string;
  items: string[];
}

export interface DetailMeta {
  label: string;
  value: string;
}

export interface DetailItem {
  id: string;
  kind: "gate" | "doc" | "activity";
  badge: string; // e.g. "G2", "PPC"
  title: string;
  subtitle: string;
  gateType?: "agent" | "human";
  path?: PathId; // undefined = common to every path
  intro?: string;
  sections: DetailSection[];
  meta?: DetailMeta[];
  note?: string; // open point or calibration note
  businessCaseOf?: PathId; // G2: show the business case tab
  exampleKey?: ExampleNoteKey;
  source: string;
}

const prioritisationSections = (capacity: string): DetailSection[] => [
  {
    label: "How the business case is compared with the backlog",
    items: [
      "Big bets first, then one score out of 100",
      "Value 30 · EBITDA, cash, hours freed",
      "Strategic fit 20 · big bet or value pool (VCP) link",
      "Reach and reuse 20 · users, regions, reusable parts",
      "Feasibility 20 · data, tech, owner in place",
      "Risk and effort 10 · scored inversely",
    ],
  },
  {
    label: "Capacity",
    items: [
      capacity,
      "One ranked queue, visible to all; a pilot starts when a delivery slot frees up",
      "Contention settled weekly in Program Leadership",
    ],
  },
];

export const DETAILS: Record<string, DetailItem> = {
  // ------------------------------------------------------------- common
  ppc: {
    id: "ppc",
    kind: "doc",
    badge: "PPC",
    title: "Preliminary project charter",
    subtitle: "One form to declare the use case · pre-filled by the charter agent",
    intro:
      "Anything that goes beyond personal use is declared here: shared with colleagues, connected to data or systems, with a cost or a workforce impact.",
    sections: [
      {
        label: "Mandatory",
        items: [
          "The need: what is manual or slow today",
          "Users and reach: who uses it, how many, which functions or regions",
        ],
      },
      {
        label: "Optional, helps the agent",
        items: ["Estimated value (hours, € or speed)", "Tools and data it would use"],
      },
      {
        label: "Routing questions (answered once, used at G1)",
        items: [
          "Q1 · Part of a big bet, changes Butterfly core platforms or scope, or more than €1m?",
          "Q2 · Approved tools and data only, configured not built, under €50k?",
          "Q3 · Value proven in a pilot, and needs reach, hub capacity or €200k–1m?",
        ],
      },
      {
        label: "Risk self-assessment (sets the OR.AI level)",
        items: [
          "Personal, health or confidential data",
          "Autonomous decisions or write-back to production systems",
          "Outputs shared externally without review",
        ],
      },
    ],
    meta: [
      { label: "Filled by", value: "Business owner with the AI catalyst" },
      { label: "Helped by", value: "Charter agent (OpellaGPT): gathers and pre-fills" },
      { label: "Answer", value: "Within 5 working days" },
    ],
    exampleKey: "ppc",
    source: "Slides 34, 35, 52",
  },

  g1: {
    id: "g1",
    kind: "gate",
    badge: "G1",
    title: "Need validation",
    subtitle: "Automatic gate · run by agents, confirmed by the Transformation Office",
    gateType: "agent",
    intro:
      "Agents read the charter and do the first review, so people only look at needs that are complete and new.",
    sections: [
      {
        label: "Charter agent checks",
        items: [
          "The need is complete and not a duplicate (registry search)",
          "The expected value fits the money to invest",
          "Gathers the missing key information from the requester",
        ],
      },
      {
        label: "OR.AI screening agent",
        items: ["Sets the risk level: low, medium or high", "High risk never goes to the fast lane"],
      },
      {
        label: "Routes to one of 4 paths",
        items: [
          "Q1 yes: T1 · Transform",
          "Q2 yes: Self-service (skips G2 to G4)",
          "Q3 yes: T2 · Scale",
          "Otherwise: T3 · Fast lane",
        ],
      },
    ],
    meta: [
      { label: "Validated by", value: "The agent automatically, then the Transformation Office" },
      { label: "Forum", value: "No meeting" },
      { label: "SLA", value: "5 working days" },
      { label: "If no-go", value: "Stop or park" },
      { label: "Next", value: "Stream allocation (T1, T2, T3), then the business case" },
    ],
    exampleKey: "g1",
    source: "Slides 35, 46, 52",
  },

  stream: {
    id: "stream",
    kind: "activity",
    badge: "SA",
    title: "Stream allocation assessment",
    subtitle: "After G1, once the tier is set · T1, T2 and T3",
    intro:
      "The Butterfly comitology is organised by stream. So each use case joins a stream before its business case: that stream's committees will then review it. No new committee is created.",
    sections: [
      {
        label: "How it works",
        items: [
          "The charter agent proposes the stream from the charter",
          "Part of a big bet: the bet's lead stream",
          "Otherwise: the stream of the requester's function",
          "The requester can correct it; the Transformation Office confirms it",
          "A bet across several streams: one lead stream, plus the AmplifAI cross stream meeting (optional)",
        ],
      },
      {
        label: "Lead stream per big bet (slide 43, indicative)",
        items: [
          "1 · Win the Consumer Journey: CxA + E-com (65%)",
          "2 · Win the Innovation: Science, proposal (55%)",
          "3 · Win the Trade: CEX + RGM (55%)",
          "4 · Forecast to planning: IBP (85%)",
          "5 · Augmented plants: M&Q (85%)",
          "6 · Business partner function process reshapes: Procurement + Finance + D&AI (50%)",
        ],
      },
      {
        label: "The 14 Butterfly streams",
        items: [
          "CxA · CEX · E-com · RGM · IBP · Procurement · Manufacturing & Quality",
          "Science · Finance · Treasury · P&C · Data & AI · Technology, Architecture & Cyber · ERP",
        ],
      },
    ],
    meta: [
      { label: "Done by", value: "Charter agent, then the Transformation Office" },
      { label: "Forum", value: "No meeting" },
      { label: "Self-service", value: "Skipped: no committee" },
    ],
    note: "Indicative mapping, to decide with Opella. CxA, CEX, RGM, IBP and ERP are kept as on the source slide, which does not spell them out.",
    source: "Slide 43",
  },

  // ------------------------------------------------------------- T1
  "bc-T1": {
    id: "bc-T1",
    kind: "doc",
    badge: "BC",
    title: "Full business case · T1",
    subtitle: "Butterfly depth · built through iterations with the support functions",
    path: "T1",
    sections: [
      {
        label: "Content",
        items: [
          "1 · Recurring items: bottom-up FY25–30 benefits and run costs, FTE impact, markets and P&L lines",
          "2 · SI non-staff: enablers across System, Infrastructure, Cyber, Data (linked IDs, no double counting)",
          "3 · People costs: named roles, dedication %, fully loaded cost; external only for a skill gap",
          "4 · BI non-staff: supplier spend, scope, RFP status; no supplier before approval",
          "5 · Plan, risks and KPIs: milestones, gates every 4–6 weeks, KPIs actual vs target",
          "6 · Dashboard and sign-offs: EBITDA effect, ROI, payback; Stream, Finance, Digital, Control Tower",
        ],
      },
    ],
    meta: [
      { label: "Prepared by", value: "AI catalyst or the requester, then the resources given by the board" },
      { label: "Funding", value: "Individual business case in the budget and strat plan" },
    ],
    exampleKey: "bc",
    source: "Slides 37, 39",
  },
  "g2-T1": {
    id: "g2-T1",
    kind: "gate",
    badge: "G2",
    title: "Approval · T1",
    subtitle: "Confirm it is a T1, then approve the full business case",
    gateType: "human",
    path: "T1",
    intro:
      "It works through iterations, with no meeting at this gate: each support function validates its part of the business case (value, people impact, adoption, risk, tech and data).",
    sections: [
      {
        label: "Confirm the T1 criteria",
        items: [
          "Part of an AmplifAI big bet?",
          "Changes Butterfly core platforms or scope?",
          "Costs more than €1m?",
        ],
      },
      {
        label: "Approve the business case",
        items: [
          "Value: baseline validated by Finance",
          "Complexity: data and tech readiness",
          "Risk: OR.AI level and conditions",
          "Adoption: light scan; the process redesign sits in the big bet's own case",
        ],
      },
    ],
    meta: [
      { label: "Validated by", value: "Value officer (with Finance), P&C, Adoption lead, LEX (OR.AI), Data & AI" },
      { label: "Forum", value: "Portfolio board (weekly), after the support functions validate their parts" },
      { label: "SLA", value: "To define" },
      { label: "If no-go", value: "Re-scope or stop" },
    ],
    businessCaseOf: "T1",
    exampleKey: "g2",
    source: "Slides 35, 37, 46, 48",
  },
  "g3-T1": {
    id: "g3-T1",
    kind: "gate",
    badge: "G3",
    title: "Prioritisation · T1",
    subtitle: "Compare the business case with the others in the backlog",
    gateType: "human",
    path: "T1",
    sections: prioritisationSections("60% of hub capacity goes to big bets and their T1 / T2 use cases"),
    meta: [
      { label: "Owner", value: "Transformation Office" },
      { label: "Forum", value: "Portfolio board, then SteerCo, which validates the use case; AmplifAI cross stream meeting if several streams (optional)" },
      { label: "Cadence", value: "Portfolio board: weekly · SteerCo: monthly" },
      { label: "If no-go", value: "Stays in the backlog" },
    ],
    exampleKey: "g3",
    source: "Slides 46, 49",
  },
  "g4-T1": {
    id: "g4-T1",
    kind: "gate",
    badge: "G4",
    title: "Mode and budget · T1",
    subtitle: "Any mode can deliver a T1",
    gateType: "human",
    path: "T1",
    sections: [
      {
        label: "Decided here",
        items: [
          "Mode, by function maturity and use case complexity",
          "Make or buy",
          "Cost and resources, in the budget and strat plan",
        ],
      },
    ],
    meta: [
      { label: "Validated by", value: "Mainly the Transformation Office and the Data & AI office, supported by the other functions" },
      { label: "Forum", value: "Portfolio board (weekly)" },
      { label: "If no-go", value: "Re-scope or stop" },
    ],
    exampleKey: "g4",
    source: "Slides 46, 47",
  },

  // ------------------------------------------------------------- T2
  "bc-T2": {
    id: "bc-T2",
    kind: "doc",
    badge: "BC",
    title: "Light business case · T2",
    subtitle: "1–2 pages · released in tranches",
    path: "T2",
    sections: [
      {
        label: "Content",
        items: [
          "1 · Problem and directional value: the bottleneck, target users, hours or speed gained",
          "2 · Build mode and rough effort: builder days, licence and token sizing",
          "3 · Data and platform fit: data already in approved sources, standard platforms",
          "4 · Named owner: business owner, AI catalyst, target user count",
          "5 · OR.AI screening: confirmed risk level and mitigations",
          "+ Pilot results that prove the value",
        ],
      },
    ],
    meta: [
      { label: "Prepared by", value: "AI catalyst with the business owner" },
      { label: "Funding", value: "Released in tranches" },
    ],
    exampleKey: "bc",
    source: "Slides 37, 39",
  },
  "g2-T2": {
    id: "g2-T2",
    kind: "gate",
    badge: "G2",
    title: "Approval · T2",
    subtitle: "Confirm it is a T2, then approve the light business case",
    gateType: "human",
    path: "T2",
    sections: [
      {
        label: "Confirm the T2 criteria",
        items: [
          "Value already proven in a pilot",
          "And needs reach (2+ functions or regions, 500+ users), hub capacity or €200k–1m",
        ],
      },
      {
        label: "Approve the light business case",
        items: [
          "Value: baseline validated by Finance",
          "Complexity: data and tech readiness",
          "Risk and adoption: OR.AI level, light scan, redesign yes / no",
        ],
      },
    ],
    meta: [
      { label: "Validated by", value: "Value officer (with Finance), P&C, Adoption lead, LEX (OR.AI), Data & AI" },
      { label: "Forum", value: "Portfolio board (biweekly), after the support functions validate their parts" },
      { label: "SLA", value: "To define" },
      { label: "If no-go", value: "Re-scope or stop" },
    ],
    businessCaseOf: "T2",
    exampleKey: "g2",
    source: "Slides 35, 37, 46",
  },
  "g3-T2": {
    id: "g3-T2",
    kind: "gate",
    badge: "G3",
    title: "Prioritisation · T2",
    subtitle: "Compare the business case with the others in the backlog",
    gateType: "human",
    path: "T2",
    sections: prioritisationSections(
      "Inside a big bet: 60% bucket. Outside: 25% bucket shared with the fast lane"
    ),
    meta: [
      { label: "Owner", value: "Transformation Office" },
      { label: "Forum", value: "Portfolio board" },
      { label: "Cadence", value: "Fortnightly" },
      { label: "If no-go", value: "Stays in the backlog" },
    ],
    exampleKey: "g3",
    source: "Slides 46, 49",
  },
  "g4-T2": {
    id: "g4-T2",
    kind: "gate",
    badge: "G4",
    title: "Mode and budget · T2",
    subtitle: "Any mode can deliver a T2",
    gateType: "human",
    path: "T2",
    sections: [
      {
        label: "Decided here",
        items: [
          "Mode, by function maturity and use case complexity",
          "Make or buy",
          "Cost, resources and the first tranche",
        ],
      },
    ],
    meta: [
      { label: "Validated by", value: "Mainly the Transformation Office and the Data & AI office, supported by the other functions" },
      { label: "Forum", value: "Portfolio board (biweekly)" },
      { label: "If no-go", value: "Re-scope, change mode or stop" },
    ],
    exampleKey: "g4",
    source: "Slides 37, 46",
  },

  // ------------------------------------------------------------- T3
  "bc-T3": {
    id: "bc-T3",
    kind: "doc",
    badge: "BC",
    title: "One-page canvas · T3",
    subtitle: "1 page instead of a full business case",
    path: "T3",
    sections: [
      {
        label: "Content",
        items: [
          "1 · The value hypothesis to test and the target users",
          "2 · Three KPIs, each with a baseline",
          "3 · Sprint plan: 6–8 weeks, with a kill or scale date",
          "4 · Build mode and rough effort or token sizing, within the envelope",
          "5 · Named business owner and AI catalyst",
          "6 · OR.AI level: low or medium (high leaves the fast lane)",
        ],
      },
    ],
    meta: [
      { label: "Prepared by", value: "AI catalyst or the requester" },
      { label: "Funding", value: "Ring-fenced AmplifAI envelope, per sprint" },
    ],
    exampleKey: "bc",
    source: "Slides 39, 40",
  },
  "g2-T3": {
    id: "g2-T3",
    kind: "gate",
    badge: "G2",
    title: "Approval · T3",
    subtitle: "Confirm it is a T3, then approve the one-page canvas",
    gateType: "human",
    path: "T3",
    intro: "At this stage, the AI catalyst or the requester gathers the information.",
    sections: [
      {
        label: "Confirm the T3 criteria",
        items: [
          "No pilot proven yet: a value hypothesis to test",
          "Cost above €50k (otherwise self-service) and below €1m",
          "Risk low or medium",
        ],
      },
      {
        label: "Approve the canvas",
        items: ["The one pager is complete", "KPIs and baseline are measurable", "A kill or scale date is set"],
      },
    ],
    meta: [
      { label: "Validated by", value: "Value officer, P&C (light impact scan), LEX (OR.AI), Data & AI" },
      { label: "Forum", value: "Portfolio board (biweekly), after the support functions validate their parts" },
      { label: "SLA", value: "10 days from a complete canvas" },
      { label: "If no-go", value: "Re-scope or stop" },
    ],
    note: "Threshold to calibrate with Finance: slides 37 and 46 cap T3 at €200k, the routing on slide 35 sends any unproven idea under €1m to T3.",
    businessCaseOf: "T3",
    exampleKey: "g2",
    source: "Slides 35, 40, 46",
  },
  "g3-T3": {
    id: "g3-T3",
    kind: "gate",
    badge: "G3",
    title: "Prioritisation · T3",
    subtitle: "Compare the canvas with the others in the backlog",
    gateType: "human",
    path: "T3",
    sections: prioritisationSections("25% of hub capacity: fast lane and T2 outside big bets"),
    meta: [
      { label: "Owner", value: "Transformation Office" },
      { label: "Forum", value: "Portfolio board" },
      { label: "Cadence", value: "Fortnightly" },
      { label: "If no-go", value: "Stays in the backlog" },
    ],
    exampleKey: "g3",
    source: "Slides 46, 49",
  },
  "g4-T3": {
    id: "g4-T3",
    kind: "gate",
    badge: "G4",
    title: "Mode selection · T3",
    subtitle: "Based on the function's maturity and the use case complexity",
    gateType: "human",
    path: "T3",
    sections: [
      {
        label: "How the mode is chosen",
        items: [
          "Do it for me · complex build and no tech capacity in the function",
          "Do it with me · the function leads, the hub builds the complex part",
          "Enable me · the function has AI builders and budget; the hub audits",
        ],
      },
      { label: "Also decided", items: ["Make or buy", "Sprint funding from the AmplifAI envelope"] },
    ],
    meta: [
      { label: "Validated by", value: "Mainly the Transformation Office and the Data & AI office, supported by the other functions" },
      { label: "Forum", value: "Portfolio board (biweekly)" },
      { label: "If no-go", value: "Re-scope, change mode or stop" },
    ],
    exampleKey: "g4",
    source: "Slides 46, 47, 49",
  },

  // ------------------------------------------------------------- Self-service
  "ss-check": {
    id: "ss-check",
    kind: "gate",
    badge: "G1",
    title: "Self-service check",
    subtitle: "The agent validates the shortcut · skips G2 to G4",
    gateType: "agent",
    path: "SS",
    sections: [
      {
        label: "The agent confirms",
        items: [
          "Value and cost below €50k",
          "Approved tools and data only, configured not built",
          "Low risk (individual or small-team assistant)",
        ],
      },
      {
        label: "Enters the full process instead if",
        items: [
          "Production data or a system integration",
          "Users beyond the team (50+)",
          "Needs Digital or Data & AI support",
          "Personal, health or sensitive data",
        ],
      },
    ],
    meta: [{ label: "Owner", value: "Charter agent, OR.AI screening agent" }],
    exampleKey: "g1",
    source: "Slides 35, 41, 47",
  },
  "ss-register": {
    id: "ss-register",
    kind: "doc",
    badge: "SS",
    title: "Register and go",
    subtitle: "One registry line · no committee",
    path: "SS",
    sections: [
      {
        label: "What remains",
        items: [
          "One line in the AI registry",
          "Function head approves; Design Authority only checks a new tool",
          "Funded by the function budget and existing licences",
        ],
      },
      {
        label: "Guardrails",
        items: [
          "No personal, health or confidential data without OR.AI clearance",
          "No connection to production systems, no external sharing",
          "Auto-expiry and cost caps; the audit agent monitors usage",
        ],
      },
    ],
    exampleKey: "g4",
    source: "Slides 37, 41, 42, 52",
  },

  // ------------------------------------------------------------- Later gates
  "bc-prescale": {
    id: "bc-prescale",
    kind: "doc",
    badge: "BC",
    title: "Detailed business case · T1 and T2",
    subtitle: "Built on the framing business case, not redone",
    sections: [
      {
        label: "Reused",
        items: ["The previous assessment from Framing is the starting point: it is updated with the MVP results"],
      },
      {
        label: "Complexity assessment",
        items: ["Data readiness", "Infrastructure required"],
      },
      {
        label: "Value assessment",
        items: ["EBITDA", "Cost required"],
      },
      { label: "Adoption plan", items: ["Who adopts it, how, and when"] },
      { label: "Governance plan", items: ["Who governs it once it is scaled"] },
    ],
    meta: [{ label: "Owner", value: "Product owner" }],
    note:
      "To confirm: the previous G5 content also listed the secondary OR.AI and ethical review and the HR impact of the change. They are not shown as separate blocks here; say if they belong inside the governance and adoption plans.",
    source: "Briefing of 20/11, slides 40, 46, 51, 52",
  },
  g5: {
    id: "g5",
    kind: "gate",
    badge: "G5",
    title: "Scale validation",
    subtitle: "From MVP agility to enterprise discipline",
    gateType: "human",
    intro: "Reviews the detailed business case of a T1 or a T2. The previous assessment is reused.",
    sections: [
      {
        label: "Reviewed: the detailed business case",
        items: [
          "Complexity assessment: data readiness and infrastructure required",
          "Value assessment: EBITDA and cost required",
          "Adoption plan",
          "Governance plan",
        ],
      },
      {
        label: "Decides",
        items: ["Roll-out to another market or geography, new features"],
      },
      {
        label: "Not here",
        items: [
          "A T3 or a self-service use case goes back to Framing for the T2 assessment (G2 to G4), then builds as T2",
        ],
      },
    ],
    meta: [
      { label: "Owner", value: "Product owner" },
      { label: "Forum", value: "Scale committee; T1: TO SteerCo" },
      { label: "Agents", value: "Token control, performance monitoring" },
      { label: "If no-go", value: "Fix and retest, or stop" },
      { label: "Escalation", value: "Transformation SteerCo" },
    ],
    exampleKey: "g5",
    source: "Slides 40, 46, 51, 52, briefing of 20/11",
  },
  rollout: {
    id: "rollout",
    kind: "activity",
    badge: "SCALE",
    title: "Roll-out assessment",
    subtitle: "What is checked before extending to another geography or a new market",
    intro: "Each roll-out is assessed on its own: a use case that works in one market does not carry over by itself.",
    sections: [
      { label: "Value", items: ["Size of the prize in the target market, against its own baseline", "EBITDA and cost, with the Finance baseline signed"] },
      { label: "Data and platform", items: ["Master data in the target market (customer, product)", "Regional data foundation in place, with a named data product lead"] },
      { label: "Process and systems", items: ["Does the market run the process the same way? Same systems and integrations?"] },
      { label: "Regulation and risk", items: ["Local regulation and data privacy rules", "Responsible AI risk level in that market"] },
      { label: "People and ownership", items: ["A local sponsor and owner named, with time to run it"] },
      { label: "Adoption", items: ["Local adoption plan: training adapted to the geography and language, change support"] },
      { label: "Run cost", items: ["Support model and run cost in the new market"] },
      { label: "Decides", items: ["Go, wait for a prerequisite, or stop, for each geography or market"] },
    ],
    note: "To validate: this list is a proposal. It is built from the TPM roll-out lessons in the exec deck (Mexico live since June but unused for 5 to 6 months with no change management; Australia stalled with no sales leader for about 3 months), the adoption framework and the Bedrock data prerequisites. Neither the SOW nor the PDF defines a roll-out assessment. Also to confirm: does new market mean a new country, or a new segment or channel?",
    source: "Exec deck V2710 (TPM roll-out), operating model deck (adoption framework), briefing of 20/11",
  },
  g6: {
    id: "g6",
    kind: "gate",
    badge: "G6",
    title: "Maintain validation",
    subtitle: "Is it still worth running?",
    gateType: "human",
    intro: "Step 2 of the Run: a problem arises. The gate reviews the assessment and decides whether to solve the problem or remove the use case. It appears after each assessment, at the same portfolio board.",
    sections: [
      {
        label: "Reviewed",
        items: [
          "Assessment 2.1: is it a broken pipeline? Quick fix, or value × complexity if many resources are required",
          "Assessment 2.2: is it a new feature? Quick feature, or back to T2 framing",
          "Value: realised value vs baseline",
          "Complexity: run cost, support, model drift",
          "Adoption: usage vs target by role",
        ],
      },
      { label: "Decides", items: ["Solve it (fix it or deliver the feature), or remove the use case", "A larger feature goes back to T2 framing"] },
      {
        label: "What changes by mode",
        items: [
          `Enable me: ${G6_BY_MODE["enable-me"]}`,
          `Do it with me: ${G6_BY_MODE["with-me"]}`,
          `Do it for me: ${G6_BY_MODE["for-me"]}`,
          `Self-service: ${G6_BY_MODE["self-service"]}`,
        ],
      },
    ],
    note: "To confirm: (1) the forum. The briefing of 20/11 says portfolio board; the operating model PDF names the quarterly review Use Case monitoring (Big bet review for big bets) and the previous version of this panel said Scale committee. (2) Does a quick fix or a quick feature also wait for the portfolio board? (3) The briefing says Gate 5 for step 2 of the Run; read here as G6.",
    meta: [
      { label: "Owner", value: "Product owner (run owner)" },
      { label: "Forum", value: "Portfolio board; Finance sign-off at +6 / +12 months" },
      { label: "Cadence", value: "Quarterly" },
      { label: "If no-go", value: "Remove the use case" },
      { label: "Escalation", value: "Sponsor, then TO SteerCo" },
    ],
    exampleKey: "g6",
    source: "Slides 46, 51, 52",
  },
};

export const businessCaseIdFor = (path: PathId): string =>
  path === "SS" ? "ss-register" : `bc-${path}`;

// ---------------------------------------------------------------------
// Example switcher (tier × mode)
// ---------------------------------------------------------------------

export interface ExampleCase {
  id: string;
  short: string;
  title: string;
  functionName: string;
  path: PathId;
  mode: ModeId;
  cost: string;
  value: string;
  whyMode: string;
  notes: Partial<Record<ExampleNoteKey, string>>;
}

export const EXAMPLES: ExampleCase[] = [
  {
    id: "gide",
    short: "GIDE procurement agent",
    title: "GIDE / BOWIE procurement agent",
    functionName: "Procurement & GBS",
    path: "T1",
    mode: "for-me",
    cost: "€1.45m",
    value: "€3.8m run-rate EBITDA",
    whyMode: "The hub builds, Procurement frames the rules and validates",
    notes: {
      ppc: "Quotes to SAP purchase orders in 48h instead of 7–10 days · 1,800 buyers in 3 regions.",
      g1: "Q1 = yes (big bet 6, SAP P2P core, €1.45m): T1. OR.AI: medium (write-back to SAP).",
      bc: "€3.8m recurring EBITDA, 11-month payback, ~24 FTE of capacity redirected to negotiations.",
      g2: "The support functions validate their parts ahead of the Portfolio board; Finance baselines P2P costs; feasibility go after 2 iterations.",
      g3: "Score 91 / 100 · first in the Procurement backlog · 60% big-bet capacity; then SteerCo validates.",
      g4: "Do it for me: the hub builds the agent, Procurement frames the rules and validates.",
      build: "Hub squad builds the MVP in France and Spain; target 75% touchless orders.",
      g5: "TO SteerCo checks the touchless rate vs baseline before the Europe roll-out.",
      g6: "Finance signs off realised savings at +6 and +12 months.",
    },
  },
  {
    id: "datapack",
    short: "Datapack engine",
    title: "Datapack engine - automated CD&R datapacks",
    functionName: "Finance (FP&A)",
    path: "T2",
    mode: "with-me",
    cost: "Near-zero to build in-house (vs €56k to €120k outside)",
    value: "A full manual build cycle removed at every month-end",
    whyMode: "Finance built it; scaling it to more teams is shared with Data & AI",
    notes: {
      ppc: "Build the CD&R datapack (619 sheets) automatically, in one click, instead of two people working by hand for days each month-end.",
      g1: "Already live in Finance and proven (UC-196, status Live): it needs reach to more people, so T2 rather than T3. The Transformation Office confirms.",
      bc: "2 pages: ~20 minutes unattended instead of days, 8 templates to maintain, 0 of 491,749 cells different from the manual build.",
      g2: "Value officer, P&C, Adoption lead, LEX and Data & AI each validate their part ahead; the Portfolio board gives the feasibility go.",
      g3: "Priority set at the Portfolio board, with Data & AI hub capacity confirmed.",
      g4: "Do it with me: Finance keeps the logic and the templates, Data & AI helps to scale and run it.",
      build: "Shared squad extends the engine to more reports and more people, on the same source discipline.",
      g5: "Scale gate checks that the numbers stay identical to the source when more teams use it.",
      g6: "Every run is checked against the source; Finance owns the run.",
    },
  },
  {
    id: "lex",
    short: "Contract review assistant",
    title: "Supplier contract review assistant",
    functionName: "Legal",
    path: "T3",
    mode: "for-me",
    cost: "€160k",
    value: "Review time halved",
    whyMode: "No builders in Legal and a complex contract-system link",
    notes: {
      ppc: "Flag risky clauses in supplier contracts before signature · 40 lawyers and buyers.",
      g1: "No pilot, one function, €160k: T3. OR.AI: medium (confidential contracts).",
      bc: "Canvas: review time −50%, 3 KPIs, 8-week MVP on 200 past contracts.",
      g2: "Parts validated within 10 days, with OR.AI conditions on contract data; feasibility go at the Portfolio board.",
      g3: "Score 70 / 100 · in the 25% fast-lane queue, slot next quarter.",
      g4: "Do it for me: Legal has no tech capacity and the integration is complex.",
      build: "The hub builds the MVP; lawyers validate outputs on real contracts.",
      t2: "If value is proven, back to Framing for the T2 assessment to cover all regions, then built as T2.",
      g6: "Quarterly value pulse: review time and clauses caught.",
    },
  },
  {
    id: "fpa",
    short: "FP&A commentary agent",
    title: "FP&A variance commentary agent",
    functionName: "Finance",
    path: "T3",
    mode: "with-me",
    cost: "€120k",
    value: "Commentary in 1 day, not 4",
    whyMode: "Finance power users build, the hub plugs the data",
    notes: {
      ppc: "Draft the monthly variance commentary from controlling reports · 60 controllers.",
      g1: "No pilot, one function, €120k: T3. OR.AI: low.",
      bc: "Canvas: 1 day instead of 4, 3 KPIs, 6-week sprint.",
      g2: "The support functions validate the canvas within 10 days; feasibility go at the Portfolio board.",
      g3: "Score 74 / 100 · 25% fast-lane capacity.",
      g4: "Do it with me: Finance builds prompts and templates, the hub connects the reporting data.",
      build: "Shared squad: Finance builds the agent, the hub plugs the data.",
      t2: "If adopted beyond the pilot entities, back to Framing for the T2 assessment, then built as T2.",
      g6: "Quarterly: hours saved and usage by controllers.",
    },
  },
  {
    id: "wonka",
    short: "Claims validator",
    title: "Regulatory claims validator",
    functionName: "Science & Regulatory",
    path: "T3",
    mode: "enable-me",
    cost: "€85k",
    value: "Review from 14 to 4 days",
    whyMode: "Science has AI builders and its own budget",
    notes: {
      ppc: "Screen packaging claims against health authority rules before legal review · 85 users.",
      g1: "No pilot, one function, €85k: T3. OR.AI: medium (light review in 5 days).",
      bc: "Canvas: review from 14 to 4 days, >98% first-time right, €240k agency saving; 8-week sprint.",
      g2: "The support functions validate the canvas within 10 days; feasibility go at the Portfolio board.",
      g3: "Score 82 / 100 · 25% fast-lane capacity.",
      g4: "Enable me: Science builds; the hub reviews and audits.",
      build: "Function builders build on the approved LLM platform, in the builder sandbox.",
      t2: "Value proven: back to Framing for the T2 assessment to roll out to all regions, then built as T2.",
      g6: "Quarterly value pulse in the single ledger.",
    },
  },
  {
    id: "copilot",
    short: "HR policy Copilot agent",
    title: "HR policy Q&A Copilot agent",
    functionName: "HR",
    path: "SS",
    mode: "self-service",
    cost: "€12k / year",
    value: "HR partners answer faster",
    whyMode: "Approved tool, configured not built",
    notes: {
      ppc: "Declared via the charter: answers HR partners' policy questions · 30 users.",
      g1: "Copilot Studio, policies already on SharePoint, €12k, low risk: self-service.",
      g4: "One registry line; the HR head approves; cost cap and guardrails apply.",
      build: "An HR partner configures it in Copilot Studio in 2 days.",
      g6: "Quarterly value pulse; the audit agent watches usage and data access.",
    },
  },
];

export const exampleById = (id: string): ExampleCase =>
  EXAMPLES.find((e) => e.id === id) ?? EXAMPLES[0];

// ---------------------------------------------------------------------
// Gate outcomes: the possible decisions at G1 to G4, with one example each
// (site examples, or real initiatives from the AI inventory of 217)
// ---------------------------------------------------------------------

export interface GateOutcome {
  category: string;
  color: string;
  rule: string;
  exampleLabel: string;
  example: string;
  why: string;
}

export const GATE_OUTCOMES: Record<"g1" | "g2" | "g3" | "g4", GateOutcome[]> = {
  g1: [
    { category: "Tier 1 · Transform", color: "#0d3824", rule: "Big bet, Butterfly core platform or scope, or more than €1m.", exampleLabel: "Example", example: "GIDE / BOWIE procurement agent", why: "Big bet 6, SAP P2P core, €1.45m." },
    { category: "Tier 2 · Scale", color: "#0369a1", rule: "Pilot proven, needs reach, hub capacity or €200k to €1m.", exampleLabel: "From the inventory · UC-196", example: "Datapack engine - automated CD&R datapacks", why: "Inventory status: Live in Finance. Proven, and it now needs to reach more people." },
    { category: "Tier 3 · Fast lane", color: "#b45309", rule: "New idea or build with a value hypothesis to test.", exampleLabel: "Example", example: "Supplier contract review assistant", why: "No pilot, one function, €160k." },
    { category: "Self-service", color: "#7c3aed", rule: "Approved tools only, configured, under €50k.", exampleLabel: "Example", example: "HR policy Q&A Copilot agent", why: "Copilot Studio, policies already on SharePoint, €12k, low risk." },
    { category: "Not validated", color: "#6b7280", rule: "Duplicate or out of scope: stop, park or redirect.", exampleLabel: "From the inventory · UC-078", example: "AI for Promotional Document review/audit", why: "Inventory status: Deprioritized. Overlaps other promotional and MLR compliance-check initiatives (Lumen, Veeva Promo Mats agents)." },
  ],
  g2: [
    { category: "Validated", color: "#15803d", rule: "Each support function has validated its part: value, people impact, adoption, risk, tech and data.", exampleLabel: "Example · T1", example: "GIDE / BOWIE procurement agent", why: "Finance baselines P2P costs; case validated after 2 iterations." },
    { category: "Validated with conditions", color: "#d97706", rule: "Go, with conditions to meet before real data or build.", exampleLabel: "Example · T3", example: "Supplier contract review assistant", why: "Validated within 10 days, with OR.AI conditions on contract data." },
    { category: "Re-scope or park", color: "#b91c1c", rule: "Value unclear, or foundations missing.", exampleLabel: "From the inventory · UC-031", example: "HAQA tool (Health Authorities Questions Answers)", why: "Inventory status: Parked. It needs Opella's own Veeva RIM environment, expected in October 2027." },
  ],
  g3: [
    { category: "Prioritised: big bet capacity", color: "#0d3824", rule: "Top score; uses the 60% of hub capacity kept for big bets. T1: SteerCo then validates.", exampleLabel: "Example · T1", example: "GIDE / BOWIE procurement agent", why: "Score 91 / 100, first in the Procurement backlog." },
    { category: "Prioritised: fast-lane capacity", color: "#b45309", rule: "Good score; uses the 25% fast-lane capacity.", exampleLabel: "Example · T3", example: "Regulatory claims validator", why: "Score 82 / 100, in the 25% fast-lane capacity." },
    { category: "Stays in the backlog", color: "#6b7280", rule: "Validated, but no capacity yet: waits for the next slot.", exampleLabel: "Example · T3", example: "Supplier contract review assistant", why: "Score 70 / 100, slot next quarter." },
  ],
  g4: [
    { category: "Mode 1 · Do it for me", color: "#0d3824", rule: "The hub builds and runs; the function frames and validates.", exampleLabel: "Example", example: "GIDE / BOWIE procurement agent", why: "The hub builds the agent, Procurement frames the rules and validates." },
    { category: "Mode 2 · Do it with me", color: "#0369a1", rule: "Shared squad between the function and the hub.", exampleLabel: "From the inventory · UC-196", example: "Datapack engine - automated CD&R datapacks", why: "Finance keeps the logic and the templates; Data & AI helps to scale and run it." },
    { category: "Mode 3 · Enable me", color: "#7c3aed", rule: "The function builds with the hub's platform and guardrails.", exampleLabel: "Example", example: "Regulatory claims validator", why: "Science has AI builders and its own budget." },
  ],
};

export const gateOutcomesFor = (detailId: string): GateOutcome[] | undefined => {
  const key = detailId.split("-")[0] as keyof typeof GATE_OUTCOMES;
  return GATE_OUTCOMES[key];
};
