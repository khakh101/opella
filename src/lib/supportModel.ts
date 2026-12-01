// Generated from the operating model source (role pages, committee matrix, Gentiane's questions).
// Same content as the validated canvas mockup of 25 Nov 2026. Edit the source model, then regenerate.

export type TierId = "T1" | "T2" | "T3";
export type AnyTier = TierId | "SS";
export type RoleId = "TO" | "VO" | "PC" | "DA" | "LEX" | "AL" | "BS";
export type StageId = "G1" | "G2" | "G3" | "G4" | "Build" | "G5" | "Scale" | "G6";
export type Kind = "v" | "w" | "c" | "i" | "n";
export type MeetingCode = "D" | "P" | "A" | "W" | "I";
export type TabId = "overview" | "user" | "support" | "cockpit" | "tocockpit";

export interface SupportRole {
  id: RoleId; name: string; full: string; blurb: string; mission: string;
  stages: Record<StageId, Record<TierId, [Kind, string, string]>>;
  decide: string[]; produce: string[]; modes: [string, string, string]; ss: [Kind, string];
}
export interface Meeting {
  id: string; name: string; cadence: string; status: string; tiers: string; note: string; others: string;
  cells: Partial<Record<string, Partial<Record<TierId, Partial<Record<RoleId, [MeetingCode, string]>>>>>>;
}
export interface NavTarget { tab: TabId; anchor?: string; miro?: string; gate?: string; screen?: "role" | "tier" | "sheet"; role?: RoleId; tier?: AnyTier }
export interface GentianeQuestion { text: string; s: "a" | "p" | "o"; answer: string; where: string; target: NavTarget | null }
export interface QuestionCategory { title: string; qs: GentianeQuestion[] }
export interface GateDef {
  id: string; name: string; phase: string; type: string; human: boolean; decision: string;
  approver: string; forum: string; sla: string; criteria: [string, string][]; who: [string, string][];
}

const MODEL = {
 "roles": [
  {
   "id": "TO",
   "name": "TO",
   "full": "Transformation Office",
   "blurb": "Runs the front door, the forums and the portfolio.",
   "mission": "You run the front door and the forums, and you take the go or no-go at most gates.",
   "stages": {
    "G1": {
     "T1": [
      "i",
      "Automatic gate: the agent triages the idea and routes it. You are informed in the cockpit; the real triage comes after G2.",
      "Agent triage"
     ],
     "T2": [
      "i",
      "Automatic gate: the agent triages the idea and routes it. You are informed in the cockpit; the real triage comes after G2.",
      "Agent triage"
     ],
     "T3": [
      "i",
      "Automatic gate: the agent triages the idea and routes it. You are informed in the cockpit; the real triage comes after G2.",
      "Agent triage"
     ]
    },
    "G2": {
     "T1": [
      "w",
      "Check that each support function has validated its part of the business case, then take the use case to the Portfolio board for the feasibility go.",
      "Value officer, P&C, Adoption lead, LEX (OR.AI), Data & AI"
     ],
     "T2": [
      "w",
      "Check that each support function has validated its part of the business case, then take the use case to the Portfolio board for the feasibility go.",
      "Value officer, P&C, Adoption lead, LEX (OR.AI), Data & AI"
     ],
     "T3": [
      "w",
      "Check that each support function has validated its part of the business case, then take the use case to the Portfolio board for the feasibility go.",
      "Value officer, P&C, LEX (OR.AI), Data & AI"
     ]
    },
    "G3": {
     "T1": [
      "v",
      "Prioritise the bet at the Portfolio board, then present it at SteerCo, which validates it. If it spans several streams, it can also go to the AmplifAI cross-stream meeting (optional).",
      "Portfolio board, SteerCo members, Value officer, Data & AI"
     ],
     "T2": [
      "v",
      "Prioritise at the Portfolio board: place the initiative in the enterprise backlog against value, fit and hub capacity.",
      "Portfolio board, Value officer, Data & AI"
     ],
     "T3": [
      "v",
      "Prioritise the fast lane at the Portfolio board: yes or no.",
      "Portfolio board, Value officer, Data & AI"
     ]
    },
    "G4": {
     "T1": [
      "v",
      "Validate the mode with Data & AI at the Portfolio board, with the other functions in support.",
      "Data & AI, Value officer, LEX (OR.AI), Adoption lead"
     ],
     "T2": [
      "v",
      "Validate the mode with Data & AI at the Portfolio board, with the other functions in support.",
      "Data & AI, Value officer, LEX (OR.AI), Adoption lead"
     ],
     "T3": [
      "v",
      "Validate the mode with Data & AI at the Portfolio board, with the other functions in support.",
      "Data & AI, Value officer, LEX (OR.AI)"
     ]
    },
    "Build": {
     "T1": [
      "w",
      "Follow progress in the monthly stream RAG and handle escalations at the weekly Portfolio board.",
      "Stream lead, Data & AI, Adoption lead"
     ],
     "T2": [
      "w",
      "Follow progress in the monthly stream RAG and handle escalations at the biweekly Portfolio board.",
      "Stream lead, Data & AI, Adoption lead"
     ],
     "T3": [
      "w",
      "Run the 6 to 8 week POC follow-up at the board.",
      "Data & AI, requester"
     ]
    },
    "G5": {
     "T1": [
      "v",
      "Once the Design Authority has signed off the architecture, pre-approve at the stream meeting, then take the scale decision to SteerCo.",
      "SteerCo, Value officer, P&C, LEX (OR.AI), Adoption lead"
     ],
     "T2": [
      "v",
      "Pre-approve at the stream meeting, then prepare the recommendation at the AI Portfolio Board; Program Sponsors (CDO and CFO) approve.",
      "Program Sponsors, Value officer, P&C, LEX (OR.AI), Adoption lead"
     ],
     "T3": [
      "v",
      "Scale or stop at the AI Portfolio Board, after the T2 assessment back in Framing.",
      "Value officer, P&C, LEX (OR.AI), Adoption lead"
     ]
    },
    "Scale": {
     "T1": [
      "c",
      "Track the roll-out and adoption with the function.",
      "Adoption lead, function"
     ],
     "T2": [
      "c",
      "Track the roll-out and adoption with the function.",
      "Adoption lead, function"
     ],
     "T3": [
      "c",
      "Track the roll-out and adoption with the function.",
      "Adoption lead, function"
     ]
    },
    "G6": {
     "T1": [
      "v",
      "Decide: continue, scale, re-scope or stop.",
      "Value officer, Data & AI, Adoption lead"
     ],
     "T2": [
      "v",
      "Decide: continue, scale, re-scope or stop.",
      "Value officer, Data & AI, Adoption lead"
     ],
     "T3": [
      "v",
      "Decide: continue, scale, re-scope or stop.",
      "Value officer, Data & AI, Adoption lead"
     ]
    }
   },
   "decide": [
    "Priority at the Portfolio board (G3)",
    "The mode, with Data & AI (G4)",
    "The scale decision and continue or stop (G5, G6)"
   ],
   "produce": [
    "Forum agendas and decisions",
    "The enterprise backlog and portfolio view",
    "Escalations to SteerCo"
   ],
   "modes": [
    "The mode changes little for your role.",
    "The mode changes little for your role.",
    "The mode changes little for your role."
   ],
   "ss": [
    "i",
    "The agent routes self-service at G1 and you see it in the cockpit. Then you only see the registry line and the quarterly value pulse."
   ]
  },
  {
   "id": "VO",
   "name": "Value officer",
   "full": "Value officer",
   "blurb": "Keeps the baseline, tracks value, calls retirement.",
   "mission": "You keep the value honest, from the first baseline to the value ledger. Finance referees.",
   "stages": {
    "G1": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G2": {
     "T1": [
      "v",
      "Before the Portfolio board: build and validate the value baseline of the full business case and how value will be measured. Finance validates the figures.",
      "Finance BP, requester"
     ],
     "T2": [
      "v",
      "Before the Portfolio board: build and validate the value range of the business case. Finance validates the figures.",
      "Finance BP, requester"
     ],
     "T3": [
      "v",
      "Before the Portfolio board: validate the value hypothesis on the one-page canvas.",
      "Requester"
     ]
    },
    "G3": {
     "T1": [
      "c",
      "Provide the value score used at the Portfolio board. It weighs 30% of the G3 priority score (Value 30%, Strategic fit 20%, Reach 20%, Feasibility 20%, Risk 10%).",
      "TO, Portfolio board"
     ],
     "T2": [
      "c",
      "Provide the value score used at the Portfolio board. It weighs 30% of the G3 priority score (Value 30%, Strategic fit 20%, Reach 20%, Feasibility 20%, Risk 10%).",
      "TO, Portfolio board"
     ],
     "T3": [
      "c",
      "Provide the value score used at the Portfolio board. It weighs 30% of the G3 priority score (Value 30%, Strategic fit 20%, Reach 20%, Feasibility 20%, Risk 10%).",
      "TO, Portfolio board"
     ]
    },
    "G4": {
     "T1": [
      "c",
      "At the Portfolio board, check that funding follows the lane: full business case, tranches or sprint envelope.",
      "Data & AI, TO"
     ],
     "T2": [
      "c",
      "At the Portfolio board, check that funding follows the lane: full business case, tranches or sprint envelope.",
      "Data & AI, TO"
     ],
     "T3": [
      "c",
      "At the Portfolio board, check that funding follows the lane: full business case, tranches or sprint envelope.",
      "Data & AI, TO"
     ]
    },
    "Build": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G5": {
     "T1": [
      "v",
      "Confirm the pilot KPIs against the baseline and the revised value range.",
      "Finance BP, TO, business owner"
     ],
     "T2": [
      "v",
      "Write the light business case and confirm the pilot KPIs against the baseline.",
      "Finance BP, TO, business owner"
     ],
     "T3": [
      "v",
      "Confirm the POC KPIs against the value hypothesis.",
      "TO, business owner"
     ]
    },
    "Scale": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G6": {
     "T1": [
      "v",
      "Confirm realised value against the baseline in the value ledger, at 6 and 12 months. Call retirement when value fades.",
      "Finance BP, TO"
     ],
     "T2": [
      "v",
      "Confirm realised value against the baseline in the value ledger, at 6 and 12 months. Call retirement when value fades.",
      "Finance BP, TO"
     ],
     "T3": [
      "v",
      "Confirm realised value against the baseline in the value ledger, at 6 and 12 months. Call retirement when value fades.",
      "Finance BP, TO"
     ]
    }
   },
   "decide": [
    "Whether the value case holds, with Finance (G2)",
    "Pilot KPIs against the baseline (G5)",
    "Realised value and retirement (G6)"
   ],
   "produce": [
    "Value baseline and measurement method",
    "Value score for prioritisation",
    "Value ledger and reviews at 6 and 12 months"
   ],
   "modes": [
    "The mode changes little for your role.",
    "The mode changes little for your role.",
    "The mode changes little for your role."
   ],
   "ss": [
    "c",
    "You read the quarterly value pulse from the registry."
   ]
  },
  {
   "id": "PC",
   "name": "P&C counterpart",
   "full": "P&C counterpart",
   "blurb": "Assesses the people impact: jobs, skills, workforce.",
   "mission": "You assess what the use case changes for jobs, skills and the workforce, and prepare the people side.",
   "stages": {
    "G1": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G2": {
     "T1": [
      "v",
      "Before the Portfolio board: run and validate the full Change Impact Assessment, on the Butterfly template adjusted for AI: affected jobs, user count, skills, process redesign yes or no.",
      "Requester, Adoption lead"
     ],
     "T2": [
      "v",
      "Before the Portfolio board: run and validate the full Change Impact Assessment, on the Butterfly template adjusted for AI: affected jobs, user count, skills, process redesign yes or no.",
      "Requester, Adoption lead"
     ],
     "T3": [
      "v",
      "Before the Portfolio board: run and validate a light impact scan: affected jobs and user count.",
      "Requester"
     ]
    },
    "G3": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G4": {
     "T1": [
      "i",
      "Informed: your assessment from G2 shapes the squad and the plan.",
      "Data & AI"
     ],
     "T2": [
      "i",
      "Informed: your assessment from G2 shapes the squad and the plan.",
      "Data & AI"
     ],
     "T3": [
      "i",
      "Informed: your assessment from G2 shapes the squad and the plan.",
      "Data & AI"
     ]
    },
    "Build": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G5": {
     "T1": [
      "v",
      "Validate the revised assessment and the HR workforce impact before scaling.",
      "TO, Adoption lead"
     ],
     "T2": [
      "v",
      "Validate the revised assessment and the HR workforce impact before scaling.",
      "TO, Adoption lead"
     ],
     "T3": [
      "v",
      "Validate the revised assessment and the HR workforce impact before scaling.",
      "TO, Adoption lead"
     ]
    },
    "Scale": {
     "T1": [
      "w",
      "Support upskilling, role changes and social dialogue.",
      "Adoption lead, function"
     ],
     "T2": [
      "w",
      "Support upskilling, role changes and social dialogue.",
      "Adoption lead, function"
     ],
     "T3": [
      "w",
      "Support upskilling, role changes and social dialogue.",
      "Adoption lead, function"
     ]
    },
    "G6": {
     "T1": [
      "c",
      "Consulted on the people side when adoption lags.",
      "TO, Adoption lead"
     ],
     "T2": [
      "c",
      "Consulted on the people side when adoption lags.",
      "TO, Adoption lead"
     ],
     "T3": [
      "c",
      "Consulted on the people side when adoption lags.",
      "TO, Adoption lead"
     ]
    }
   },
   "decide": [
    "Whether the people impact of the business case is acceptable (G2)",
    "Whether the workforce impact is acceptable to scale (G5)"
   ],
   "produce": [
    "Change Impact Assessment (G2), on the Butterfly template adjusted for AI",
    "HR workforce impact assessment (G5)",
    "Upskilling and social dialogue inputs (Scale)"
   ],
   "modes": [
    "The mode changes little for your role.",
    "The mode changes little for your role.",
    "The mode changes little for your role."
   ],
   "ss": [
    "n",
    "Not involved in the self-service path."
   ]
  },
  {
   "id": "DA",
   "name": "Data & AI",
   "full": "Data & AI",
   "blurb": "Platform, standards and builders: readiness, build, run.",
   "mission": "You check readiness, lock the mode and the architecture, then build, scale and run.",
   "stages": {
    "G1": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G2": {
     "T1": [
      "v",
      "Before the Portfolio board: assess and validate tech and data readiness; flag foundation gaps.",
      "Requester, architects"
     ],
     "T2": [
      "v",
      "Before the Portfolio board: assess and validate tech and data readiness; flag foundation gaps.",
      "Requester, architects"
     ],
     "T3": [
      "v",
      "Before the Portfolio board: assess and validate tech and data readiness; flag foundation gaps.",
      "Requester, architects"
     ]
    },
    "G3": {
     "T1": [
      "c",
      "Confirm hub capacity at the Portfolio board.",
      "TO, Portfolio board"
     ],
     "T2": [
      "c",
      "Confirm hub capacity at the Portfolio board.",
      "TO, Portfolio board"
     ],
     "T3": [
      "c",
      "Confirm hub capacity at the Portfolio board.",
      "TO, Portfolio board"
     ]
    },
    "G4": {
     "T1": [
      "v",
      "Decide the mode with the TO at the Portfolio board; lock make-or-buy, architecture and squad, then release the build budget.",
      "TO, Portfolio board"
     ],
     "T2": [
      "v",
      "Decide the mode with the TO at the Portfolio board; lock make-or-buy, architecture and squad, then release the build budget.",
      "TO, Portfolio board"
     ],
     "T3": [
      "v",
      "Decide the mode with the TO at the Portfolio board; lock make-or-buy, architecture and squad, then release the build budget.",
      "TO, Portfolio board"
     ]
    },
    "Build": {
     "T1": [
      "w",
      "Build the POC with pooled engineers and data scientists. Your effort depends on the mode.",
      "Requester, AI builders"
     ],
     "T2": [
      "w",
      "Build the POC with pooled engineers and data scientists. Your effort depends on the mode.",
      "Requester, AI builders"
     ],
     "T3": [
      "w",
      "Build the POC with pooled engineers and data scientists. Your effort depends on the mode.",
      "Requester, AI builders"
     ]
    },
    "G5": {
     "T1": [
      "w",
      "Bring the actual build cost and the scale architecture to the Design Authority for sign-off, before the Portfolio board takes G5. Name the run owner.",
      "Design Authority, TO"
     ],
     "T2": [
      "w",
      "Bring the actual build cost and the scale architecture to the Design Authority for sign-off, before the Portfolio board takes G5. Name the run owner.",
      "Design Authority, TO"
     ],
     "T3": [
      "w",
      "Bring the actual build cost and the scale architecture to the Design Authority for sign-off, before the Portfolio board takes G5. Name the run owner.",
      "Design Authority, TO"
     ]
    },
    "Scale": {
     "T1": [
      "w",
      "Deploy and document; train the users with the Adoption lead.",
      "Adoption lead, function"
     ],
     "T2": [
      "w",
      "Deploy and document; train the users with the Adoption lead.",
      "Adoption lead, function"
     ],
     "T3": [
      "w",
      "Deploy and document; train the users with the Adoption lead.",
      "Adoption lead, function"
     ]
    },
    "G6": {
     "T1": [
      "w",
      "Run and maintain: token cost, infrastructure, model drift and bugs.",
      "Run owner, Value officer"
     ],
     "T2": [
      "w",
      "Run and maintain: token cost, infrastructure, model drift and bugs.",
      "Run owner, Value officer"
     ],
     "T3": [
      "w",
      "Run and maintain: token cost, infrastructure, model drift and bugs.",
      "Run owner, Value officer"
     ]
    }
   },
   "decide": [
    "Tech and data readiness (G2)",
    "The mode with the TO, make-or-buy, architecture and budget release (G4)"
   ],
   "produce": [
    "Architecture decision record",
    "Squad and tech sizing",
    "The POC, the deployment and the run set-up"
   ],
   "modes": [
    "You build and run it. The function frames the need and tests the result.",
    "You build it with the function's AI builder; the work is shared.",
    "You enable: platform, standards and coaching. The function builds."
   ],
   "ss": [
    "c",
    "The Design Authority checks the fit of a new tool, only when one is evaluated."
   ]
  },
  {
   "id": "LEX",
   "name": "LEX (OR.AI)",
   "full": "LEX, responsible-AI review (OR.AI)",
   "blurb": "Legal and responsible-AI review, based on risk.",
   "mission": "You review legal and responsible-AI risk. The depth of your review follows the OR.AI risk tier.",
   "stages": {
    "G1": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G2": {
     "T1": [
      "v",
      "Before the Portfolio board: risk triage: confirm the OR.AI tier and set the pre-build conditions. Low: standard guardrails. Medium: light review in 5 days. High: full review before real data.",
      "Legal counsel or DPO, Data & AI"
     ],
     "T2": [
      "v",
      "Before the Portfolio board: risk triage: confirm the OR.AI tier and set the pre-build conditions. Low: standard guardrails. Medium: light review in 5 days. High: full review before real data.",
      "Legal counsel or DPO, Data & AI"
     ],
     "T3": [
      "v",
      "Before the Portfolio board: risk triage: confirm the OR.AI tier and set the pre-build conditions. Low: standard guardrails. Medium: light review in 5 days. High: full review before real data.",
      "Legal counsel or DPO, Data & AI"
     ]
    },
    "G3": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G4": {
     "T1": [
      "c",
      "Your guardrails are locked into the build plan at the Portfolio board.",
      "Data & AI, TO"
     ],
     "T2": [
      "c",
      "Your guardrails are locked into the build plan at the Portfolio board.",
      "Data & AI, TO"
     ],
     "T3": [
      "c",
      "Your guardrails are locked into the build plan at the Portfolio board.",
      "Data & AI, TO"
     ]
    },
    "Build": {
     "T1": [
      "c",
      "Answer guardrail questions. High risk: full review before any real data.",
      "Data & AI, requester"
     ],
     "T2": [
      "c",
      "Answer guardrail questions. High risk: full review before any real data.",
      "Data & AI, requester"
     ],
     "T3": [
      "c",
      "Answer guardrail questions. High risk: full review before any real data.",
      "Data & AI, requester"
     ]
    },
    "G5": {
     "T1": [
      "v",
      "Secondary review: clear, with conditions, or blocked.",
      "TO, Data & AI"
     ],
     "T2": [
      "v",
      "Secondary review: clear, with conditions, or blocked.",
      "TO, Data & AI"
     ],
     "T3": [
      "v",
      "Secondary review: clear, with conditions, or blocked.",
      "TO, Data & AI"
     ]
    },
    "Scale": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G6": {
     "T1": [
      "w",
      "Monitor risk and compliance after go-live; check for a tier change.",
      "Run owner, TO"
     ],
     "T2": [
      "w",
      "Monitor risk and compliance after go-live; check for a tier change.",
      "Run owner, TO"
     ],
     "T3": [
      "w",
      "Monitor risk and compliance after go-live; check for a tier change.",
      "Run owner, TO"
     ]
    }
   },
   "decide": [
    "OR.AI tier and pre-build conditions (G2)",
    "Clear, with conditions, or blocked before scale (G5)"
   ],
   "produce": [
    "Risk triage outcome",
    "Secondary review decision",
    "Post-live compliance checks"
   ],
   "modes": [
    "The mode changes little for your role.",
    "The mode changes little for your role.",
    "The mode changes little for your role."
   ],
   "ss": [
    "c",
    "Standard guardrails apply; agents screen and monitor each request."
   ]
  },
  {
   "id": "AL",
   "name": "Adoption lead",
   "full": "Adoption lead",
   "blurb": "Adoption plans: nothing goes live without one.",
   "mission": "You make sure people use what is built: no use case goes live without an adoption plan.",
   "stages": {
    "G1": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G2": {
     "T1": [
      "v",
      "Before the Portfolio board: validate the adoption angle of the business case: users, sites, adoption risk.",
      "P&C counterpart, requester"
     ],
     "T2": [
      "v",
      "Before the Portfolio board: validate the adoption angle of the business case: users, sites, adoption risk.",
      "P&C counterpart, requester"
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G3": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G4": {
     "T1": [
      "c",
      "At the Portfolio board, agree how adoption will be measured; start the adoption plan.",
      "Data & AI, TO"
     ],
     "T2": [
      "c",
      "At the Portfolio board, agree how adoption will be measured; start the adoption plan.",
      "Data & AI, TO"
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "Build": {
     "T1": [
      "w",
      "Build the adoption plan; join the user tests.",
      "Product owner, Data & AI"
     ],
     "T2": [
      "w",
      "Build the adoption plan; join the user tests.",
      "Product owner, Data & AI"
     ],
     "T3": [
      "c",
      "Join the user test of the POC.",
      "Requester, Data & AI"
     ]
    },
    "G5": {
     "T1": [
      "w",
      "Bring the formal adoption plan; scale is not approved without it.",
      "TO, P&C counterpart"
     ],
     "T2": [
      "w",
      "Bring the formal adoption plan; scale is not approved without it.",
      "TO, P&C counterpart"
     ],
     "T3": [
      "w",
      "Bring the formal adoption plan; scale is not approved without it.",
      "TO, P&C counterpart"
     ]
    },
    "Scale": {
     "T1": [
      "w",
      "Train the users and run the adoption plan.",
      "Data & AI, function"
     ],
     "T2": [
      "w",
      "Train the users and run the adoption plan.",
      "Data & AI, function"
     ],
     "T3": [
      "w",
      "Train the users and run the adoption plan.",
      "Data & AI, function"
     ]
    },
    "G6": {
     "T1": [
      "w",
      "Track active use against target; if it lags, run one relaunch sprint.",
      "TO, Value officer"
     ],
     "T2": [
      "w",
      "Track active use against target; if it lags, run one relaunch sprint.",
      "TO, Value officer"
     ],
     "T3": [
      "w",
      "Track active use against target; if it lags, run one relaunch sprint.",
      "TO, Value officer"
     ]
    }
   },
   "decide": [
    "The adoption angle of the business case (G2)",
    "Whether the adoption plan is ready to scale (you bring it; the TO decides)"
   ],
   "produce": [
    "Adoption measures (G4)",
    "Adoption plan (G5)",
    "Training and adoption tracking (Scale, G6)"
   ],
   "modes": [
    "The hub-led build comes with your adoption plan for the function.",
    "You build the adoption plan together with the function.",
    "The function owns adoption; you coach and provide the playbook."
   ],
   "ss": [
    "n",
    "Not involved: the function owns adoption."
   ]
  },
  {
   "id": "BS",
   "name": "Business sponsor",
   "full": "Business sponsor",
   "blurb": "Backs the use case and stays owner of its value.",
   "mission": "You sponsor the use case for the business and stay the owner of its value, from the business case to the value review.",
   "stages": {
    "G1": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G2": {
     "T1": [
      "c",
      "Before the Portfolio board: confirm the business need and name the business owner of the value.",
      "Requester, Value officer"
     ],
     "T2": [
      "c",
      "Before the Portfolio board: confirm the business need and name the business owner of the value.",
      "Requester, Value officer"
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G3": {
     "T1": [
      "c",
      "Back the priority of the bet with the TO, ahead of the Portfolio board and SteerCo.",
      "TO, Stream lead"
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G4": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "Build": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G5": {
     "T1": [
      "c",
      "Consulted on the scale case before the stream meeting and SteerCo; you stay the owner of the value.",
      "TO, Stream lead, Value officer"
     ],
     "T2": [
      "i",
      "Informed of the scale recommendation before the Program Sponsors decide.",
      "TO"
     ],
     "T3": [
      "i",
      "Informed of the scale or stop decision.",
      "TO"
     ]
    },
    "Scale": {
     "T1": [
      "n",
      "",
      ""
     ],
     "T2": [
      "n",
      "",
      ""
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    },
    "G6": {
     "T1": [
      "i",
      "Informed of the realised value against the baseline.",
      "Value officer, TO"
     ],
     "T2": [
      "i",
      "Informed of the realised value against the baseline.",
      "Value officer, TO"
     ],
     "T3": [
      "n",
      "",
      ""
     ]
    }
   },
   "decide": [
    "Whether to back the use case as its business sponsor"
   ],
   "produce": [
    "Business ownership of the value",
    "Sponsorship at the Portfolio board and SteerCo when needed"
   ],
   "modes": [
    "The mode changes little for your role.",
    "The mode changes little for your role.",
    "The mode changes little for your role."
   ],
   "ss": [
    "n",
    "Not involved: the function owns it."
   ]
  }
 ],
 "meetings": [
  {
   "id": "stream",
   "name": "Stream meetings",
   "cadence": "Monthly, one per stream (14)",
   "status": "Exists",
   "tiers": "T1 T2",
   "note": "T3: no meeting.",
   "others": "Stream lead, business owners and product owners, AI catalysts, Finance BP",
   "cells": {
    "G5": {
     "T1": {
      "TO": [
       "D",
       "Pre-approves the scale case before SteerCo"
      ],
      "VO": [
       "P",
       "Presents pilot KPIs"
      ]
     },
     "T2": {
      "TO": [
       "D",
       "Pre-approves the scale case before the Portfolio board"
      ],
      "VO": [
       "P",
       "Presents pilot KPIs"
      ]
     }
    },
    "G6": {
     "T1": {
      "TO": [
       "A",
       "Quarterly value review"
      ],
      "VO": [
       "P",
       "Presents realised value"
      ]
     },
     "T2": {
      "TO": [
       "A",
       "Quarterly value review"
      ],
      "VO": [
       "P",
       "Presents realised value"
      ]
     }
    }
   }
  },
  {
   "id": "board",
   "name": "Portfolio board / AI Portfolio Board",
   "cadence": "Weekly for T1, biweekly for T2 and T3",
   "status": "Exists",
   "tiers": "T1 T2 T3",
   "note": "Decides G2 (feasibility), G3 (priority) and G4 (mode) for every tier. T1: weekly, also reviews escalations from streams.",
   "others": "Stream lead, business owners and product owners, AI catalysts, Finance BP. T2: advice to Program Sponsors (CDO and CFO)",
   "cells": {
    "G2": {
     "T1": {
      "TO": [
       "D",
       "Feasibility go, on the parts validated by each support function"
      ],
      "DA": [
       "P",
       "Tech and data readiness"
      ],
      "VO": [
       "P",
       "Value baseline validated"
      ],
      "PC": [
       "P",
       "Change impact validated"
      ],
      "LEX": [
       "P",
       "Risk triage and conditions"
      ],
      "AL": [
       "P",
       "Adoption angle validated"
      ]
     },
     "T2": {
      "TO": [
       "D",
       "Feasibility go, on the parts validated by each support function"
      ],
      "DA": [
       "P",
       "Tech and data readiness"
      ],
      "VO": [
       "P",
       "Value baseline validated"
      ],
      "PC": [
       "P",
       "Change impact validated"
      ],
      "LEX": [
       "P",
       "Risk triage and conditions"
      ],
      "AL": [
       "P",
       "Adoption angle validated"
      ]
     },
     "T3": {
      "TO": [
       "D",
       "Feasibility go, on the parts validated by each support function"
      ],
      "DA": [
       "P",
       "Tech and data readiness"
      ],
      "VO": [
       "P",
       "Value baseline validated"
      ],
      "PC": [
       "P",
       "Change impact validated"
      ],
      "LEX": [
       "P",
       "Risk triage and conditions"
      ]
     }
    },
    "G3": {
     "T1": {
      "TO": [
       "D",
       "Prioritises the bet; SteerCo then validates"
      ],
      "VO": [
       "P",
       "Value score"
      ],
      "DA": [
       "A",
       "Hub capacity"
      ]
     },
     "T2": {
      "TO": [
       "D",
       "Priority and backlog"
      ],
      "VO": [
       "P",
       "Value score"
      ],
      "DA": [
       "A",
       "Hub capacity"
      ]
     },
     "T3": {
      "TO": [
       "D",
       "Yes or no"
      ],
      "VO": [
       "P",
       "Value score"
      ],
      "DA": [
       "A",
       "Hub capacity"
      ]
     }
    },
    "G4": {
     "T1": {
      "TO": [
       "D",
       "Mode, with Data & AI"
      ],
      "DA": [
       "D",
       "Mode, make-or-buy, architecture, budget"
      ],
      "VO": [
       "A",
       "Funding lane"
      ],
      "LEX": [
       "A",
       "Guardrails locked"
      ],
      "AL": [
       "A",
       "Adoption measures"
      ]
     },
     "T2": {
      "TO": [
       "D",
       "Mode, with Data & AI"
      ],
      "DA": [
       "D",
       "Mode, make-or-buy, architecture, budget"
      ],
      "VO": [
       "A",
       "Funding lane"
      ],
      "LEX": [
       "A",
       "Guardrails locked"
      ],
      "AL": [
       "A",
       "Adoption measures"
      ]
     },
     "T3": {
      "TO": [
       "D",
       "Mode, with Data & AI"
      ],
      "DA": [
       "D",
       "Mode, make-or-buy, architecture, budget"
      ],
      "VO": [
       "A",
       "Funding lane"
      ],
      "LEX": [
       "A",
       "Guardrails locked"
      ]
     }
    },
    "G5": {
     "T2": {
      "TO": [
       "P",
       "Recommends; Sponsors approve"
      ],
      "VO": [
       "P",
       "Pilot KPIs"
      ],
      "PC": [
       "P",
       "Workforce impact"
      ],
      "LEX": [
       "P",
       "Secondary review"
      ],
      "AL": [
       "P",
       "Adoption plan"
      ]
     },
     "T3": {
      "TO": [
       "D",
       "Scale or stop"
      ],
      "VO": [
       "P",
       "POC KPIs"
      ],
      "PC": [
       "P",
       "Workforce impact"
      ],
      "LEX": [
       "P",
       "Secondary review"
      ],
      "AL": [
       "P",
       "Adoption plan"
      ]
     }
    },
    "G6": {
     "T2": {
      "TO": [
       "D",
       "Continue or stop"
      ],
      "VO": [
       "P",
       "Realised value"
      ],
      "AL": [
       "P",
       "Active use"
      ]
     },
     "T3": {
      "TO": [
       "D",
       "Continue or stop"
      ],
      "VO": [
       "P",
       "Realised value"
      ],
      "AL": [
       "P",
       "Active use"
      ]
     }
    }
   }
  },
  {
   "id": "steerco",
   "name": "SteerCo",
   "cadence": "Monthly",
   "status": "Exists",
   "tiers": "T1 T2",
   "note": "T2: informed only (pipeline and value summary). T3: no meeting.",
   "others": "Leads of the streams concerned, TO lead, business owners of the bets, Data & AI",
   "cells": {
    "G3": {
     "T1": {
      "TO": [
       "P",
       "Presents the bet; SteerCo validates it (entry and funding)"
      ],
      "DA": [
       "A",
       "Capacity and foundations"
      ]
     },
     "T2": {
      "TO": [
       "P",
       "Pipeline summary, informed only"
      ]
     }
    },
    "G5": {
     "T1": {
      "TO": [
       "P",
       "Presents the scale case; SteerCo decides"
      ],
      "VO": [
       "P",
       "Value vs baseline"
      ],
      "PC": [
       "P",
       "Workforce impact"
      ],
      "LEX": [
       "P",
       "Risk review"
      ],
      "AL": [
       "P",
       "Adoption plan"
      ],
      "DA": [
       "A",
       "Scale architecture"
      ]
     }
    },
    "G6": {
     "T1": {
      "TO": [
       "P",
       "Value vs baseline, risks"
      ],
      "DA": [
       "A",
       "Run status"
      ]
     },
     "T2": {
      "TO": [
       "P",
       "Value summary, informed only"
      ]
     }
    }
   }
  },
  {
   "id": "cross",
   "name": "AmplifAI cross-stream meeting",
   "cadence": "Quarterly (proposal, new)",
   "status": "New",
   "tiers": "T1",
   "note": "Optional: only for bets spanning several streams. T2 and T3: no meeting.",
   "others": "Program Sponsors (CDO and CFO), C-level bet sponsors, Head of Transformation Program",
   "cells": {
    "G3": {
     "T1": {
      "TO": [
       "P",
       "Optional: one decision for a multi-stream bet"
      ]
     }
    }
   }
  },
  {
   "id": "da",
   "name": "Design Authority",
   "cadence": "Weekly",
   "status": "Exists",
   "tiers": "T1 T2 T3",
   "note": "Scale architecture sign-off (G5). Self-service: only checks a new tool.",
   "others": "Architects, lead tech (participants to confirm)",
   "cells": {
    "G5": {
     "T1": {
      "DA": [
       "D",
       "Scale architecture sign-off"
      ]
     },
     "T2": {
      "DA": [
       "D",
       "Scale architecture sign-off"
      ]
     },
     "T3": {
      "DA": [
       "D",
       "Scale architecture sign-off"
      ]
     }
    }
   }
  },
  {
   "id": "offline",
   "name": "Outside meetings",
   "cadence": "Reviews and deliverables done between meetings",
   "status": "No meeting",
   "tiers": "T1 T2 T3",
   "note": "Work that feeds the meetings above.",
   "others": "Agent, requester, Finance BP, Legal counsel or DPO",
   "cells": {
    "G1": {
     "T1": {
      "TO": [
       "I",
       "Informed of the agent's routing in the cockpit"
      ]
     },
     "T2": {
      "TO": [
       "I",
       "Informed of the agent's routing in the cockpit"
      ]
     },
     "T3": {
      "TO": [
       "I",
       "Informed of the agent's routing in the cockpit"
      ]
     }
    },
    "G4": {
     "T1": {
      "PC": [
       "I",
       "Impact assessment shapes the squad"
      ]
     },
     "T2": {
      "PC": [
       "I",
       "Impact assessment shapes the squad"
      ]
     },
     "T3": {
      "PC": [
       "I",
       "Impact assessment shapes the squad"
      ]
     }
    },
    "G2": {
     "T1": {
      "VO": [
       "D",
       "Validates the baseline"
      ],
      "PC": [
       "D",
       "Validates the Change Impact Assessment (Butterfly template)"
      ],
      "LEX": [
       "D",
       "Risk triage, conditions"
      ],
      "DA": [
       "D",
       "Tech and data readiness"
      ],
      "AL": [
       "D",
       "Validates the adoption angle"
      ],
      "TO": [
       "W",
       "Checks the case is complete"
      ],
      "BS": [
       "W",
       "Confirms the business need and the business owner"
      ]
     },
     "T2": {
      "VO": [
       "D",
       "Validates the baseline"
      ],
      "PC": [
       "D",
       "Validates the Change Impact Assessment (Butterfly template)"
      ],
      "LEX": [
       "D",
       "Risk triage, conditions"
      ],
      "DA": [
       "D",
       "Tech and data readiness"
      ],
      "AL": [
       "D",
       "Validates the adoption angle"
      ],
      "TO": [
       "W",
       "Checks the case is complete"
      ],
      "BS": [
       "W",
       "Confirms the business need and the business owner"
      ]
     },
     "T3": {
      "VO": [
       "D",
       "Validates the value hypothesis"
      ],
      "PC": [
       "D",
       "Validates the light impact scan"
      ],
      "LEX": [
       "D",
       "Risk triage, conditions"
      ],
      "DA": [
       "D",
       "Tech and data readiness"
      ],
      "TO": [
       "W",
       "Checks the case is complete"
      ]
     }
    },
    "G5": {
     "T1": {
      "PC": [
       "D",
       "Workforce impact"
      ],
      "LEX": [
       "D",
       "Secondary review"
      ],
      "AL": [
       "W",
       "Adoption plan"
      ],
      "DA": [
       "W",
       "Build cost, run owner"
      ],
      "VO": [
       "D",
       "Pilot KPIs"
      ],
      "BS": [
       "W",
       "Consulted on the scale case"
      ]
     },
     "T2": {
      "PC": [
       "D",
       "Workforce impact"
      ],
      "LEX": [
       "D",
       "Secondary review"
      ],
      "AL": [
       "W",
       "Adoption plan"
      ],
      "DA": [
       "W",
       "Build cost, run owner"
      ],
      "VO": [
       "D",
       "Pilot KPIs"
      ],
      "BS": [
       "I",
       "Informed of the scale recommendation"
      ]
     },
     "T3": {
      "PC": [
       "D",
       "Workforce impact"
      ],
      "LEX": [
       "D",
       "Secondary review"
      ],
      "AL": [
       "W",
       "Adoption plan"
      ],
      "DA": [
       "W",
       "Build cost, run owner"
      ],
      "VO": [
       "D",
       "Pilot KPIs"
      ],
      "BS": [
       "I",
       "Informed of the scale or stop decision"
      ]
     }
    },
    "G6": {
     "T1": {
      "VO": [
       "D",
       "Realised value, retirement"
      ],
      "LEX": [
       "W",
       "Compliance monitoring"
      ],
      "AL": [
       "W",
       "Adoption tracking"
      ],
      "DA": [
       "W",
       "Run and maintain"
      ],
      "PC": [
       "A",
       "People side if adoption lags"
      ],
      "BS": [
       "I",
       "Informed of the realised value"
      ]
     },
     "T2": {
      "VO": [
       "D",
       "Realised value, retirement"
      ],
      "LEX": [
       "W",
       "Compliance monitoring"
      ],
      "AL": [
       "W",
       "Adoption tracking"
      ],
      "DA": [
       "W",
       "Run and maintain"
      ],
      "PC": [
       "A",
       "People side if adoption lags"
      ],
      "BS": [
       "I",
       "Informed of the realised value"
      ]
     },
     "T3": {
      "VO": [
       "D",
       "Realised value, retirement"
      ],
      "LEX": [
       "W",
       "Compliance monitoring"
      ],
      "AL": [
       "W",
       "Adoption tracking"
      ],
      "DA": [
       "W",
       "Run and maintain"
      ],
      "PC": [
       "A",
       "People side if adoption lags"
      ]
     }
    },
    "G3": {
     "T1": {
      "BS": [
       "W",
       "Backs the priority of the bet"
      ]
     }
    }
   }
  }
 ],
 "forum": {
  "G1": {
   "T1": "Automatic gate (agent triage), TO informed in the cockpit",
   "T2": "Automatic gate (agent triage), TO informed in the cockpit",
   "T3": "Automatic gate (agent triage), TO informed in the cockpit"
  },
  "G2": {
   "T1": "Portfolio board (weekly), after each support function has validated its part",
   "T2": "Portfolio board (biweekly), after each support function has validated its part",
   "T3": "Portfolio board (biweekly), after each support function has validated its part"
  },
  "G3": {
   "T1": "Portfolio board (weekly), then SteerCo (monthly); cross-stream meeting if several streams (optional)",
   "T2": "Portfolio board (biweekly)",
   "T3": "Portfolio board (biweekly)"
  },
  "G4": {
   "T1": "Portfolio board (weekly)",
   "T2": "Portfolio board (biweekly)",
   "T3": "Portfolio board (biweekly)"
  },
  "Build": {
   "T1": "Stream meeting (monthly RAG), Portfolio board (weekly)",
   "T2": "Stream meeting (monthly RAG), Portfolio board (biweekly)",
   "T3": "AI Portfolio Board (POC follow-up)"
  },
  "G5": {
   "T1": "Design Authority sign-off, stream meeting, then SteerCo",
   "T2": "Design Authority sign-off, stream meeting, then AI Portfolio Board; Program Sponsors approve",
   "T3": "Design Authority sign-off, then AI Portfolio Board (scale or stop)"
  },
  "Scale": {
   "T1": "Stream meeting (monthly RAG)",
   "T2": "Stream meeting (monthly RAG)",
   "T3": "No meeting"
  },
  "G6": {
   "T1": "Stream meeting (quarterly value), SteerCo",
   "T2": "Stream meeting (quarterly value), AI Portfolio Board",
   "T3": "AI Portfolio Board"
  }
 }
} as unknown as { roles: SupportRole[]; meetings: Meeting[]; forum: Record<StageId, Record<TierId, string>> };

export const SUPPORT_ROLES = MODEL.roles;
export const MEETINGS = MODEL.meetings;
export const FORUM = MODEL.forum;

export const GENTIANE_QUESTIONS: QuestionCategory[] = [
 {
  "title": "Intake: what comes into AmplifAI, and what happens to the rest",
  "qs": [
   {
    "text": "How do we govern incoming AI initiatives?",
    "s": "a",
    "answer": "One charter and an agent triage at G1, then G2 to G6. The charter is a short form pre-filled by an agent, covering the need, users, expected value, tools, three routing questions and a risk self-assessment. The agent triage (G1, automatic) checks that the charter is complete and not a duplicate, sets the OR.AI risk level and routes the idea to a tier or self-service; the Transformation Office is informed in the cockpit.",
    "where": "Tab 2 · the 4 steps",
    "target": {
     "tab": "user"
    }
   },
   {
    "text": "Do we have one entry point for the business, so people don't have to work out whether to go to AmplifAI, OR.AI or their function?",
    "s": "p",
    "answer": "Yes: one charter, filled in with an agent in the BO experience, is the single front door. It carries the value case and the OR.AI risk self-assessment, feeds Butterfly demand management, and is completed before Simple execution starts (Simple reuses the charter from Initiation). The business does not choose between AmplifAI, OR.AI and its function: the agent triage at G1 routes the idea. Three sorting layers then coexist, each with its own job: AmplifAI tiers at Framing and delivery mode at Build, the Butterfly stream for governance, and Simple for project execution. Open: how Simple's own project sorting maps to the AmplifAI tiers.",
    "where": "Tab 2 · step 1",
    "target": {
     "tab": "user"
    }
   },
   {
    "text": "What sends an initiative to AmplifAI governance (size, impact, maturity, cross-functional or global reach, number of users)? We need a simple decision tree that people can apply themselves.",
    "s": "a",
    "answer": "The three tier questions: big bet or more than €500k (T1); approved tools under €50k (self-service); pilot proven with reach (T2, €200k to €500k), otherwise T3 fast lane (€50k to €200k). The amount decides the tier.",
    "where": "Tab 3 · the tier questions",
    "target": {
     "tab": "support",
     "screen": "tier",
     "role": "TO"
    }
   },
   {
    "text": "What happens to initiatives that don't meet the threshold? Who owns them (the function, the TO, Digital)? How do they stay visible so we can still track their value? What do we agree stays in the function's own tracking?",
    "s": "p",
    "answer": "Personal use (one user, own workspace, no external data or system links, light tokens) stays outside the process. Self-service (< €50k): the function owns it, one registry line, a quarterly value pulse. Open: exact consumption cutoff for local tracking.",
    "where": "Tab 3 · self-service one-pager",
    "target": {
     "tab": "support",
     "screen": "sheet",
     "role": "TO",
     "tier": "SS"
    }
   },
   {
    "text": "How do we handle edge cases like AI modules added to SaaS tools we already have (for example Workday), Copilot agents, and the flow of ideas and pilots from the MS.AI factory?",
    "s": "p",
    "answer": "Personal Copilot agents stay outside; shared Copilot agents and approved SaaS AI features under €50k go to self-service. New or bought SaaS tools above €50k enter at G1 under Mode 3 (Enable me), with a Design Authority fit check and OR.AI review. Open: the MS.AI factory flow.",
    "where": "Tab 1 · self-service",
    "target": {
     "tab": "overview",
     "anchor": "what",
     "miro": "ss-register"
    }
   }
  ]
 },
 {
  "title": "Prioritisation of initiatives outside the big bets, and delivery capacity",
  "qs": [
   {
    "text": "The big bets set the enterprise-level priorities. For AI initiatives outside the big bets, how do we decide which ones get enterprise priority and support, and which stay with the functions?",
    "s": "a",
    "answer": "G3 prioritisation formula: 30% value, 20% strategic fit, 20% reach and reuse, 20% feasibility, risk and effort (10%) scored inversely. Below cut-off and self-service stay with the functions.",
    "where": "Tab 3 · TO one-pager (G3)",
    "target": {
     "tab": "support",
     "screen": "sheet",
     "role": "TO",
     "tier": "T2"
    }
   },
   {
    "text": "Digital support needs to follow these priorities, and teams already have more requests than they can support well. How do we match the demand we create with delivery capacity, so the intake doesn't turn into a bottleneck?",
    "s": "p",
    "answer": "Quarterly capacity split (60% big bets, 25% fast lane and T2, 15% enablement) and arbitration at the Portfolio board; overflow moves to Enable me, function-paid partners or one ranked queue (25 hub engineers today, ~7 UCs per mode). Open: final calibrated figures.",
    "where": "Tab 3 · TO one-pager (G3)",
    "target": {
     "tab": "support",
     "screen": "sheet",
     "role": "TO",
     "tier": "T2"
    }
   }
  ]
 },
 {
  "title": "Governance of use cases validated within AmplifAI",
  "qs": [
   {
    "text": "Once a use case is validated, who owns it: the business sponsor, the use case owner, the delivery lead (Digital, Artefact, a partner)? How does this connect to the bet sponsor and owner model we are working on?",
    "s": "a",
    "answer": "Sponsor is fixed by tier: C-level bet sponsor for T1 (carries business case, funding and quarterly review), business owner for T2, T3 and self-service. The business owner owns the framing (need, business case, acceptance criteria), supported by the AI catalyst, and stays the owner as Product owner (BO/PO) from G4 through Run (the user owns self-service); delivery lead follows the G4 mode.",
    "where": "Tab 1 · Build (step 1)",
    "target": {
     "tab": "overview",
     "anchor": "what",
     "miro": "build-step-1"
    }
   },
   {
    "text": "Which forums steer delivery, and how often (stream steercos, AmplifAI steerco)? What does each one decide, and what gets escalated?",
    "s": "a",
    "answer": "Each support function validates its part ahead of the Portfolio board, which then decides feasibility (G2), priority (G3) and mode (G4), at distinct passes. Cadences: Portfolio board weekly for T1 and biweekly for T2 and T3; SteerCo monthly, for T1 only; stream meetings monthly for T1 and T2 (RAG follow-up); cross-stream meeting quarterly and optional, for T1 bets across several streams. Escalation goes from stream to Portfolio board to SteerCo.",
    "where": "Tab 5 · committees",
    "target": {
     "tab": "tocockpit",
     "anchor": "committees"
    }
   },
   {
    "text": "What are the gates after validation (design, pilot, scale, run)? What are the criteria to go ahead, pause or stop a use case?",
    "s": "a",
    "answer": "G4 (mode and budget), G5 (scale) and G6 (run), each with value, complexity, risk and adoption criteria. Pause is not defined as a separate outcome.",
    "where": "Tab 3 · TO one-pager (G4 to G6)",
    "target": {
     "tab": "support",
     "screen": "sheet",
     "role": "TO",
     "tier": "T1"
    }
   },
   {
    "text": "How is Butterfly leveraged?",
    "s": "a",
    "answer": "Right after G1, each use case is allocated to a Butterfly stream (stream allocation assessment), then goes through the existing Butterfly committees: Portfolio board, SteerCo for T1. AmplifAI adds only one optional meeting: the cross-stream meeting.",
    "where": "Tab 1 · stream allocation",
    "target": {
     "tab": "overview",
     "anchor": "what",
     "miro": "stream"
    }
   },
   {
    "text": "How are validated use cases funded and staffed? Who decides when they compete for the same Digital or data capacity?",
    "s": "a",
    "answer": "T1 big bets are funded centrally; T2 (tranches), T3 (sprint envelope) and self-service sit in function or envelope budgets, and the function P&L funds all run costs (tokens included). Data & AI composes the squad at G4; the Portfolio board arbitrates capacity.",
    "where": "Tab 3 · Data & AI one-pager (G4)",
    "target": {
     "tab": "support",
     "screen": "sheet",
     "role": "DA",
     "tier": "T1"
    }
   },
   {
    "text": "What happens when the data or tech foundations are not ready yet? Do we set a cut-off, or start with a version that works without them?",
    "s": "p",
    "answer": "Foundation gaps are classified at G1 and reviewed at G2: missing foundations mean re-scope or park until ready (while sandbox experiments test on synthetic data, and rollout checks regional foundations). Open: fixed numerical cut-off rule.",
    "where": "Tab 1 · gate G2",
    "target": {
     "tab": "overview",
     "anchor": "what",
     "miro": "g2-T2"
    }
   },
   {
    "text": "How do we track value against the business case once the use case is live (baseline, KPIs, link to the value creation plan)? Who signs off that the value was delivered?",
    "s": "p",
    "answer": "The Value officer keeps the baseline using Butterfly's value ledger and FNC process; Finance referees at 6 and 12 months, and G3 scores Value Creation Plan (VCP) fit (20%). Open: detailed reconciliation into corporate VCP accounting.",
    "where": "Tab 3 · Value officer",
    "target": {
     "tab": "support",
     "screen": "sheet",
     "role": "VO",
     "tier": "T1"
    }
   },
   {
    "text": "Who runs the solution after go-live (support, monitoring, running costs)?",
    "s": "a",
    "answer": "It depends on the G4 mode: Data & AI runs Mode 1, a shared squad shares Mode 2, the function runs Mode 3 (Data & AI audits) and the user runs self-service (agents monitor). The BO/PO owns run cost (tokens included) in the function P&L; G6 tracks cost against value.",
    "where": "Tab 1 · Run (by mode)",
    "target": {
     "tab": "overview",
     "anchor": "what",
     "miro": "run-1"
    }
   }
  ]
 },
 {
  "title": "Experimentation: the sandbox",
  "qs": [
   {
    "text": "Is the sandbox live for experimentation? What is already available, for whom, and under what guardrails?",
    "s": "p",
    "answer": "Three levels: approved tools (Copilot, OpellaGPT; AI for All basics), builder sandbox (time-boxed workspaces on synthetic data; sandbox passport) and ODP via the AI Portfolio Board. Five guardrails apply at every level (OR.AI check, no prod connections, no external sharing, cost caps, registry entry). Open: whether Level 2 sandbox is live today.",
    "where": "Tab 1 · sandbox guardrails",
    "target": {
     "tab": "overview",
     "anchor": "what",
     "miro": "build-ss-guardrails"
    }
   },
   {
    "text": "How do we communicate and train people on it?",
    "s": "a",
    "answer": "Communication is run by the Adoption lead, Regional relays, Internal comm. and AI Catalysts (ExCo cascade, kick-offs, launch kits, Agent Days, Cafés IA, Demo Days). Training uses AI Academy tracks (AI for All basics, function tracks, mandatory e-learning, quiz and sandbox passport for builders), co-building and office hours.",
    "where": "Tab 1 · adoption & training",
    "target": {
     "tab": "overview",
     "anchor": "what",
     "miro": "run-adoption"
    }
   }
  ]
 },
 {
  "title": "From sandbox to scale",
  "qs": [
   {
    "text": "How do we govern what moves from the sandbox to scale? What are the gates, and who decides at each one?",
    "s": "a",
    "answer": "T3 and self-service first return to Framing for the T2 assessment (G2 to G4); G5 is the scale gate for T1 (SteerCo) and T2 (Program Sponsors).",
    "where": "Tab 3 · TO one-pager (G5)",
    "target": {
     "tab": "support",
     "screen": "sheet",
     "role": "TO",
     "tier": "T1"
    }
   },
   {
    "text": "How do we govern the requests that come up once people experiment with ODP?",
    "s": "a",
    "answer": "ODP (AI Launchpad / ODP in the TO cockpit backlog, Sandbox Level 3) holds governed data products accessed via the AI Portfolio Board. Experiments enter AmplifAI at G1 with a one-page canvas if they need prod data or integration, 50+ users, hub support, > €50k or sensitive data; data requests bundle into one Data & AI backlog.",
    "where": "Tab 1 · G1 entry triggers",
    "target": {
     "tab": "overview",
     "anchor": "what",
     "miro": "ss-check"
    }
   },
   {
    "text": "At what point does an experiment need a business case and go into the AmplifAI process?",
    "s": "a",
    "answer": "Above self-service (approved tools, under €50k) the business case depends on the tier: T3 (€50k to €200k) a one-page canvas; T2 (€200k to €500k, proven pilot with reach) a light business case; T1 (above €500k or a big bet) the full business case.",
    "where": "Tab 3 · the tier questions",
    "target": {
     "tab": "support",
     "screen": "tier",
     "role": "TO"
    }
   }
  ]
 },
 {
  "title": "Not only big bets: quick value from smaller initiatives",
  "qs": [
   {
    "text": "How do we make sure we don't focus only on big bets, and leave room for smaller initiatives that bring value quickly?",
    "s": "a",
    "answer": "T3 fast lane and self-service, with 25% of hub capacity kept for the fast lane.",
    "where": "Tab 1 · what it is",
    "target": {
     "tab": "overview",
     "anchor": "what"
    }
   },
   {
    "text": "Can we have a light, fast lane for small and medium initiatives that still tracks value, without the full big bet process?",
    "s": "a",
    "answer": "T3: one-page canvas, 6 to 8 week POC, the Portfolio board (biweekly) as the only committee for G2 Feasibility, G3 Priority and G4 Mode, with no stream meeting or SteerCo. At G5 the Design Authority signs off first, then the Portfolio board decides to scale or stop; value is checked at G5.",
    "where": "Tab 3 · T3 one-pagers",
    "target": {
     "tab": "support",
     "screen": "sheet",
     "role": "TO",
     "tier": "T3"
    }
   }
  ]
 },
 {
  "title": "Sharing and reuse",
  "qs": [
   {
    "text": "How do we share what has been built in the sandbox so others can use it?",
    "s": "p",
    "answer": "Any build shared beyond one person declares at G1 and logs in the AI registry (checked at intake, 20% reuse weight at G3); FDEs feed reusable components back to the hub, and Demo Days showcase wins. To scale across teams, self-service returns to Framing for T2 assessment. Open: direct user catalog search.",
    "where": "Tab 1 · Pre-scale (to T2)",
    "target": {
     "tab": "overview",
     "anchor": "what",
     "miro": "prescale"
    }
   },
   {
    "text": "How do we set up and maintain a registry of approved AI solutions and use cases, so we don't assess or build the same thing twice?",
    "s": "p",
    "answer": "Self-service and sandbox builds each log a registry line, reuse weighs 20% at G3 and the Charter agent scans for duplicates at G1. Data & AI's AI governance role and the TO Risk triage / AI governance lead maintain it. Open: whether all employees can search it directly.",
    "where": "Tab 3 · TO one-pager (G3)",
    "target": {
     "tab": "support",
     "screen": "sheet",
     "role": "TO",
     "tier": "T2"
    }
   }
  ]
 },
 {
  "title": "Link with OR.AI",
  "qs": [
   {
    "text": "Which comes first, the AmplifAI value and priority review or the OR.AI responsible AI assessment? Can we combine them into one intake form, with a short self-assessment that flags only the few high-risk cases for a full review?",
    "s": "a",
    "answer": "Both at once: one charter with the value case and the risk self-assessment. Low risk: standard guardrails; medium: light review in 5 days; high: full review.",
    "where": "Tab 2 · step 1",
    "target": {
     "tab": "user"
    }
   },
   {
    "text": "How do we keep monitoring risk and compliance after go-live, not only at the first gate?",
    "s": "a",
    "answer": "LEX (OR.AI) reviews again at G5 and monitors after go-live at G6.",
    "where": "Tab 3 · LEX (OR.AI)",
    "target": {
     "tab": "support",
     "screen": "sheet",
     "role": "LEX",
     "tier": "T1"
    }
   }
  ]
 }
];

export const COCKPIT_GATES: GateDef[] = [
      { id: "G1", name: "Need", phase: "Framing", type: "Agent", human: false,
        decision: "Automatic gate: first triage of the need, made by an agent. The TO is informed in the cockpit. The real triage comes after G2.",
        approver: "Agent (automatic). The TO is informed in the cockpit.", forum: "None", sla: "Instant",
        criteria: [["Value", "Value case from the charter"], ["Risk", "Risk self-assessment sets the OR.AI tier: low, medium or high"], ["Charter", "One form, answered in 5 working days"]],
        who: [["TO", "Informed of the routing"], ["Requester", "Fills the charter"], ["Others", "Not involved"]] },
      { id: "G2", name: "Feasibility", phase: "Framing", type: "Human", human: true,
        decision: "Business case and technical feasibility validated. The tier is confirmed.",
        approver: "Transformation Office, with stream leads, Finance BP, Design Authority and OR.AI", forum: "Portfolio board, after each support function has validated its part", sla: "T3: 10 days. T1 and T2: monthly or biweekly cycle",
        criteria: [["Value", "Baseline validated by Finance; benefits broken down by driver"], ["Complexity", "Data and tech readiness, architecture dependencies"], ["Risk", "OR.AI triage: tier confirmed, pre-build conditions"], ["Adoption", "Impact scan: affected jobs, users, skills; process redesign yes or no"]],
        who: [["TO", "Validates"], ["Value officer", "Builds the baseline"], ["P&C counterpart", "Runs the impact assessment"], ["Data & AI", "Validates readiness"], ["LEX (OR.AI)", "Validates risk and conditions"]] },
      { id: "G3", name: "Priority", phase: "Framing", type: "Human", human: true,
        decision: "Is it a priority across functions? Place it in the enterprise backlog.",
        approver: "Transformation Office, with the TO lead and business sponsors", forum: "AI Portfolio Board. T1: SteerCo", sla: "Fortnightly",
        criteria: [["Value", "Value pool check: 30% value, 20% strategic fit, 20% reach and reuse"], ["Complexity", "Hub capacity in the quarterly plan: 60% big bets, 25% fast lane, 15% enablement"], ["Risk", "Scored inversely, 10% weight"], ["Adoption", "Capacity commitment from the function's business owner"]],
        who: [["TO", "Validates"], ["Value officer", "Consulted on the value score"], ["Data & AI", "Consulted on capacity"]] },
      { id: "G4", name: "Mode", phase: "Framing", type: "Human", human: true,
        decision: "Mode selected (1, 2 or 3), make-or-buy decided, budget released to start the POC.",
        approver: "Data & AI: architecture, tech sizing, delivery squad and sourcing", forum: "Design Authority, weekly, plus the tier approver", sla: "Design Authority: 5 days",
        criteria: [["Value", "Funding follows the lane: full business case, tranches or sprint envelope"], ["Complexity", "Mode locked; squad composed"], ["Risk", "Platform fit, security and privacy guardrails locked"], ["Adoption", "Change impact mapped"]],
        who: [["Data & AI", "Validates"], ["TO", "Informed"], ["Value officer", "Consulted on funding"], ["LEX (OR.AI)", "Consulted on guardrails"]] },
      { id: "G5", name: "Scale", phase: "Pre-scale", type: "Human", human: true,
        decision: "Go or no-go on the POC results: roll out to broader markets and 500+ users.",
        approver: "Transformation Office. T1: SteerCo. T2: Program Sponsors (CDO and CFO)", forum: "Design Authority sign-off first. T1: stream meeting, then SteerCo. T2: stream meeting, then AI Portfolio Board, Program Sponsors approve. T3: AI Portfolio Board", sla: "End of the POC; monthly for T1, biweekly for T2 and T3",
        criteria: [["Value", "Pilot KPIs against the baseline; revised value range"], ["Complexity", "Build costs reconciled, scale architecture signed off, run owner named"], ["Risk", "Secondary OR.AI review: clear, with conditions, or blocked"], ["Adoption", "Revised impact assessment, adoption plan, HR workforce impact"]],
        who: [["TO", "Validates"], ["Value officer", "Validates pilot KPIs"], ["P&C counterpart", "Validates workforce impact"], ["Data & AI", "Provides cost and architecture for the Design Authority sign-off"], ["LEX (OR.AI)", "Validates risk"]] },
      { id: "G6", name: "Maintain", phase: "Run", type: "Human", human: true,
        decision: "Continue, scale, re-scope or stop (retirement or pivot).",
        approver: "Transformation Office, with the Value officer and the business owner", forum: "T1: stream meeting (quarterly value) and SteerCo. T2: stream meeting (quarterly value) and AI Portfolio Board. T3: AI Portfolio Board", sla: "Quarterly value review; 6 and 12 months",
        criteria: [["Value", "Realised value against the baseline in the value ledger"], ["Complexity", "Token and infrastructure cost, model drift, bugs"], ["Risk", "Post-live compliance monitoring, tier-change checks"], ["Adoption", "Active use against target; if it lags: one relaunch sprint, then retire"]],
        who: [["TO", "Validates"], ["Value officer", "Validates realised value"], ["Data & AI", "Runs and maintains"], ["LEX (OR.AI)", "Monitors compliance"], ["P&C counterpart", "Consulted on the people side"]] }
    ];
