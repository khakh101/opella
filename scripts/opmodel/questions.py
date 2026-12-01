# Gentiane's questions, verbatim, with where the site answers them.
# status: a = answered, p = partly, o = open. href: artboard of the answer (the real site: tab + section anchor)
T1, T2, T3, T4, T5 = "Tab1.dc.html", "Tab2.dc.html", "Tab3.dc.html", "Tab4.dc.html", "Tab5.dc.html"
CATS = [
 ("Intake: what comes into AmplifAI, and what happens to the rest", [
  ("How do we govern incoming AI initiatives?", "a", "One charter and an agent triage at G1, then G2 to G6. The charter is a short form pre-filled by an agent, covering the need, users, expected value, tools, three routing questions and a risk self-assessment. The agent triage (G1, automatic) checks that the charter is complete and not a duplicate, sets the OR.AI risk level and routes the idea to a tier or self-service; the Transformation Office is informed in the cockpit.", "Tab 2 · the 4 steps", T2),
  ("Do we have one entry point for the business, so people don't have to work out whether to go to AmplifAI, OR.AI or their function?", "p",
   "Yes: one charter, filled in with an agent in the BO experience, is the single front door. It carries the value case and the OR.AI risk self-assessment, feeds Butterfly demand management, and is completed before Simple execution starts (Simple reuses the charter from Initiation). The business does not choose between AmplifAI, OR.AI and its function: the agent triage at G1 routes the idea. Three sorting layers then coexist, each with its own job: AmplifAI tiers at Framing and delivery mode at Build, the Butterfly stream for governance, and Simple for project execution. Open: how Simple's own project sorting maps to the AmplifAI tiers.", "Tab 2 · step 1", T2),
  ("What sends an initiative to AmplifAI governance (size, impact, maturity, cross-functional or global reach, number of users)? We need a simple decision tree that people can apply themselves.", "a",
   "The three tier questions: big bet or more than €500k (T1); approved tools under €50k (self-service); pilot proven with reach (T2, €200k to €500k), otherwise T3 fast lane (€50k to €200k). The amount decides the tier.", "Tab 3 · the tier questions", T3),
  ("What happens to initiatives that don't meet the threshold? Who owns them (the function, the TO, Digital)? How do they stay visible so we can still track their value? What do we agree stays in the function's own tracking?", "p",
   "Personal use (one user, own workspace, no external data or system links, light tokens) stays outside the process. Self-service (< €50k): the function owns it, one registry line, a quarterly value pulse. Open: exact consumption cutoff for local tracking.", "Tab 3 · self-service one-pager", T3),
  ("How do we handle edge cases like AI modules added to SaaS tools we already have (for example Workday), Copilot agents, and the flow of ideas and pilots from the MS.AI factory?", "p",
   "Personal Copilot agents stay outside; shared Copilot agents and approved SaaS AI features under €50k go to self-service. New or bought SaaS tools above €50k enter at G1 under Mode 3 (Enable me), with a Design Authority fit check and OR.AI review. Open: the MS.AI factory flow.", "Tab 1 · self-service", T1),
 ]),
 ("Prioritisation of initiatives outside the big bets, and delivery capacity", [
  ("The big bets set the enterprise-level priorities. For AI initiatives outside the big bets, how do we decide which ones get enterprise priority and support, and which stay with the functions?", "a",
   "G3 prioritisation formula: 30% value, 20% strategic fit, 20% reach and reuse, 20% feasibility, risk and effort (10%) scored inversely. Below cut-off and self-service stay with the functions.", "Tab 3 · TO one-pager (G3)", T3),
  ("Digital support needs to follow these priorities, and teams already have more requests than they can support well. How do we match the demand we create with delivery capacity, so the intake doesn't turn into a bottleneck?", "p",
   "Quarterly capacity split (60% big bets, 25% fast lane and T2, 15% enablement) and arbitration at the Portfolio board; overflow moves to Enable me, function-paid partners or one ranked queue (25 hub engineers today, ~7 UCs per mode). Open: final calibrated figures.", "Tab 3 · TO one-pager (G3)", T3),
 ]),
 ("Governance of use cases validated within AmplifAI", [
  ("Once a use case is validated, who owns it: the business sponsor, the use case owner, the delivery lead (Digital, Artefact, a partner)? How does this connect to the bet sponsor and owner model we are working on?", "a",
   "Sponsor is fixed by tier: C-level bet sponsor for T1 (carries business case, funding and quarterly review), business owner for T2, T3 and self-service. The business owner owns the framing (need, business case, acceptance criteria), supported by the AI catalyst, and stays the owner as Product owner (BO/PO) from G4 through Run (the user owns self-service); delivery lead follows the G4 mode.", "Tab 1 · Build (step 1)", T1),
  ("Which forums steer delivery, and how often (stream steercos, AmplifAI steerco)? What does each one decide, and what gets escalated?", "a",
   "Each support function validates its part ahead of the Portfolio board, which then decides feasibility (G2), priority (G3) and mode (G4), at distinct passes. Cadences: Portfolio board weekly for T1 and biweekly for T2 and T3; SteerCo monthly, for T1 only; stream meetings monthly for T1 and T2 (RAG follow-up); cross-stream meeting quarterly and optional, for T1 bets across several streams. Escalation goes from stream to Portfolio board to SteerCo.", "Tab 5 · committees", T5),
  ("What are the gates after validation (design, pilot, scale, run)? What are the criteria to go ahead, pause or stop a use case?", "a",
   "G4 (mode and budget), G5 (scale) and G6 (run), each with value, complexity, risk and adoption criteria. Pause is not defined as a separate outcome.", "Tab 3 · TO one-pager (G4 to G6)", T3),
  ("How is Butterfly leveraged?", "a",
   "Right after G1, each use case is allocated to a Butterfly stream (stream allocation assessment), then goes through the existing Butterfly committees: Portfolio board, SteerCo for T1. AmplifAI adds only one optional meeting: the cross-stream meeting.", "Tab 1 · stream allocation", T1),
  ("How are validated use cases funded and staffed? Who decides when they compete for the same Digital or data capacity?", "a",
   "T1 big bets are funded centrally; T2 (tranches), T3 (sprint envelope) and self-service sit in function or envelope budgets, and the function P&L funds all run costs (tokens included). Data & AI composes the squad at G4; the Portfolio board arbitrates capacity.", "Tab 3 · Data & AI one-pager (G4)", T3),
  ("What happens when the data or tech foundations are not ready yet? Do we set a cut-off, or start with a version that works without them?", "p",
   "Foundation gaps are classified at G1 and reviewed at G2: missing foundations mean re-scope or park until ready (while sandbox experiments test on synthetic data, and rollout checks regional foundations). Open: fixed numerical cut-off rule.", "Tab 1 · gate G2", T1),
  ("How do we track value against the business case once the use case is live (baseline, KPIs, link to the value creation plan)? Who signs off that the value was delivered?", "p",
   "The Value officer keeps the baseline using Butterfly's value ledger and FNC process; Finance referees at 6 and 12 months, and G3 scores Value Creation Plan (VCP) fit (20%). Open: detailed reconciliation into corporate VCP accounting.", "Tab 3 · Value officer", T3),
  ("Who runs the solution after go-live (support, monitoring, running costs)?", "a",
   "It depends on the G4 mode: Data & AI runs Mode 1, a shared squad shares Mode 2, the function runs Mode 3 (Data & AI audits) and the user runs self-service (agents monitor). The BO/PO owns run cost (tokens included) in the function P&L; G6 tracks cost against value.", "Tab 1 · Run (by mode)", T1),
 ]),
 ("Experimentation: the sandbox", [
  ("Is the sandbox live for experimentation? What is already available, for whom, and under what guardrails?", "p",
   "Three levels: approved tools (Copilot, OpellaGPT; AI for All basics), builder sandbox (time-boxed workspaces on synthetic data; sandbox passport) and ODP via the AI Portfolio Board. Five guardrails apply at every level (OR.AI check, no prod connections, no external sharing, cost caps, registry entry). Open: whether Level 2 sandbox is live today.", "Tab 1 · sandbox guardrails", T1),
  ("How do we communicate and train people on it?", "a",
   "Communication is run by the Adoption lead, Regional relays, Internal comm. and AI Catalysts (ExCo cascade, kick-offs, launch kits, Agent Days, Cafés IA, Demo Days). Training uses AI Academy tracks (AI for All basics, function tracks, mandatory e-learning, quiz and sandbox passport for builders), co-building and office hours.", "Tab 1 · adoption & training", T1),
 ]),
 ("From sandbox to scale", [
  ("How do we govern what moves from the sandbox to scale? What are the gates, and who decides at each one?", "a",
   "T3 and self-service first return to Framing for the T2 assessment (G2 to G4); G5 is the scale gate for T1 (SteerCo) and T2 (Program Sponsors).", "Tab 3 · TO one-pager (G5)", T3),
  ("How do we govern the requests that come up once people experiment with ODP?", "a",
   "ODP (AI Launchpad / ODP in the TO cockpit backlog, Sandbox Level 3) holds governed data products accessed via the AI Portfolio Board. Experiments enter AmplifAI at G1 with a one-page canvas if they need prod data or integration, 50+ users, hub support, > €50k or sensitive data; data requests bundle into one Data & AI backlog.", "Tab 1 · G1 entry triggers", T1),
  ("At what point does an experiment need a business case and go into the AmplifAI process?", "a",
   "Above self-service (approved tools, under €50k) the business case depends on the tier: T3 (€50k to €200k) a one-page canvas; T2 (€200k to €500k, proven pilot with reach) a light business case; T1 (above €500k or a big bet) the full business case.", "Tab 3 · the tier questions", T3),
 ]),
 ("Not only big bets: quick value from smaller initiatives", [
  ("How do we make sure we don't focus only on big bets, and leave room for smaller initiatives that bring value quickly?", "a",
   "T3 fast lane and self-service, with 25% of hub capacity kept for the fast lane.", "Tab 1 · what it is", T1),
  ("Can we have a light, fast lane for small and medium initiatives that still tracks value, without the full big bet process?", "a",
   "T3: one-page canvas, 6 to 8 week POC, the Portfolio board (biweekly) as the only committee for G2 Feasibility, G3 Priority and G4 Mode, with no stream meeting or SteerCo. At G5 the Design Authority signs off first, then the Portfolio board decides to scale or stop; value is checked at G5.", "Tab 3 · T3 one-pagers", T3),
 ]),
 ("Sharing and reuse", [
  ("How do we share what has been built in the sandbox so others can use it?", "p",
   "Any build shared beyond one person declares at G1 and logs in the AI registry (checked at intake, 20% reuse weight at G3); FDEs feed reusable components back to the hub, and Demo Days showcase wins. To scale across teams, self-service returns to Framing for T2 assessment. Open: direct user catalog search.", "Tab 1 · Pre-scale (to T2)", T1),
  ("How do we set up and maintain a registry of approved AI solutions and use cases, so we don't assess or build the same thing twice?", "p",
   "Self-service and sandbox builds each log a registry line, reuse weighs 20% at G3 and the Charter agent scans for duplicates at G1. Data & AI's AI governance role and the TO Risk triage / AI governance lead maintain it. Open: whether all employees can search it directly.", "Tab 3 · TO one-pager (G3)", T3),
 ]),
 ("Link with OR.AI", [
  ("Which comes first, the AmplifAI value and priority review or the OR.AI responsible AI assessment? Can we combine them into one intake form, with a short self-assessment that flags only the few high-risk cases for a full review?", "a",
   "Both at once: one charter with the value case and the risk self-assessment. Low risk: standard guardrails; medium: light review in 5 days; high: full review.", "Tab 2 · step 1", T2),
  ("How do we keep monitoring risk and compliance after go-live, not only at the first gate?", "a",
   "LEX (OR.AI) reviews again at G5 and monitors after go-live at G6.", "Tab 3 · LEX (OR.AI)", T3),
 ]),
]

def export():
    return [{"title": t, "qs": [{"text": q[0], "s": q[1], "answer": q[2], "where": q[3], "href": q[4]} for q in qs]} for t, qs in CATS]

if __name__ == "__main__":
    from collections import Counter
    c = Counter(q[1] for _, qs in CATS for q in qs)
    print(sum(c.values()), dict(c))
    for _, qs in CATS:
        for q in qs:
            assert (q[1] == "o") == (q[4] == ""), q[0]
