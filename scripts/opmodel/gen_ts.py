import json, os, re
from model import export
import questions

SUPPORT_MODEL_PATH = os.path.normpath(
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "src", "lib", "supportModel.ts")
)

T = {
 "Tab 3 · TO one-pager (G3)": {"tab": "support", "screen": "sheet", "role": "TO", "tier": "T2"},
 "Tab 3 · TO one-pager (G5)": {"tab": "support", "screen": "sheet", "role": "TO", "tier": "T1"},
 "Tab 3 · TO one-pager (Where column)": {"tab": "support", "screen": "sheet", "role": "TO", "tier": "T1"},
 "Tab 3 · TO one-pager (G4 to G6)": {"tab": "support", "screen": "sheet", "role": "TO", "tier": "T1"},
 "Tab 3 · Data & AI one-pager (G4)": {"tab": "support", "screen": "sheet", "role": "DA", "tier": "T1"},
 "Tab 2 · the 4 steps": {"tab": "user"}, "Tab 2 · step 1": {"tab": "user"},
 "Tab 3 · the tier questions": {"tab": "support", "screen": "tier", "role": "TO"},
 "Tab 3 · self-service one-pager": {"tab": "support", "screen": "sheet", "role": "TO", "tier": "SS"},
 "Tab 3 · Value officer": {"tab": "support", "screen": "sheet", "role": "VO", "tier": "T1"},
 "Tab 3 · Data & AI": {"tab": "support", "screen": "sheet", "role": "DA", "tier": "T1"},
 "Tab 3 · LEX (OR.AI)": {"tab": "support", "screen": "sheet", "role": "LEX", "tier": "T1"},
 "Tab 3 · T3 one-pagers": {"tab": "support", "screen": "sheet", "role": "TO", "tier": "T3"},
 "Tab 1 · what it is": {"tab": "overview", "anchor": "what"},
 "Tab 1 · stream allocation": {"tab": "overview", "anchor": "what", "miro": "stream"},
 "Tab 1 · self-service": {"tab": "overview", "anchor": "what", "miro": "ss-register"},
 "Tab 1 · Build (step 1)": {"tab": "overview", "anchor": "what", "miro": "build-step-1"},
 "Tab 1 · gate G2": {"tab": "overview", "anchor": "what", "miro": "g2-T2"},
 "Tab 1 · Run (by mode)": {"tab": "overview", "anchor": "what", "miro": "run-1"},
 "Tab 1 · sandbox guardrails": {"tab": "overview", "anchor": "what", "miro": "build-ss-guardrails"},
 "Tab 1 · adoption & training": {"tab": "overview", "anchor": "what", "miro": "run-adoption"},
 "Tab 1 · G1 entry triggers": {"tab": "overview", "anchor": "what", "miro": "ss-check"},
 "Tab 1 · Pre-scale (to T2)": {"tab": "overview", "anchor": "what", "miro": "prescale"},
 "Tab 5 · committees": {"tab": "tocockpit", "anchor": "committees"},
 "Tab 5 · backlog": {"tab": "tocockpit", "anchor": "backlog"},
 "Tab 4 · committee matrix": {"tab": "cockpit", "anchor": "committees"},
 "Tab 4 · gate G3": {"tab": "cockpit", "gate": "G3"}, "Tab 4 · gate G4": {"tab": "cockpit", "gate": "G4"},
 "Tab 4 · gate G5": {"tab": "cockpit", "gate": "G5"}, "Tab 4 · gates G4 to G6": {"tab": "cockpit", "gate": "G4"},
}
cats = questions.export()
for c in cats:
    for q in c["qs"]:
        q["target"] = T[q["where"]] if q["where"] else None
        del q["href"]

# COCKPIT_GATES: kept as in the current file (the canvas Tab 4 no longer holds them)
prev = open(SUPPORT_MODEL_PATH).read()
gates = re.search(r"export const COCKPIT_GATES: GateDef\[\] = (.*);\n$", prev, re.S).group(1)

out = f"""// Generated from the operating model source (role pages, committee matrix, Gentiane's questions).
// Same content as the validated canvas mockup of 25 Nov 2026. Edit the source model, then regenerate.

export type TierId = "T1" | "T2" | "T3";
export type AnyTier = TierId | "SS";
export type RoleId = "TO" | "VO" | "PC" | "DA" | "LEX" | "AL" | "BS";
export type StageId = "G1" | "G2" | "G3" | "G4" | "Build" | "G5" | "Scale" | "G6";
export type Kind = "v" | "w" | "c" | "i" | "n";
export type MeetingCode = "D" | "P" | "A" | "W" | "I";
export type TabId = "overview" | "user" | "support" | "cockpit" | "tocockpit";

export interface SupportRole {{
  id: RoleId; name: string; full: string; blurb: string; mission: string;
  stages: Record<StageId, Record<TierId, [Kind, string, string]>>;
  decide: string[]; produce: string[]; modes: [string, string, string]; ss: [Kind, string];
}}
export interface Meeting {{
  id: string; name: string; cadence: string; status: string; tiers: string; note: string; others: string;
  cells: Partial<Record<string, Partial<Record<TierId, Partial<Record<RoleId, [MeetingCode, string]>>>>>>;
}}
export interface NavTarget {{ tab: TabId; anchor?: string; miro?: string; gate?: string; screen?: "role" | "tier" | "sheet"; role?: RoleId; tier?: AnyTier }}
export interface GentianeQuestion {{ text: string; s: "a" | "p" | "o"; answer: string; where: string; target: NavTarget | null }}
export interface QuestionCategory {{ title: string; qs: GentianeQuestion[] }}
export interface GateDef {{
  id: string; name: string; phase: string; type: string; human: boolean; decision: string;
  approver: string; forum: string; sla: string; criteria: [string, string][]; who: [string, string][];
}}

const MODEL = {json.dumps(export(), ensure_ascii=False, indent=1)} as unknown as {{ roles: SupportRole[]; meetings: Meeting[]; forum: Record<StageId, Record<TierId, string>> }};

export const SUPPORT_ROLES = MODEL.roles;
export const MEETINGS = MODEL.meetings;
export const FORUM = MODEL.forum;

export const GENTIANE_QUESTIONS: QuestionCategory[] = {json.dumps(cats, ensure_ascii=False, indent=1)};

export const COCKPIT_GATES: GateDef[] = {gates};
"""
open(SUPPORT_MODEL_PATH, "w").write(out)
print("ok", len(out))
