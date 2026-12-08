/**
 * AILT local database. No model calls. Every entry is traced to a source.
 *
 * sourceType:
 *   "book"    = Adaptive Inclusive Leadership Theory: Leadership for the Age of
 *               Artificial Intelligence (Culwell, 2026), KDP final v6 manuscript.
 *   "applied" = AILT in Practice (See It, Own It, Solve It, Share It). New work.
 *               It is NOT in the book and must never cite a chapter.
 *   "site"    = language that exists only on the site (for example "stop-rule",
 *               "two readings", "witness"). It extends the book. It is not in it.
 *   "research" = published work outside the book: peer-reviewed studies, federal
 *               standards and regulations, and court orders. Each entry carries a
 *               full reference and was checked against the publisher or the
 *               issuing agency. Research entries support a practice or a behavior.
 *               They do not test AILT and must never be worded as if they did.
 *
 * Summaries are paraphrased. `quote` fields are the author's own sentences.
 * Composite cases are marked composite: true and must be shown as illustrations.
 */

export const META = {
  title: "Adaptive Inclusive Leadership Theory",
  subtitle: "Leadership for the Age of Artificial Intelligence",
  author: "Matthew Culwell",
  year: 2026,
  honesty:
    "AILT is a young theory. Its constructs have not yet been independently measured in primary research. The relationships it predicts are supported by converging evidence on related constructs.",
  edition: "KDP final v6",
  version: 2,
};

export const CHAPTERS = [
  { n: 1, title: "When the Algorithm Decides", page: 1, part: 1 },
  { n: 2, title: "The Adaptive Organization", page: 18, part: 1 },
  { n: 3, title: "Inclusion When the Algorithm Is Watching", page: 31, part: 1 },
  { n: 4, title: "Making Decisions When the Data Has an Opinion", page: 42, part: 1 },
  { n: 5, title: "Communication When Humans and Machines Share the Work", page: 53, part: 1 },
  { n: 6, title: "Case Studies of Adaptive Inclusive Leadership", page: 64, part: 2 },
  { n: 7, title: "Practical Tools and Techniques", page: 81, part: 2 },
  { n: 8, title: "Structured Evidence Review: Methodology", page: 105, part: 2 },
  { n: 9, title: "Structured Evidence Review: Findings", page: 120, part: 2 },
  { n: 10, title: "Structured Evidence Review: Discussion and Synthesis", page: 134, part: 2 },
  { n: 11, title: "Building It, From Theory to Organizational Practice", page: 148, part: 3 },
  { n: 12, title: "The Leader AILT Requires", page: 171, part: 3 },
  { n: 13, title: "What Will Go Wrong, And How to Navigate It", page: 196, part: 3 },
  { n: 14, title: "AILT Across Sectors and Cultures", page: 219, part: 3 },
  { n: 15, title: "Conclusion and the Path Forward", page: 243, part: 3 },
  { n: "A", title: "Appendix A: Proposed AILT Assessment Instrument", page: 254 },
  { n: "B", title: "Appendix B: Expanded Case Studies", page: 260 },
  { n: "C", title: "Appendix C: Meta-Analytic Evidence Summary", page: 266 },
];

const book = (chapter, extra = {}) => ({ sourceType: "book", chapter, ...extra });

/* ------------------------------------------------------------------ */
/* CONSTRUCTS                                                          */
/* ------------------------------------------------------------------ */

export const CONSTRUCTS = {
  IAC: {
    id: "IAC",
    name: "Inclusive Adaptive Capacity",
    level: "Organization",
    definition:
      "The organization's collective ability to respond to challenges, including those created by AI, by systematically integrating diverse perspectives. The people most affected by algorithmic decisions take part in designing, deploying, and evaluating those systems.",
    isNot: [
      "A diverse workforce. Many diverse organizations fail to use that diversity in decisions.",
      "Diversity as a demographic fact. It is diversity as a governance practice.",
      "Inclusion as a value statement. It is inclusion as an organizational system.",
    ],
    dimensions: [
      { id: "breadth", name: "Perspectival Breadth", gist: "Whose perspectives are sought before a decision." },
      { id: "depth", name: "Integrative Depth", gist: "Whether those perspectives are combined into the solution or only collected." },
      { id: "reflexivity", name: "Adaptive Reflexivity", gist: "Whether the organization checks and adjusts its own inclusion practices as conditions change." },
    ],
    leaderQuestions: [
      "What data was this system trained on?",
      "Whose perspectives are represented and whose are missing?",
      "Whose work will be most affected by this decision, and are they at the table?",
      "What information are we missing because certain people are not yet in the room?",
      "Do the people we involve in decisions still reflect the people those decisions affect?",
    ],
    failureSigns: [
      "The project was handed to IT and judged on overall accuracy alone.",
      "No one from an affected group sat on the design or evaluation team.",
      "Input was collected and the final decision does not visibly reflect it.",
      "The most senior person's view became the solution by default.",
    ],
    structures: [
      "Cross-functional teams with a real mandate and deliberate mix of function, level, and background.",
      "An AI governance committee with authority to review deployments before launch.",
      "ERGs or employee committees with formal authority to review AI deployments.",
    ],
    ...book(1, { also: [3, 11, "A"] }),
  },
  PS: {
    id: "PS",
    name: "Participatory Sensemaking",
    level: "Team",
    definition:
      "The collaborative process through which diverse members of the organization collectively interpret ambiguous or novel situations. When a system produces a recommendation no one fully understands, the organization makes sense of it together.",
    isNot: [
      "Consensus decision-making. The decision-maker keeps authority and accountability.",
      "A committee review of every AI recommendation. It is for consequential decisions.",
      "One manager reading an output alone and deciding what it means.",
    ],
    dimensions: [],
    leaderQuestions: [
      "Does this recommendation make sense?",
      "Who might it disadvantage?",
      "What does it miss?",
      "What would we do differently if we did not have the algorithm's recommendation?",
      "Whose perspective might we be missing that could have predicted this failure?",
    ],
    failureSigns: [
      "The ranking stands because questioning the score feels like questioning math.",
      "The algorithm's output arrives first and anchors everything after it.",
      "Dissent produces conflict and silence because there are no participatory norms.",
      "Interpretation happens at the individual level only.",
    ],
    structures: [
      "Structured forums where different stakeholders evaluate algorithmic outputs together.",
      "The team forms its own assessment before seeing the AI's recommendation.",
      "Pre-mortems, an assigned devil's advocate, and structured debate before a decision.",
      "Town halls and channels built as two-way sensemaking, not one-way delivery.",
    ],
    ...book(4, { also: [1, 5, "A"] }),
  },
  ECF: {
    id: "ECF",
    name: "Equity-Centered Flexibility",
    level: "Organization and leader",
    definition:
      "The leadership capacity to adapt organizational structures in response to AI-driven change while maintaining or advancing equity commitments. Leaders adapt the adaptation so that the speed of change does not override fair outcomes.",
    isNot: [
      "Measuring overall accuracy, declaring success, and moving on.",
      "An advisory equity role that business urgency can override.",
      "A fixed policy applied the same way regardless of context.",
    ],
    dimensions: [],
    leaderQuestions: [
      "Who bears the cost of this change?",
      "Which roles are eliminated, and who holds those roles?",
      "Does the system predict outcomes equally well across groups, and what happens when it does not?",
      "Who has access to AI tools and training, and is that access distributed equitably?",
      "Are the efficiency gains shared across the organization?",
    ],
    failureSigns: [
      "Outcomes are tracked only in the aggregate, where group-level bias is invisible.",
      "Equity questions are asked after complaints, not before deployment.",
      "The system is otherwise performing well, so no one is willing to change course.",
      "Overall performance rises while gaps between groups widen (adaptive inequity).",
    ],
    structures: [
      "Pre-deployment equity impact assessment.",
      "Monitoring that disaggregates outcomes by group, with triggers written down before launch.",
      "Clear escalation pathways for people who observe biased outcomes.",
      "Equity reviewers with real authority to pause or modify a deployment.",
    ],
    ...book(1, { also: [3, 4, 7, "A"] }),
  },
  SAFETY: {
    id: "SAFETY",
    name: "Psychological Safety",
    level: "Individual, team, and organization",
    role: "Mediator. It holds the three capabilities together.",
    definition:
      "The shared belief that it is safe to speak up, take risks, and challenge the status quo without fear of punishment. It decides whether people will flag a biased algorithm or question a recommendation that seems wrong.",
    isNot: [
      "Something that can be announced or mandated.",
      "A high score on a standard survey. Gaps can widen while survey scores stay high.",
      "A one-time achievement. It has to be continuously maintained.",
    ],
    dimensions: [],
    leaderQuestions: [
      "Am I creating the conditions where someone would feel safe telling me the answers if the answers are bad?",
      "Who is asking the hard questions, and do they have the positional security to push back?",
      "Do employees from underrepresented groups report the same level of safety as majority groups? If you do not know, that is itself diagnostic.",
      "How many levels would a frontline concern about an AI system travel before reaching someone who can act?",
    ],
    failureSigns: [
      "The people closest to the problem are the least likely to speak about it.",
      "Someone stays quiet for fear of being seen as unable to handle the technology.",
      "Voice consistently leads to no action, so people stop speaking.",
      "One punitive response undoes months of trust.",
    ],
    structures: [
      "Explicit cover to override the system and document the reason without penalty.",
      "Anonymous reporting channels for AI concerns.",
      "An ombudsperson or designated contact who receives and escalates AI equity concerns.",
      "Visible follow-through every time a concern is raised.",
    ],
    ...book(1, { also: [3, 5, "A"] }),
  },
};

/* ------------------------------------------------------------------ */
/* PREDICTIONS                                                         */
/* ------------------------------------------------------------------ */

export const PREDICTIONS = [
  {
    n: 1,
    name: "Reciprocal reinforcement",
    claim:
      "Inclusive and adaptive capacities reinforce each other. Governing AI inclusively builds adaptive capacity over time, and adapting through inclusive processes strengthens inclusion. Psychological safety mediates the cycle.",
    apply: "Ask which side of the cycle is being skipped in this situation, and what it will cost the other side.",
    constructs: ["IAC", "SAFETY"],
    ...book(1, { also: [9] }),
  },
  {
    n: 2,
    name: "Sensemaking is the mechanism",
    claim:
      "The quality of collective sensemaking decides whether diversity becomes adaptive advantage. Diverse organizations without a process for integrating perspectives will not outperform homogeneous ones. It is the process, not only the composition.",
    apply: "A diverse room is not enough. Name the process that will turn disagreement into a resource.",
    constructs: ["PS"],
    ...book(1, { also: [4, 9] }),
  },
  {
    n: 3,
    name: "Emergent resilience",
    claim:
      "All three capabilities together produce resilience beyond what any one predicts. The effect is emergent, not additive.",
    apply: "Do not fix one capability and call it done. Check which of the other two will make this fix fragile.",
    constructs: ["IAC", "PS", "ECF"],
    ...book(1, { also: [6, 9] }),
  },
  {
    n: 4,
    name: "Asymmetric failure",
    claim:
      "Inclusion deficits constrain adaptive capacity more severely than adaptive deficits constrain inclusion. Adaptation without inclusion scales bias. Inclusion without adaptation may be slow, but it preserves the human capital and trust needed to adapt later.",
    apply: "If you must choose what to protect under time pressure, protect the participation of the people affected.",
    constructs: ["IAC", "ECF"],
    ...book(1, { also: [9] }),
  },
  {
    n: 5,
    name: "Dynamic equilibrium",
    claim:
      "This is never finished. Sustained effectiveness requires continuous recalibration as AI capabilities, workforce composition, and equity challenges change. Any fixed configuration degrades.",
    apply: "Put the review on a calendar. Use the three quarterly questions in TOOLS.quarterly-review.",
    constructs: ["ECF", "SAFETY"],
    ...book(1, { also: [6, 9] }),
  },
];

export const ADAPTIVE_INEQUITY = {
  name: "Adaptive inequity",
  claim:
    "When an organization adapts to AI-driven change with high adaptive capacity but without the participation of the groups the change affects, overall performance can rise while outcome gaps between groups widen.",
  test:
    "Where affected groups took part in the redesign, adaptive capacity narrows the gaps. Where they did not, it widens them, even when overall psychological safety is high.",
  distinct: "Complexity leadership theory and psychological safety research do not make this prediction on their own.",
  watch: ["retention", "promotion", "pay", "performance ratings"],
  ...book(1),
};

/* ------------------------------------------------------------------ */
/* CASES                                                               */
/* kw: weighted keywords. Match on word boundaries, never substrings.  */
/* ------------------------------------------------------------------ */

export const CASES = [
  {
    id: "amazon-resume",
    title: "Amazon's resume screener",
    kind: "real",
    composite: false,
    sector: "technology",
    lead: "IAC",
    constructs: ["IAC", "ECF"],
    summary:
      "A hiring system trained on a decade of mostly male resumes taught itself to prefer men. It penalized the word \"women's\" and downgraded graduates of two all-women's colleges. Engineers could not fix it reliably and the tool was scrapped in 2017.",
    lesson:
      "The engineers were brilliant adapters. Without inclusive governance, the adaptation produced discrimination at scale. The story is not about Amazon.",
    kw: { resume: 3, resumes: 3, hiring: 2, recruit: 2, recruiting: 2, screening: 2, screener: 3, applicant: 2, applicants: 2, vendor: 1, gender: 2, women: 1 },
    ...book(1),
  },
  {
    id: "eeoc-age",
    title: "The age-screening settlement",
    kind: "real",
    composite: false,
    sector: "hiring",
    lead: "IAC",
    constructs: ["IAC", "ECF"],
    summary:
      "Recruiting software automatically rejected women 55 and older and men 60 and older. More than two hundred qualified people never reached a human reviewer. The EEOC settled it in 2023 as the first AI employment discrimination case.",
    lesson:
      "The company almost certainly had a non-discrimination policy. Its technology did not share those values, because no one with the right perspective evaluated the system before it went live.",
    kw: { age: 2, older: 2, eeoc: 3, "age discrimination": 4, rejected: 2, rejects: 2, "over 55": 3, "over 60": 3, applicants: 1 },
    ...book(3, { also: [1, "C"] }),
  },
  {
    id: "mobley-workday",
    title: "Mobley v. Workday",
    kind: "real",
    composite: false,
    sector: "hiring",
    lead: "ECF",
    constructs: ["ECF", "IAC"],
    summary:
      "In 2025 a federal judge certified the first nationwide collective action alleging that AI screening tools discriminated by race, age, and disability. The tools were treated as an agent of the employer.",
    lesson: "The employer owns the sorting. A vendor's product does not move the accountability.",
    kw: { lawsuit: 3, litigation: 3, legal: 2, vendor: 2, liability: 3, disability: 2, workday: 4, sued: 3, compliance: 1 },
    ...book(1, { also: ["C"] }),
  },
  {
    id: "pnas-intersectional",
    title: "The intersectional hiring experiment",
    kind: "research",
    composite: false,
    sector: "hiring",
    lead: "ECF",
    constructs: ["ECF"],
    summary:
      "A 2025 experiment in PNAS Nexus found that leading AI models used in hiring disadvantaged Black male applicants with identical qualifications. The biases were intersectional: Black women, Black men, and White women each saw different outcomes.",
    lesson: "Checking one group at a time can miss the harm. Look at the intersections.",
    kw: { race: 2, racial: 2, intersectional: 4, intersection: 2, bias: 1, "black": 2, identical: 1, qualifications: 1 },
    ...book(1, { also: ["C"] }),
  },
  {
    id: "candidate-seven",
    title: "Candidate Seven",
    kind: "vignette",
    composite: true,
    sector: "hiring",
    lead: "PS",
    constructs: ["PS", "SAFETY"],
    summary:
      "A committee has fifteen minutes and ten candidates ranked by an AI tool with confidence scores. Candidate Seven, a Black woman with a non-traditional career path, is ranked ninth. In most rooms the ranking stands.",
    lesson:
      "If the committee would have interviewed her on her qualifications alone, the ranking should trigger scrutiny of the algorithm, not of the candidate. That only happens if someone can speak up and the committee has a process for using what they say.",
    kw: { ranking: 3, ranked: 3, rank: 2, score: 2, scores: 2, confidence: 2, committee: 2, candidate: 2, candidates: 2, shortlist: 2, "non-traditional": 3, objective: 2 },
    ...book(4),
  },
  {
    id: "room-412",
    title: "Room 412",
    kind: "vignette",
    composite: true,
    sector: "healthcare",
    lead: "SAFETY",
    constructs: ["SAFETY", "PS"],
    summary:
      "An alert says the patient in Room 412 is likely to go into cardiac arrest within four hours. The patient is awake and complaining about the cafeteria food. Trusting the alert blindly is automation bias. Dismissing it is algorithmic aversion.",
    lesson:
      "The best response is to flag the discrepancy, investigate, and combine clinical judgment with the data. That takes a kind of communication most organizations have not built, and a nurse who does not fear being seen as unable to handle the technology.",
    kw: { nurse: 3, nurses: 3, alert: 3, alerts: 2, clinical: 2, patient: 2, patients: 2, hospital: 2, triage: 2, override: 2, instinct: 2, "false alarm": 3 },
    ...book(5),
  },
  {
    id: "readmission-model",
    title: "The readmission risk model",
    kind: "vignette",
    composite: true,
    sector: "healthcare",
    lead: "IAC",
    constructs: ["IAC", "PS", "ECF", "SAFETY"],
    summary:
      "A mid-size healthcare company deploys AI to predict readmission risk and allocate nursing resources. One approach hands it to IT and ships on overall accuracy. The AILT approach first asks who was in the training data, whether nurses helped design it, how clinicians report a wrong recommendation, and how outcomes will be watched by group.",
    lesson:
      "If a nurse sees the system underestimating risk for a group of patients and does not feel safe saying so, the bias persists at algorithmic speed.",
    kw: { readmission: 4, healthcare: 2, clinic: 2, nursing: 2, staffing: 2, rural: 2, "training data": 3, deployment: 1, deploying: 1, allocate: 2 },
    ...book(1),
  },
  {
    id: "synergistic",
    title: "Synergistic Solutions",
    kind: "composite case",
    composite: true,
    sector: "technology",
    lead: "IAC",
    constructs: ["IAC", "PS", "ECF"],
    summary:
      "A more homogeneous technology firm of about 1,200 merged with TechNova, a more diverse firm of about 800. Early months were rumors and distrust. Mixed teams from both companies owned real integration work, town halls ran two-way, and an equity impact analysis showed the consolidation would land on TechNova's workforce. The plan was revised.",
    detail: [
      "A TechNova engineer noticed the AI ticket routing system was trained almost entirely on Synergistic's historical tickets. The rollout was paused, the training data reviewed jointly, and a standing channel created to flag routing errors.",
      "After each cross-company design meeting, a short note listed the decisions made, the people not present, and one open question for someone outside the room.",
      "The equity impact analysis added about two weeks. First-year turnover is described as 8 percent against a benchmark of 15 to 20.",
    ],
    lesson: "The inclusive step took more time up front and prevented costly reversals and talent loss.",
    kw: { merger: 4, merge: 3, merging: 3, merged: 3, acquisition: 3, acquired: 3, integration: 2, consolidation: 3, "two companies": 3, technova: 4, culture: 1 },
    ...book(6, { also: ["B"] }),
  },
  {
    id: "global-dynamics",
    title: "Global Dynamics",
    kind: "composite case",
    composite: true,
    sector: "pharmaceutical",
    lead: "ECF",
    constructs: ["ECF", "IAC", "SAFETY"],
    summary:
      "A pharmaceutical company of more than 15,000 people was losing underrepresented employees at 25 percent a year against 12 percent overall. Exit interviews named culturally incompetent leadership, blocked advancement, and diversity work that was for show. The fix was structural: manager training with follow-up, 360 feedback, ERGs with a formal line to senior leaders, and a promotion audit.",
    detail: [
      "The promotion audit became a standing question in the quarterly talent review: which high-potential employees have not yet led a project visible to senior leaders, and what is the next opportunity that could change that?",
      "Managers reported that the question changed which names came up.",
      "Turnover among those employees is described as falling from 25 percent to 16.",
    ],
    lesson: "An existing process was made to ask something it had not asked before. No new roles were needed.",
    kw: { turnover: 4, retention: 3, quitting: 3, leaving: 2, attrition: 3, promotion: 3, promotions: 3, advancement: 3, erg: 3, ergs: 3, performative: 3, "exit interviews": 3, underrepresented: 2 },
    ...book(6, { also: ["B"] }),
  },
  {
    id: "innovatetech",
    title: "InnovateTech",
    kind: "composite case",
    composite: true,
    sector: "technology",
    lead: "SAFETY",
    constructs: ["SAFETY", "PS", "ECF"],
    summary:
      "An AI-driven restructuring plan set an established, mostly male engineering team against a newer, more diverse team. The fault line was whose work the system would automate. Facilitated workshops mapped the conflict: communication breakdowns, whose expertise counted, and who held power over the deployment. The plan was rewritten with both teams.",
    detail: [
      "One side said written updates slowed work. The other said verbal-only updates left people on different hours with no record of what was decided.",
      "The group agreed to keep short written summaries for any decision affecting more than one sub-team. Both sides later reported fewer repeated arguments about what was already settled.",
      "The lasting norm was inclusive deliberation before any major technology deployment.",
    ],
    lesson: "Leadership first wanted to impose the plan quickly. The junior team naming the power dynamics was the turning point.",
    kw: { conflict: 3, favoritism: 3, restructuring: 2, restructure: 2, "two teams": 3, shift: 2, shifts: 2, handoff: 3, handover: 3, "written": 2, communication: 2, distrust: 2, "power": 1, engineering: 1 },
    ...book(6, { also: ["B"] }),
  },
  {
    id: "greentech",
    title: "GreenTech Solutions",
    kind: "composite case",
    composite: true,
    sector: "sustainability",
    lead: "IAC",
    constructs: ["IAC", "PS"],
    summary:
      "A sustainability firm of about 300 people said it wanted new ideas and let a small group of senior engineers own the pipeline. Junior staff, women, and people outside engineering were overlooked. The change was an idea platform open to everyone, cross-functional teams, mentoring, and innovation metrics tracked by who was actually heard.",
    detail: ["The most commercially successful ideas came from people at the edge of technical and non-technical roles."],
    lesson: "The ideas were already in the building. The hierarchy was the filter.",
    kw: { silo: 3, silos: 3, siloed: 3, junior: 3, ideas: 3, idea: 2, innovation: 3, hierarchy: 2, hierarchical: 2, "top-down": 2, overlooked: 3, frontline: 2, suggestions: 2 },
    ...book(6, { also: ["B"] }),
  },
  {
    id: "community-connect",
    title: "Community Connect",
    kind: "composite case",
    composite: true,
    sector: "nonprofit",
    lead: "PS",
    constructs: ["PS", "IAC"],
    summary:
      "A nonprofit with about 50 staff and 200 volunteers designed programs from its own assumptions. An after-school program missed parents' schedules. A community garden met resistance over who would maintain it. The turn was a participatory needs assessment, regular listening sessions, and a community advisory board of residents.",
    detail: ["Residents said what they actually needed: affordable childcare, job training, youth development, and better communication."],
    lesson: "Participation rose when the neighborhood could change the program, not only attend it.",
    kw: { nonprofit: 4, "non-profit": 4, community: 3, residents: 3, neighborhood: 3, tribal: 2, citizens: 2, "listening session": 4, "advisory board": 4, participation: 2, attendance: 2, volunteers: 2, assumptions: 2 },
    ...book(6, { also: ["B"] }),
  },
  {
    id: "horizon-financial",
    title: "Horizon Financial",
    kind: "composite case",
    composite: true,
    sector: "banking",
    lead: "ECF",
    constructs: ["ECF", "IAC", "PS", "SAFETY"],
    summary:
      "A regional bank's credit model sped up approvals and cut defaults. Within six months, applicants from lower-income zip codes and certain racial groups were denied more often at comparable credit metrics. The bank paused full automation and formed a review group of loan officers, community lending specialists, compliance, and two outside fair-lending advisors.",
    detail: [
      "The model read no credit card history as high risk. Loan officers knew many applicants used local credit unions that never appeared in the commercial data.",
      "The bank reweighted those features, added human review for borderline cases, and set a threshold that would trigger redesign if denial gaps passed a set limit.",
      "Loan officers were given explicit cover to override the system and document why, without penalty. Several did in the first months.",
    ],
    lesson:
      "The technical adaptation worked. The inclusive process decided whether its benefits were distributed or concentrated. The people closest to the consequences stayed inside the loop while the system was still being adjusted.",
    kw: { bank: 4, credit: 4, loan: 4, loans: 4, lending: 4, denial: 3, denials: 3, "zip code": 4, customers: 2, approval: 2, default: 2, override: 2 },
    ...book(6),
  },
  {
    id: "retail-scheduling",
    title: "The scheduling tool",
    kind: "example",
    composite: true,
    sector: "retail",
    lead: "IAC",
    constructs: ["IAC", "PS"],
    summary:
      "Before a retail company deployed an AI scheduling tool, store managers from high-turnover locations pointed out that the model read last-minute call-outs as unreliability. In their stores those call-outs followed bus schedules and school pickup times. The technical team had not seen that in the aggregate data.",
    lesson: "The fix took one meeting. The alternative was finding out after schedules had changed for hundreds of employees.",
    kw: { schedule: 4, schedules: 4, scheduling: 4, "call-outs": 4, callouts: 4, "call outs": 4, attendance: 3, reliability: 3, retail: 3, store: 2, stores: 2, "store managers": 3, hourly: 2 },
    ...book(7),
  },
  {
    id: "ratings-gap",
    title: "The ratings gap",
    kind: "example",
    composite: true,
    sector: "performance management",
    lead: "ECF",
    constructs: ["ECF", "PS"],
    summary:
      "Thirty days after an AI-assisted performance rating system went live, employees without a college degree had lower average ratings than the year before while college-educated employees had higher ones. The overall average had not moved. Front-line managers traced it to training on written self-assessments that favored longer, more formal language.",
    lesson: "The average hid it. A calibration step and plain-language guidance narrowed the gap the next quarter.",
    kw: { performance: 3, rating: 4, ratings: 4, review: 2, reviews: 2, evaluation: 3, evaluations: 3, appraisal: 3, underperforming: 3, "self-assessment": 2, degree: 2, language: 2, flagged: 2 },
    ...book(7),
  },
];

/* Cross-case patterns, Chapter 6 */
export const PATTERNS = [
  { n: 1, name: "The inclusion-speed tradeoff is a false dichotomy", gist: "The inclusive approach took a little more time up front and prevented much larger costs later. The real tradeoff is short-term speed against sustainable outcomes.", ...book(6) },
  { n: 2, name: "Psychological safety was the consistent enabler", gist: "The turning point came when people felt safe enough to contradict leadership's plan. The key information came from the people who first felt least able to share it.", ...book(6) },
  { n: 3, name: "The constructs operated interdependently", gist: "No case showed one construct alone. Pursuing one without the others produced poor results.", ...book(6) },
  { n: 4, name: "Structures, not intent", gist: "The strongest outcomes came where the approach was built into structures. Gains that relied on leadership goodwill were more fragile.", ...book(6) },
  { n: 5, name: "Dynamic equilibrium", gist: "Durable outcomes came from built-in recalibration. Treating the work as a one-time fix saw gains plateau or reverse.", ...book(6) },
];

/* ------------------------------------------------------------------ */
/* TOOLS AND TECHNIQUES                                                */
/* ------------------------------------------------------------------ */

export const TOOLS = [
  {
    id: "equity-audit",
    name: "AI Pre-Deployment Equity Audit",
    when: "Before any AI system that will affect hiring, performance ratings, resource allocation, or customer decisions goes live.",
    constructs: ["IAC", "PS", "ECF", "SAFETY"],
    steps: [
      { n: 1, title: "Map the affected groups", text: "List every role or population whose opportunities, workload, or outcomes the system will influence. Include groups that may not appear in the training data." },
      { n: 2, title: "Check representation in the data and the design team", text: "For each group, note whether their experience informed the training data and whether anyone from that group sat on the design or evaluation team. Gaps here are the first sign that Inclusive Adaptive Capacity is weak." },
      { n: 3, title: "Hold a pre-deployment sensemaking session", text: "Bring the people from Step 1 together with the technical team and walk through how the system will reach its decisions. Ask two questions: where would this system get it wrong in your work, and what local knowledge is missing?" },
      { n: 4, title: "Define equity monitoring triggers", text: "Agree in advance on the comparisons you will track after launch and the gap size that forces a review or pause. Write them down before the system is live so the decision is not made under pressure." },
      { n: 5, title: "Assign clear voice", text: "Name the people who can raise a concern after launch and the path it takes. Make sure they know they will not be penalized for using it. Without this step the earlier steps stay theoretical." },
    ],
    note: "The audit is not a compliance checklist. The point is not to slow adaptation. It is to make adaptive inequity less likely.",
    ...book(7),
  },
  {
    id: "equity-gap-monitor",
    name: "Equity Gap Monitor",
    when: "After launch, to see whether an AI-driven change is widening or narrowing outcome gaps.",
    constructs: ["ECF", "PS"],
    steps: [
      { n: 1, text: "Before launch, list the three to five demographic or role groups most likely to be affected." },
      { n: 2, text: "Choose two or three outcomes that matter: retention rate, promotion rate, average performance rating, or average pay increase." },
      { n: 3, text: "Set a baseline for each group on each outcome from the prior twelve months." },
      { n: 4, text: "After launch, review the same numbers every thirty days." },
      { n: 5, text: "If any group falls more than five percentage points behind the overall average, treat it as a signal for Participatory Sensemaking, not as a reason to defend the system." },
      { n: 6, text: "Record who is in the room when the signal is discussed and what adaptive change follows." },
    ],
    thresholds: { reviewDays: 30, gapPoints: 5, baselineMonths: 12, groups: [3, 5], outcomes: [2, 3] },
    ...book(7),
  },
  {
    id: "quarterly-review",
    name: "Quarterly recalibration review",
    when: "Every quarter, with the same people who own the systems.",
    constructs: ["ECF", "SAFETY"],
    steps: [
      { n: 1, text: "Which groups are seeing different outcomes from the AI systems we deployed this quarter?" },
      { n: 2, text: "Who has raised a concern that has not yet been addressed?" },
      { n: 3, text: "What one process change would make it easier for those concerns to reach the people who can act on them?" },
    ],
    note: "It does not require new data infrastructure.",
    ...book(1),
  },
  {
    id: "independent-first",
    name: "Assess before you look",
    when: "Any decision where an AI recommendation will be on the table.",
    constructs: ["PS"],
    steps: [
      { n: 1, text: "Before reviewing the AI's recommendation, the team forms its own assessment." },
      { n: 2, text: "Compare the two. Agreement raises confidence." },
      { n: 3, text: "Disagreement is information. It marks where human bias or algorithmic bias may be at work." },
    ],
    ...book(4),
  },
  {
    id: "counterfactual",
    name: "The no-algorithm question",
    when: "When a score or ranking is about to stand unexamined.",
    constructs: ["PS"],
    steps: [{ n: 1, text: "Ask: what would we do differently if we did not have the algorithm's recommendation?" }],
    note: "It surfaces the human judgment that automation bias suppresses.",
    ...book(4),
  },
  {
    id: "pre-mortem",
    name: "Pre-mortem",
    when: "Before a major decision.",
    constructs: ["PS", "IAC"],
    steps: [
      { n: 1, text: "Ask the team to imagine the decision has failed badly." },
      { n: 2, text: "Work backward to identify what went wrong." },
      { n: 3, text: "Ask: whose perspective might we be missing that could have predicted this failure?" },
    ],
    ...book(4),
  },
  {
    id: "devils-advocate",
    name: "Assigned dissent",
    when: "When the group is converging fast or the most senior voice is setting the answer.",
    constructs: ["PS", "SAFETY"],
    steps: [
      { n: 1, text: "Assign someone the explicit role of challenging the preferred course of action." },
      { n: 2, text: "Require alternative viewpoints to be formally presented before the decision." },
    ],
    note: "Dissent predicts innovation only where the team has participatory decision norms.",
    ...book(4),
  },
  {
    id: "decision-note",
    name: "The decision note",
    when: "After any meeting where something was decided that affects people who were not there.",
    constructs: ["PS", "IAC"],
    steps: [
      { n: 1, text: "List the decisions made." },
      { n: 2, text: "List the people who were not present." },
      { n: 3, text: "Name one open question that still needs input from someone outside the room." },
    ],
    note: "For any decision that affects more than one sub-team, keep a short written summary so people on different hours have a record.",
    ...book("B", { also: [6] }),
  },
  {
    id: "talent-review-question",
    name: "The talent review question",
    when: "Quarterly talent or promotion review.",
    constructs: ["ECF"],
    steps: [{ n: 1, text: "Which high-potential employees have not yet led a project that is visible to senior leaders, and what is the next opportunity that could change that?" }],
    ...book("B"),
  },
  {
    id: "override-cover",
    name: "Override cover",
    when: "Whenever frontline staff act on a system's recommendation.",
    constructs: ["SAFETY", "ECF"],
    steps: [
      { n: 1, text: "State that the people closest to the work may override the system." },
      { n: 2, text: "Ask them to document the reason." },
      { n: 3, text: "Guarantee no penalty for doing it, and show them how their input changed the system." },
    ],
    ...book(6),
  },
  {
    id: "voice-channels",
    name: "Channels for voice",
    when: "Standing infrastructure.",
    constructs: ["SAFETY"],
    steps: [
      { n: 1, text: "An anonymous reporting channel for AI-related concerns." },
      { n: 2, text: "Regular structured forums where people can describe their experience with AI systems without fear of retaliation." },
      { n: 3, text: "An ombudsperson or designated contact who receives and escalates concerns." },
      { n: 4, text: "Visible follow-through when a concern is raised. If voice leads to no action, people stop speaking." },
      { n: 5, text: "Proactive asking: surveys, mixed focus groups comparing how different groups experience the same system, and exit interviews that ask about AI's role." },
    ],
    ...book(5, { also: [3] }),
  },
  {
    id: "governance-committee",
    name: "AI governance committee",
    when: "One action to take this month.",
    constructs: ["IAC", "ECF"],
    steps: [
      { n: 1, text: "Include representatives from HR, legal, IT, operations, and employee resource groups." },
      { n: 2, text: "Give it authority to review all new AI deployments before launch." },
      { n: 3, text: "Use the equity audit as its review framework." },
    ],
    ...book(11),
  },
  {
    id: "three-360-items",
    name: "Three items for the next 360",
    when: "One action to take this quarter.",
    constructs: ["IAC", "SAFETY", "ECF"],
    steps: [
      { n: 1, text: "This leader ensures diverse perspectives inform major decisions." },
      { n: 2, text: "This leader creates conditions where people feel safe raising concerns about AI or technology." },
      { n: 3, text: "This leader monitors whether organizational changes affect different groups equitably." },
    ],
    ...book(12),
  },
];

/* ------------------------------------------------------------------ */
/* MOVES: what to do next, by lead construct                           */
/* ------------------------------------------------------------------ */

export const MOVES = {
  IAC: [
    { text: "Map who is involved in this decision. Then ask whose work it will change most and whether they are at the table.", ...book(2) },
    { text: "List every role or population the system will influence, including groups that may not appear in the data.", tool: "equity-audit", ...book(7) },
    { text: "For each affected group, note whether anyone from that group sits on the design or evaluation team.", tool: "equity-audit", ...book(7) },
    { text: "Ask the room what information is missing because certain people are not yet in it.", ...book(6) },
    { text: "Put the work in a mixed team with a real mandate, not a consultation.", ...book(6) },
    { text: "Before the decision is final, show what in it changed because of who took part.", ...book("A") },
    { text: "Pause the rollout long enough for a joint review of the training data.", ...book(6) },
    { text: "Open the idea pipeline to everyone and track whose ideas are actually heard.", ...book(6) },
    { text: "Give an employee group formal authority to review the deployment, not an advisory seat.", ...book(3) },
    { text: "Check whether the people you involve still reflect the people the decision affects.", ...book("A") },
    { text: "Research one case of AI bias in your own industry and walk your team through where the participation gap was.", ...book(14) },
    { text: "Stand up a governance committee with authority to review deployments before launch.", tool: "governance-committee", ...book(11) },
  ],
  PS: [
    { text: "Have the team form its own assessment before anyone sees the AI's recommendation.", tool: "independent-first", ...book(4) },
    { text: "Ask what the group would do if it did not have the algorithm's recommendation.", tool: "counterfactual", ...book(4) },
    { text: "Run a pre-mortem and ask whose perspective could have predicted the failure.", tool: "pre-mortem", ...book(4) },
    { text: "Assign one person to challenge the preferred course of action.", tool: "devils-advocate", ...book(4) },
    { text: "Put four views in the room: the person who understands the model, the person who knows the law, the frontline manager, and the person who knows which groups are most at risk.", ...book(4) },
    { text: "Ask five people from different backgrounds how the same system affects their work. Compare the answers. The differences are your data.", ...book(5) },
    { text: "After the meeting, write the decisions made, who was not present, and one open question for someone outside the room.", tool: "decision-note", ...book("B") },
    { text: "Treat a gap in the numbers as a signal to interpret together, not a reason to defend the system.", tool: "equity-gap-monitor", ...book(7) },
    { text: "Run the town hall as two-way sensemaking. Say what is not yet known.", ...book("B") },
    { text: "When new information contradicts the plan, open the plan up for discussion.", ...book("A") },
    { text: "Keep a short written summary of any decision that affects more than one sub-team or shift.", tool: "decision-note", ...book(6) },
    { text: "Hold regular listening sessions in a place and at a time the affected people can actually attend.", ...book(6) },
  ],
  ECF: [
    { text: "Name who bears the cost of this change before the plan is locked.", ...book(1) },
    { text: "List which roles are eliminated and who holds them.", ...book(4) },
    { text: "Run an equity impact analysis on the plan. Expect it to add days or weeks, and expect it to prevent a reversal.", ...book("B") },
    { text: "Pick two or three outcomes and set a twelve-month baseline for each affected group before launch.", tool: "equity-gap-monitor", ...book(7) },
    { text: "Write down the gap size that forces a review or pause, before the system is live.", tool: "equity-audit", ...book(7) },
    { text: "Review the numbers by group every thirty days. Do not rely on the average.", tool: "equity-gap-monitor", ...book(7) },
    { text: "Add a human review step for borderline cases from the groups the system serves worst.", ...book(6) },
    { text: "Check who has access to the AI tools and training, and close the gap.", ...book(3) },
    { text: "Give the people responsible for equity review real authority to pause or modify the deployment.", ...book(4) },
    { text: "Add the talent review question to the next promotion cycle.", tool: "talent-review-question", ...book("B") },
    { text: "Put the three quarterly questions on the calendar with the people who own the system.", tool: "quarterly-review", ...book(1) },
    { text: "Be willing to change course even when the system is otherwise performing well.", ...book(4) },
  ],
  SAFETY: [
    { text: "Ask three people from different backgrounds the comfort question. Listen without defending. Write down what you hear.", script: "comfort-question", ...book(3) },
    { text: "Give the people closest to the work explicit cover to override the system and document why, with no penalty.", tool: "override-cover", ...book(6) },
    { text: "Name who can raise a concern after launch and the path the concern takes.", tool: "equity-audit", ...book(7) },
    { text: "Publicly question an AI recommendation yourself, so others see it is allowed.", ...book(5) },
    { text: "Say what you know, what you do not know, and how you will figure it out together.", script: "unsettling", ...book(5) },
    { text: "Follow through visibly on the next concern raised. People stop speaking when voice leads to nothing.", ...book(5) },
    { text: "Count how many levels a frontline concern has to travel before someone can act on it. Shorten it.", ...book(2) },
    { text: "Watch how you respond the next time someone brings bad news. One punitive response undoes months.", ...book(3) },
    { text: "Open an anonymous channel for AI concerns and name the person who reads it.", tool: "voice-channels", ...book(5) },
    { text: "Show people how their input changed the system. Confidence follows evidence that speaking worked.", ...book(6) },
    { text: "Check whether underrepresented employees report the same safety as everyone else. If you do not know, find out.", ...book(3) },
    { text: "Change one policy or practice this year because of what an underrepresented employee told you, and say so.", ...book(3) },
  ],
};

/* ------------------------------------------------------------------ */
/* SCRIPTS: exact sentences from the book a leader can say             */
/* ------------------------------------------------------------------ */

export const SCRIPTS = [
  { id: "unsettling", constructs: ["SAFETY", "PS"], use: "You are announcing a change that will alter people's roles.", quote: "I understand this is unsettling, and here is what we know, what we do not yet know, and how we are going to figure it out together.", ...book(5) },
  { id: "comfort-question", constructs: ["SAFETY"], use: "A one-on-one with someone whose background differs from yours.", quote: "What is one thing about how we work that you think needs to change, but that you have not felt comfortable raising?", ...book(3) },
  { id: "no-algorithm", constructs: ["PS"], use: "A score or ranking is about to decide the matter.", quote: "What would we do differently if we did not have the algorithm's recommendation?", ...book(4) },
  { id: "missing-perspective", constructs: ["PS", "IAC"], use: "A pre-mortem, after the team has imagined the failure.", quote: "Whose perspective might we be missing that could have predicted this failure?", ...book(4) },
  { id: "unclear-decisions", constructs: ["PS"], use: "You are opening an integration or change workshop.", quote: "Which decisions feel most unclear right now?", ...book(6) },
  { id: "whose-work", constructs: ["IAC", "ECF"], use: "The room is about to adopt a new process.", quote: "Whose daily work will change the most if we adopt this?", ...book(6) },
  { id: "not-in-room", constructs: ["IAC"], use: "A planning meeting where the people affected are not present.", quote: "What information are we missing because certain people are not yet in the room?", ...book(6) },
  { id: "local-knowledge", constructs: ["PS", "IAC"], use: "You are with frontline staff before a system goes live.", quote: "What local knowledge is missing?", ...book(7) },
  { id: "get-it-wrong", constructs: ["PS", "IAC"], use: "The pre-deployment session, with the people who do the work.", quote: "Where would this system get it wrong in your work?", ...book(7) },
  { id: "trained-on", constructs: ["IAC"], use: "A vendor or technical team is presenting a new system.", quote: "What data was this system trained on?", ...book(2) },
  { id: "varies-by-group", constructs: ["ECF"], use: "A vendor tells you the system is accurate overall.", quote: "How does this algorithm's output vary across demographic groups?", ...book(2) },
  { id: "different-outcomes", constructs: ["ECF"], use: "The quarterly review, with the results by group on the table.", quote: "Which groups are seeing different outcomes from the AI systems we deployed this quarter?", ...book(1) },
  { id: "unaddressed-concern", constructs: ["SAFETY"], use: "The quarterly review, checking what was raised and then dropped.", quote: "Who has raised a concern that has not yet been addressed?", ...book(1) },
  { id: "process-change", constructs: ["SAFETY", "ECF"], use: "The quarterly review, deciding what to change next.", quote: "What one process change would make it easier for those concerns to reach the people who can act on them?", ...book(1) },
  { id: "visible-project", constructs: ["ECF"], use: "A talent review where the same names keep coming up.", quote: "Which high-potential employees have not yet led a project that is visible to senior leaders, and what is the next opportunity that could change that?", ...book("B") },
];

/* ------------------------------------------------------------------ */
/* DIAGNOSTICS: "For Your Organization" sections                        */
/* ------------------------------------------------------------------ */

export const DIAGNOSTICS = [
  {
    chapter: 2,
    topic: "Building adaptive capacity",
    constructs: ["IAC", "SAFETY"],
    questions: [
      "When your organization last faced a major disruption, how quickly did it respond, and whose input shaped the response?",
      "Does your organization have formal mechanisms for detecting when established practices are no longer working?",
      "If a frontline employee identified a problem with an AI system tomorrow, how many levels of hierarchy would the concern have to travel before reaching someone with authority to act?",
    ],
    action: "Identify one decision your organization is making about technology, restructuring, or process change. Map who is involved. Then ask whose perspective is missing, and whether the people whose work is most affected are at the table.",
    horizon: "week",
    ...book(2),
  },
  {
    chapter: 3,
    topic: "Strengthening inclusive practices",
    constructs: ["SAFETY", "IAC"],
    questions: [
      "Do employees from underrepresented groups report the same level of psychological safety as employees from majority groups? If you do not know, that is itself diagnostic.",
      "When your organization makes decisions about AI tools, are the people most affected by those systems included in the evaluation process?",
      "In the past year, has your organization changed any policy, practice, or system based on feedback from employees of underrepresented groups?",
    ],
    action: "Ask three people from different demographic backgrounds the comfort question. Listen without defending. Write down what you hear.",
    horizon: "week",
    ...book(3),
  },
  {
    chapter: 4,
    topic: "Inclusive strategic decision-making",
    constructs: ["PS"],
    questions: [
      "When your leadership team evaluates an AI-generated recommendation, how many different interpretive frameworks are represented in the room?",
      "Does your organization have a formal process for identifying and mitigating cognitive biases in strategic decisions, including biases encoded in the data your AI systems use?",
      "When was the last time a strategic decision was changed because someone with less positional authority raised a concern?",
    ],
    action: "Before your next major decision, conduct a pre-mortem.",
    horizon: "week",
    ...book(4),
  },
  {
    chapter: 5,
    topic: "Communication in the AI age",
    constructs: ["SAFETY", "ECF", "PS"],
    questions: [
      "Do your employees trust the AI systems they interact with at work, and is that trust calibrated or blind?",
      "When your organization communicates about AI-driven changes, is the communication one-directional or bidirectional?",
      "Do employees across all demographic groups have equal access to AI tools, training, and support?",
    ],
    action: "Identify one AI system your organization uses. Ask five employees from different backgrounds to describe how it affects their work. Compare their answers. The differences are your data.",
    horizon: "week",
    ...book(5),
  },
  {
    chapter: 6,
    topic: "Learning from the cases",
    constructs: ["SAFETY", "IAC", "PS", "ECF"],
    questions: [
      "Which of the six case studies most closely resembles your organization's current situation? What can you learn from that organization's approach?",
      "In the case studies, the turning point always involved someone feeling safe enough to voice a concern that leadership had not anticipated. In your organization, how likely is it that such a concern would be voiced?",
      "Which AILT construct (Inclusive Adaptive Capacity, Participatory Sensemaking, or Equity-Centered Flexibility) is weakest in your organization right now?",
    ],
    action: null,
    horizon: null,
    ...book(6),
  },
  {
    chapter: 11,
    topic: "Building AILT into your structure",
    constructs: ["IAC", "ECF"],
    questions: [
      "Does your AI governance structure include diverse stakeholder representation with real decision-making authority, not as a checkbox?",
      "Are psychological safety scores, demographic patterns in AI-influenced decisions, and equity impact assessments tracked alongside traditional performance metrics?",
      "Is there a specific person or team responsible for evaluating AI deployments for equity impacts before, during, and after implementation?",
    ],
    action: "Establish an AI governance committee with representatives from HR, legal, IT, operations, and employee resource groups. Give it authority to review all new AI deployments before launch.",
    horizon: "month",
    ...book(11),
  },
  {
    chapter: 12,
    topic: "Developing AILT leaders",
    constructs: ["IAC", "ECF", "SAFETY"],
    questions: [
      "Does your leadership development program address the intersection of adaptive capacity and inclusive practice, or treat them as separate competencies?",
      "Are leaders evaluated on how they manage the equity implications of change, or only on whether change is implemented on time and on budget?",
      "Can your leaders ask governance questions about AI systems: whose data, whose perspectives, and whose outcomes?",
    ],
    action: "Add three AILT-specific items to your next leadership 360-degree review.",
    horizon: "quarter",
    ...book(12),
  },
  {
    chapter: 13,
    topic: "Anticipating and overcoming obstacles",
    constructs: ["IAC", "ECF"],
    questions: [
      "What is the most likely source of resistance in your organization: leadership skepticism, middle-management inertia, employee fatigue, or structural barriers?",
      "Has your organization had a failed diversity or inclusion initiative? What failed, and does AILT address the root cause?",
      "Is your approach to AI governance reactive, responding after problems emerge, or proactive, building inclusive governance before deployment?",
    ],
    action: "Identify one specific obstacle that has blocked inclusive and adaptive practice before. Design a small pilot that addresses it using one construct. Measure the result. Scale what works.",
    horizon: "month",
    ...book(13),
  },
  {
    chapter: 14,
    topic: "Adapting AILT to your sector",
    constructs: ["IAC", "PS", "ECF"],
    questions: [
      "What sector-specific factors shape how AI is deployed in your industry: regulation, customer expectations, workforce demographics, or competitive pressure?",
      "How do your industry's norms around hierarchy, decision-making, and communication affect whether Participatory Sensemaking is feasible?",
      "What are the highest-stakes AI applications in your sector, and who bears the greatest risk if they produce biased outcomes?",
    ],
    action: "Research one case of AI bias in your industry. Present it to your team and ask: what was the Inclusive Adaptive Capacity gap, how could Participatory Sensemaking have caught it earlier, and what Equity-Centered Flexibility measures would have prevented the harm?",
    horizon: "week",
    ...book(14),
  },
];

/* ------------------------------------------------------------------ */
/* SECTORS, Chapter 14                                                 */
/* ------------------------------------------------------------------ */

export const SECTORS = [
  { id: "for-profit", match: ["company", "corporate", "business", "retail", "tech", "finance", "bank", "manufacturing"], note: "The tension is competitive advantage against ethical deployment. Expect to show a return. Check whether the performance system rewards individual achievement in a way that discourages the collaboration this work needs.", ...book(14) },
  { id: "public", match: ["government", "agency", "city", "county", "state", "federal", "tribal", "nation", "public"], note: "In criminal justice, social services, and public health, algorithmic bias can be a civil rights violation. Command-and-control hierarchy is the usual barrier to participation.", ...book(14) },
  { id: "education", match: ["school", "university", "college", "district", "education", "students"], note: "The test is whether AI-powered educational technology serves all students equitably.", ...book(14) },
  { id: "nonprofit", match: ["nonprofit", "non-profit", "ngo", "community", "foundation", "charity"], note: "The tension is AI-driven efficiency against community-centered, relational work. Budgets are thin and volunteers carry much of the load, so start small and decide with the community, not for it.", ...book(14) },
  { id: "healthcare", match: ["health", "hospital", "clinic", "clinical", "nursing", "patient"], note: "Inclusion shows up directly in patient outcomes. Hierarchy built on expertise, pressure, and long hours make it harder for the person who sees the problem to say so.", ...book(14) },
];

/* ------------------------------------------------------------------ */
/* INSTRUMENT, Appendix A. Proposed. Not yet validated.                 */
/* 7-point scale. Items 43, 45, 47 are reverse-scored.                  */
/* ------------------------------------------------------------------ */

const it = (n, text, construct, dimension = null, reverse = false, src = "AILT") => ({ n, text, construct, dimension, reverse, src });

export const INSTRUMENT = {
  name: "Proposed AILT Assessment Instrument",
  status: "Proposed. It has not yet undergone formal psychometric validation.",
  referent: "Items describe the organization and the team, not the individual rater.",
  scale: { min: 1, max: 7, minLabel: "Strongly Disagree", maxLabel: "Strongly Agree" },
  counts: { IAC: 18, PS: 12, ECF: 12, SAFETY: 10, total: 52 },
  maxScore: 364,
  administration: "Administer anonymously. For organizational assessment the book recommends at least 200 respondents with stratified sampling.",
  items: [
    it(1, "When our organization faces a new challenge, leaders actively seek input from people with different backgrounds and experiences.", "IAC", "breadth"),
    it(2, "Strategic decisions are informed by perspectives from multiple levels, functions, and demographic groups.", "IAC", "breadth"),
    it(3, "People whose work is most affected by organizational changes are included in planning those changes.", "IAC", "breadth"),
    it(4, "Our organization actively seeks out viewpoints that challenge the prevailing perspective before making important decisions.", "IAC", "breadth"),
    it(5, "When AI systems or new technologies are introduced, people from diverse backgrounds are included in the evaluation process.", "IAC", "breadth"),
    it(6, "Leaders make a genuine effort to understand perspectives that differ from their own before reaching a decision.", "IAC", "breadth"),
    it(7, "Diverse perspectives are not just collected but actively synthesized into new solutions.", "IAC", "depth"),
    it(8, "When people from different backgrounds disagree, the organization treats the disagreement as a resource rather than a problem.", "IAC", "depth"),
    it(9, "Team meetings result in solutions that combine insights from multiple perspectives rather than defaulting to the most senior person's view.", "IAC", "depth"),
    it(10, "The organization has effective processes for integrating technical expertise with the lived experiences of diverse stakeholders.", "IAC", "depth"),
    it(11, "Final decisions about new systems or technologies visibly reflect input from the people who will use them.", "IAC", "depth"),
    it(12, "Complex problems are typically addressed by bringing together people with complementary knowledge and experiences.", "IAC", "depth"),
    it(13, "The organization regularly examines whether its inclusion practices are actually working for all groups.", "IAC", "reflexivity"),
    it(14, "When organizational conditions change, leaders adjust how they involve diverse stakeholders in decision-making.", "IAC", "reflexivity"),
    it(15, "The organization is willing to change established practices when new perspectives show they are no longer working.", "IAC", "reflexivity"),
    it(16, "Leaders acknowledge when their initial approach to a challenge was not inclusive enough and adjust accordingly.", "IAC", "reflexivity"),
    it(17, "The organization reviews whether the people it involves in decisions still reflect the people those decisions affect.", "IAC", "reflexivity"),
    it(18, "Feedback from employees of all backgrounds is used to continuously improve how the organization manages change.", "IAC", "reflexivity"),
    it(19, "When the organization faces an ambiguous situation, leaders facilitate collective discussion to develop shared understanding.", "PS"),
    it(20, "People feel comfortable offering their interpretation of confusing situations, even if it differs from the official narrative.", "PS"),
    it(21, "When AI or automated systems produce unexpected results, diverse team members are involved in interpreting what happened.", "PS"),
    it(22, "The organization values employees' different interpretations of the same situation rather than insisting on a single \"correct\" reading.", "PS"),
    it(23, "Before acting on data or algorithmic recommendations, the organization encourages people to question the assumptions behind them.", "PS"),
    it(24, "When facing a crisis, leaders bring together people with different perspectives to make sense of what is happening.", "PS"),
    it(25, "Frontline employees' observations about how things are working are taken as seriously as management's assessments.", "PS"),
    it(26, "The organization has structured opportunities (forums, meetings, channels) for employees to collectively discuss the implications of organizational changes.", "PS"),
    it(27, "When new information contradicts existing plans, leaders open the plan up for discussion.", "PS"),
    it(28, "Employees from underrepresented groups are actively included in discussions about how changes will affect different parts of the workforce.", "PS"),
    it(29, "The organization encourages people to voice concerns about new technologies or systems, even after implementation.", "PS"),
    it(30, "Leaders openly acknowledge what they don't know.", "PS"),
    it(31, "When implementing changes, leaders proactively assess how those changes might affect different groups differently.", "ECF"),
    it(32, "If a change is found to disproportionately burden certain groups, the organization adjusts to address the inequity.", "ECF"),
    it(33, "The organization balances the need for speed during change with the need for equitable outcomes.", "ECF"),
    it(34, "Access to training on new technologies is distributed equitably across demographic groups.", "ECF"),
    it(35, "When AI or automated systems are deployed, the organization monitors whether they produce different outcomes for different groups.", "ECF"),
    it(36, "Leaders adapt the support they offer during change to the different needs of different groups.", "ECF"),
    it(37, "Performance evaluation processes are regularly reviewed for potential bias, including bias introduced by technology.", "ECF"),
    it(38, "When restructuring occurs, equity implications (which roles are eliminated and who holds them) are considered as part of planning.", "ECF"),
    it(39, "Additional support is provided to employees who face greater challenges during periods of change.", "ECF"),
    it(40, "Leaders are held accountable for ensuring that organizational changes advance rather than undermine equity goals.", "ECF"),
    it(41, "The approach to equity evolves as conditions change, rather than relying on fixed policies regardless of context.", "ECF"),
    it(42, "When AI or automated decision-making tools are implemented, clear processes exist for employees to raise equity concerns.", "ECF"),
    it(43, "If you make a mistake on this team, it is often held against you.", "SAFETY", null, true, "Edmondson (1999)"),
    it(44, "Members of this team are able to bring up problems and tough issues.", "SAFETY", null, false, "Edmondson (1999)"),
    it(45, "People on this team sometimes reject others for being different.", "SAFETY", null, true, "Edmondson (1999)"),
    it(46, "It is safe to take a risk on this team.", "SAFETY", null, false, "Edmondson (1999)"),
    it(47, "It is difficult to ask other members of this team for help.", "SAFETY", null, true, "Edmondson (1999)"),
    it(48, "No one on this team would deliberately act in a way that undermines my efforts.", "SAFETY", null, false, "Edmondson (1999)"),
    it(49, "Working with members of this team, my unique skills and talents are valued and utilized.", "SAFETY", null, false, "Edmondson (1999)"),
    it(50, "I feel comfortable raising concerns about how AI or automated systems are being used.", "SAFETY"),
    it(51, "If I reported that an AI system appeared to produce biased or unfair results, I believe my concern would be taken seriously.", "SAFETY"),
    it(52, "I feel safe questioning algorithmic or data-driven recommendations, even when they come from senior leadership or technical experts.", "SAFETY"),
  ],
  sourceType: "book",
  chapter: "A",
};

/** Reverse-score aware. answers: { [n]: 1..7 }. Returns percent per construct. */
export function scoreInstrument(answers) {
  const out = {};
  for (const key of ["IAC", "PS", "ECF", "SAFETY"]) {
    const items = INSTRUMENT.items.filter((i) => i.construct === key);
    let sum = 0;
    let answered = 0;
    for (const i of items) {
      const v = answers[i.n];
      if (!v) continue;
      sum += i.reverse ? 8 - v : v;
      answered += 1;
    }
    out[key] = {
      answered,
      of: items.length,
      sum,
      max: items.length * 7,
      pct: answered ? Math.round(((sum / answered - 1) / 6) * 100) : null,
    };
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* EVIDENCE: numbers the tools may cite, with the book's own caveats    */
/* ------------------------------------------------------------------ */

export const EVIDENCE = [
  { id: "inclusive-leadership", stat: "105 independent samples, 39,948 participants", claim: "Inclusive leadership predicts task performance, innovation, creativity, and voice, and lower turnover intention, with psychological safety among the mediators.", cite: "Li, Ling, and Zhu (2025)", caveat: null, ...book("C") },
  { id: "psych-safety", stat: "136 samples, more than 22,000 individuals, more than 5,000 groups", claim: "Psychological safety predicts information sharing, learning, creativity, and performance. Positive leader relations are its strongest antecedent.", cite: "Frazier et al. (2017)", caveat: null, ...book("C") },
  { id: "shared-leadership", stat: "42 samples", claim: "Shared leadership predicts team effectiveness even after controlling for hierarchical leadership.", cite: "Wang et al. (2014)", caveat: null, ...book("C") },
  { id: "dissent", stat: "32 teams", claim: "Minority dissent predicts team innovation only when the team has participatory decision-making norms.", cite: "De Dreu and West (2001)", caveat: null, ...book(4) },
  { id: "structures", stat: "708 organizations over 31 years", claim: "Structural accountability mechanisms produce more durable diversity gains than training-based approaches.", cite: "Kalev et al. (2006)", caveat: null, ...book(3) },
  { id: "active-training", stat: "65 studies", claim: "Active learning methods change attitudes and behavior more than lectures and reading. Longer programs last longer.", cite: "Kalinoski et al. (2013)", caveat: null, ...book("C") },
  { id: "diversity-profit", stat: "36 percent more likely to have above-average profitability", claim: "Top-quartile ethnic and cultural diversity is associated with higher profitability.", cite: "Dixon-Fyle et al. (2020)", caveat: "Correlational. An independent reanalysis could not reproduce the figures (Green and Hand, 2024). Always show this caveat.", ...book(1, { also: ["C"] }) },
  { id: "ai-adoption", stat: "88 percent of organizations use AI in at least one business function", claim: "AI is already inside most organizations.", cite: "McKinsey and Company (2025)", caveat: null, ...book(1) },
  { id: "ai-bias-cost", stat: "More than one in three businesses", claim: "Have lost revenue, customers, or legal fees to AI bias.", cite: "TechClass (2026)", caveat: null, ...book(1) },
  { id: "ai-access", stat: "54 percent of workers used AI in the past year. The wage premium for AI skills is 56 percent.", claim: "An AI access divide is forming along existing lines of inequality.", cite: "PwC (2025)", caveat: null, ...book(3) },
  { id: "eeoc", stat: "More than 200 applicants, $365,000 settlement", claim: "First AI employment discrimination settlement.", cite: "EEOC (2023)", caveat: null, ...book("C") },
];

/* ------------------------------------------------------------------ */
/* RESEARCH: published work outside the book.                          */
/* Every entry was checked against its publisher or issuing agency.     */
/* `finding` is a paraphrase. `note` states the limit of the source.    */
/* These entries support a practice. None of them tests AILT.          */
/* ------------------------------------------------------------------ */

const research = (id, o) => ({ id, sourceType: "research", ...o });

export const RESEARCH = [
  research("nist-ai-rmf", {
    kind: "standard", year: 2023, cite: "NIST AI RMF 1.0 (2023)",
    ref: "National Institute of Standards and Technology. (2023). Artificial Intelligence Risk Management Framework (AI RMF 1.0) (NIST AI 100-1). U.S. Department of Commerce.",
    url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf",
    finding: "A federal framework for managing AI risk, organized as four functions: govern, map, measure, and manage. Each function lists outcomes an organization can check itself against.",
    note: "Voluntary. It is a reference standard, not a legal requirement.",
  }),
  research("nist-xai", {
    kind: "standard", year: 2021, cite: "Phillips et al. (2021)",
    ref: "Phillips, P. J., Hahn, C. A., Fontana, P. C., Yates, A. N., Greene, K., Broniatowski, D. A., & Przybocki, M. A. (2021). Four principles of explainable artificial intelligence (NISTIR 8312). National Institute of Standards and Technology.",
    url: "https://doi.org/10.6028/NIST.IR.8312",
    finding: "Proposes four principles for explainable AI: explanation, meaningful, explanation accuracy, and knowledge limits. The meaningful principle says an explanation has to be understandable to the person receiving it.",
    note: "A proposal from NIST researchers, not a requirement.",
  }),
  research("eu-ai-act", {
    kind: "law", year: 2024, cite: "EU AI Act (2024)",
    ref: "Regulation (EU) 2024/1689 of the European Parliament and of the Council laying down harmonised rules on artificial intelligence (Artificial Intelligence Act). Articles 12, 14, 26, and 86.",
    url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26",
    finding: "For high-risk AI systems: automatic event logs (Article 12), people able to disregard or override the output and aware of automation bias (Article 14), employers informing workers and their representatives before workplace use and keeping logs at least six months (Article 26), and a right to a clear and meaningful explanation of a decision (Article 86).",
    note: "European Union law for high-risk systems. Cited here as a reference standard. It does not by itself bind an employer outside the EU, and its application dates for high-risk systems have shifted.",
  }),
  research("nyc-ll144", {
    kind: "law", year: 2021, cite: "NYC Local Law 144 (2021)",
    ref: "New York City Local Law 144 of 2021, Automated Employment Decision Tools, and Rules of the City of New York, Title 6, Chapter 5, Subchapter T. NYC Department of Consumer and Worker Protection.",
    url: "https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page",
    finding: "An employer may not use an automated tool for hiring or promotion unless an independent auditor completed a bias audit within one year before its use, and a summary of the results is public.",
    note: "Applies to hiring and promotion tools used in New York City. Cited as an example of what a regulator asks for.",
  }),
  research("uniform-guidelines", {
    kind: "law", year: 1978, cite: "Uniform Guidelines, 29 CFR 1607.4 (1978)",
    ref: "Uniform Guidelines on Employee Selection Procedures, 29 C.F.R. § 1607.4 (1978). Equal Employment Opportunity Commission.",
    url: "https://www.law.cornell.edu/cfr/text/29/1607.4",
    finding: "The user of a selection procedure should keep records that show its impact by race, sex, and ethnic group. A selection rate for one group below four-fifths of the highest group's rate is generally treated as evidence of adverse impact.",
    note: "The four-fifths rule is a rule of thumb, not a safe harbor. Smaller differences can still count.",
  }),
  research("eeoc-records", {
    kind: "law", year: 1972, cite: "29 CFR 1602.14",
    ref: "Preservation of records made or kept, 29 C.F.R. § 1602.14 (1972, as amended). Equal Employment Opportunity Commission.",
    url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XIV/part-1602/subpart-C/section-1602.14",
    finding: "Personnel and employment records, including records of hiring, promotion, and termination, must be kept for one year, and until final disposition once a charge is filed.",
    note: "A minimum for covered employers. It does not name AI systems.",
  }),
  research("mobley-order", {
    kind: "case", year: 2025, cite: "Mobley v. Workday, Inc. (N.D. Cal.)",
    ref: "Mobley v. Workday, Inc., No. 23-cv-00770-RFL (N.D. Cal.). Order on motion to dismiss (July 2024) and order granting preliminary collective certification (May 16, 2025).",
    url: "https://www.govinfo.gov/content/pkg/USCOURTS-cand-3_23-cv-00770/pdf/USCOURTS-cand-3_23-cv-00770-1.pdf",
    finding: "The court let claims proceed on the theory that a screening vendor acted as an agent of the employers that used it, then granted preliminary certification of a collective on the age claim.",
    note: "The case is ongoing. These are rulings on pleadings and certification, not findings of discrimination.",
  }),
  research("edmondson-1999", {
    kind: "study", year: 1999, cite: "Edmondson (1999)",
    ref: "Edmondson, A. (1999). Psychological safety and learning behavior in work teams. Administrative Science Quarterly, 44(2), 350-383.",
    url: "https://doi.org/10.2307/2666999",
    finding: "In 51 work teams at a manufacturing company, team psychological safety was associated with learning behavior.",
    note: "One company. An association, not proof of cause.",
  }),
  research("detert-burris-2007", {
    kind: "study", year: 2007, cite: "Detert and Burris (2007)",
    ref: "Detert, J. R., & Burris, E. R. (2007). Leadership behavior and employee voice: Is the door really open? Academy of Management Journal, 50(4), 869-884.",
    url: "https://doi.org/10.5465/amj.2007.26279183",
    finding: "In a two-phase study, managerial openness was the leader behavior most consistently related to employees speaking up with ideas for improvement.",
    note: "A restaurant chain. Voice was about improvement ideas in general, not about AI.",
  }),
  research("morrison-milliken-2000", {
    kind: "study", year: 2000, cite: "Morrison and Milliken (2000)",
    ref: "Morrison, E. W., & Milliken, F. J. (2000). Organizational silence: A barrier to change and development in a pluralistic world. Academy of Management Review, 25(4), 706-725.",
    url: "https://doi.org/10.2307/259200",
    finding: "Argues that when people come to believe speaking up is unwise, silence becomes an organization-wide pattern that blocks the feedback change depends on.",
    note: "A theory paper. It proposes the pattern and does not test it.",
  }),
  research("nembhard-edmondson-2006", {
    kind: "study", year: 2006, cite: "Nembhard and Edmondson (2006)",
    ref: "Nembhard, I. M., & Edmondson, A. C. (2006). Making it safe: The effects of leader inclusiveness and professional status on psychological safety and improvement efforts in health care teams. Journal of Organizational Behavior, 27(7), 941-966.",
    url: "https://doi.org/10.1002/job.413",
    finding: "In 23 neonatal intensive care units, leaders who invited and appreciated others' contributions had teams with higher psychological safety, and that narrowed the gap between higher and lower status staff.",
    note: "Health care teams. Survey data.",
  }),
  research("parasuraman-manzey-2010", {
    kind: "study", year: 2010, cite: "Parasuraman and Manzey (2010)",
    ref: "Parasuraman, R., & Manzey, D. H. (2010). Complacency and bias in human use of automation: An attentional integration. Human Factors, 52(3), 381-410.",
    url: "https://doi.org/10.1177/0018720810376055",
    finding: "A review of the research on automation bias. It appears in novices and experts alike and is not removed by training or instructions alone.",
    note: "A review of earlier studies of automated decision aids.",
  }),
  research("heifetz-1994", {
    kind: "study", year: 1994, cite: "Heifetz (1994)",
    ref: "Heifetz, R. A. (1994). Leadership without easy answers. Belknap Press of Harvard University Press.",
    url: "https://www.hks.harvard.edu/centers/cpl/publications/leadership-without-easy-answers",
    finding: "Separates technical problems, which existing expertise can solve, from adaptive challenges, which require the people who have the problem to learn and change.",
    note: "A book of theory and cases, not a controlled study.",
  }),
  research("maitlis-2005", {
    kind: "study", year: 2005, cite: "Maitlis (2005)",
    ref: "Maitlis, S. (2005). The social processes of organizational sensemaking. Academy of Management Journal, 48(1), 21-49.",
    finding: "A longitudinal study that found organizational sensemaking takes four forms: guided, fragmented, restricted, and minimal. Each has its own pattern of interaction between leaders and stakeholders.",
    note: "A longitudinal field study. It describes how sensemaking happens and does not test an intervention.",
  }),
  research("shore-2011", {
    kind: "study", year: 2011, cite: "Shore et al. (2011)",
    ref: "Shore, L. M., Randel, A. E., Chung, B. G., Dean, M. A., Holcombe Ehrhart, K., & Singh, G. (2011). Inclusion and diversity in work groups: A review and model for future research. Journal of Management, 37(4), 1262-1289.",
    url: "https://doi.org/10.1177/0149206310385943",
    finding: "Defines inclusion in a work group as meeting two needs at once: belonging, and being valued for what makes a person different.",
    note: "A review and a proposed model.",
  }),
  research("nishii-2013", {
    kind: "study", year: 2013, cite: "Nishii (2013)",
    ref: "Nishii, L. H. (2013). The benefits of climate for inclusion for gender-diverse groups. Academy of Management Journal, 56(6), 1754-1774.",
    url: "https://doi.org/10.5465/amj.2009.0823",
    finding: "Introduces climate for inclusion, in which group status is unrelated to access to resources. In inclusive climates, gender diversity was associated with lower conflict.",
    note: "Studied gender diversity only.",
  }),
  research("raji-2020", {
    kind: "study", year: 2020, cite: "Raji et al. (2020)",
    ref: "Raji, I. D., Smart, A., White, R. N., Mitchell, M., Gebru, T., Hutchinson, B., Smith-Loud, J., Theron, D., & Barnes, P. (2020). Closing the AI accountability gap: Defining an end-to-end framework for internal algorithmic auditing. Proceedings of the 2020 Conference on Fairness, Accountability, and Transparency (FAT* '20). Association for Computing Machinery.",
    url: "https://doi.org/10.1145/3351095.3372873",
    finding: "Proposes an internal audit that runs through the whole development cycle, with each stage producing documents that together form the audit report.",
    note: "A proposed framework, not an evaluation of one.",
  }),
  research("obermeyer-2019", {
    kind: "study", year: 2019, cite: "Obermeyer et al. (2019)",
    ref: "Obermeyer, Z., Powers, B., Vogeli, C., & Mullainathan, S. (2019). Dissecting racial bias in an algorithm used to manage the health of populations. Science, 366(6464), 447-453.",
    url: "https://doi.org/10.1126/science.aax2342",
    finding: "A widely used health algorithm predicted cost instead of illness, so at the same risk score Black patients were considerably sicker than White patients. Correcting it would raise the share of Black patients flagged for extra help from 17.7 to 46.5 percent.",
    note: "A health care algorithm. The lesson about checking outcomes by group carries over. The numbers do not.",
  }),
];

/* ------------------------------------------------------------------ */
/* AI READINESS SCANNER: the fifteen practices and what each rests on.  */
/* `book` points at Appendix A items and the book's own tools.          */
/* `research` points at RESEARCH, with the exact section in `at`.       */
/* The questions were written for the tool. They are not quoted from    */
/* the book. Each one is traced here to what it was built from.         */
/* ------------------------------------------------------------------ */

const r = (id, at = null) => ({ id, at });

export const SCANNER_SET = [
  { category: "Governance and Decision-Making", items: [
    { q: "Who is involved in decisions about which AI tools to deploy?", book: { items: [5, 11], tool: "governance-committee" }, research: [r("nist-ai-rmf", "GOVERN 2.1")] },
    { q: "Are there employees from diverse backgrounds, functions, and levels on any AI governance committee?", book: { items: [5], tool: "governance-committee" }, research: [r("nist-ai-rmf", "GOVERN 3.1")] },
    { q: "How are frontline workers informed or consulted about AI deployments that affect their roles?", book: { items: [3, 25] }, research: [r("nist-ai-rmf", "MAP 5.2"), r("eu-ai-act", "Article 26(7)")] },
  ]},
  { category: "Bias and Equity Monitoring", items: [
    { q: "Do you test AI systems for differential outcomes across demographic groups before deployment?", book: { items: [35], tool: "equity-audit" }, research: [r("uniform-guidelines", "§ 1607.4(D)"), r("nyc-ll144"), r("nist-ai-rmf", "MEASURE 2.11"), r("obermeyer-2019")] },
    { q: "Who is responsible for monitoring AI outputs for equity issues after launch?", book: { items: [35, 40], tool: "equity-gap-monitor" }, research: [r("nist-ai-rmf", "MANAGE 4.1 and GOVERN 2.1")] },
    { q: "Have you documented which employee populations are most affected by each AI system?", book: { items: [31], tool: "equity-audit" }, research: [r("nist-ai-rmf", "MAP 5.1"), r("raji-2020")] },
  ]},
  { category: "Psychological Safety and Voice", items: [
    { q: "Can employees raise concerns about AI tools without fear of retaliation?", book: { items: [50, 52], tool: "voice-channels" }, research: [r("edmondson-1999"), r("detert-burris-2007")] },
    { q: "Have any AI concerns been raised and addressed in the past 12 months?", book: { items: [29, 51] }, research: [r("morrison-milliken-2000"), r("detert-burris-2007")] },
    { q: "Is there a formal channel to report problematic AI behavior?", book: { items: [42], tool: "voice-channels" }, research: [r("nist-ai-rmf", "MEASURE 3.3")] },
  ]},
  { category: "Sensemaking and Transparency", items: [
    { q: "Can employees understand why an AI system made a specific decision about them?", book: { tool: "equity-audit" }, research: [r("eu-ai-act", "Article 86"), r("nist-ai-rmf", "MEASURE 2.9")] },
    { q: "Are AI recommendations explained in plain language to affected employees?", book: {}, research: [r("nist-xai", "the meaningful principle"), r("eu-ai-act", "Article 86")] },
    { q: "Do managers know how to interpret and override AI recommendations?", book: { items: [23, 52], tool: "override-cover" }, research: [r("eu-ai-act", "Article 14(4)"), r("parasuraman-manzey-2010"), r("nist-ai-rmf", "MAP 3.5")] },
  ]},
  { category: "Accountability and Audit", items: [
    { q: "Is there a complete audit trail of AI-assisted hiring, promotion, or performance decisions?", book: { items: [37] }, research: [r("eeoc-records"), r("eu-ai-act", "Articles 12 and 26(6)"), r("raji-2020")] },
    { q: "Has any AI vendor provided independent bias testing documentation?", book: { script: "varies-by-group" }, research: [r("nyc-ll144"), r("nist-ai-rmf", "GOVERN 6.1")] },
    { q: "Who is legally accountable if an AI system produces discriminatory outcomes?", book: { items: [40], case: "mobley-workday" }, research: [r("mobley-order"), r("uniform-guidelines", "§ 1607.4(A)")] },
  ]},
];

/* ------------------------------------------------------------------ */
/* 360 FEEDBACK: where the twenty behaviors come from.                  */
/* Keys match the tool: iac, ps, ecf, psy, five behaviors each, in      */
/* order. `items` are the Appendix A items a behavior restates for one  */
/* leader. Appendix A describes the organization and the team, so the   */
/* 360 wording is an adaptation and is no more validated than the       */
/* instrument it draws on.                                              */
/* ------------------------------------------------------------------ */

export const F360_BASIS = {
  iac: {
    research: [r("shore-2011")], evidence: ["inclusive-leadership"],
    items: [
      { items: [1] },
      { items: [], research: [r("heifetz-1994")] },
      { items: [3] },
      { items: [5], research: [r("nist-ai-rmf", "GOVERN 3.1")] },
      { items: [7, 9] },
    ],
  },
  ps: {
    research: [r("maitlis-2005")], evidence: ["dissent"],
    items: [
      { items: [19] },
      { items: [20] },
      { items: [21] },
      { items: [22] },
      { items: [23], research: [r("parasuraman-manzey-2010")] },
    ],
  },
  ecf: {
    research: [r("nishii-2013")], evidence: ["structures"],
    items: [
      { items: [31] },
      { items: [32] },
      { items: [33] },
      { items: [34] },
      { items: [35], research: [r("obermeyer-2019")] },
    ],
  },
  psy: {
    research: [r("edmondson-1999")], evidence: ["psych-safety"],
    items: [
      { items: [46] },
      { items: [44] },
      { items: [], research: [r("nembhard-edmondson-2006"), r("detert-burris-2007")] },
      { items: [43] },
      { items: [50] },
    ],
  },
};

export const BASIS_NOTE =
  "Research listed here supports a practice or a behavior. It does not test AILT. AILT's own constructs have not yet been independently measured.";

export const HONESTY_LINES = [
  { text: "The five organizations in Chapter 6 are illustrative composites, not real companies. Their outcomes are described, not measured.", ...book(6) },
  { text: "Case studies cannot establish that AILT principles caused the outcomes.", ...book(6) },
  { text: "None of the cited studies was designed to test AILT. They converge on the relationships it predicts.", ...book(1) },
  { text: "The assessment instrument is proposed and has not yet been validated.", ...book("A") },
];

/* ------------------------------------------------------------------ */
/* AILT IN PRACTICE. Applied work. Not in the book.                    */
/* Taken from the AILT in Practice workbook. Never cite chapters. */
/* ------------------------------------------------------------------ */

export const PRACTICE = {
  label: "AILT in Practice",
  sourceType: "applied",
  notice: "New applied work that extends the book into daily practice. It is not drawn from the book text.",
  source: "AILT in Practice workbook",
  steps: [
    { id: "see", n: 1, name: "See it", who: "Anyone", constructs: ["SAFETY"], sourceType: "applied", what: "Anyone catches the problem where it happens: the hazard, the incomplete handoff, the unclear instruction, or the tool output that does not match local conditions.", breaks: "A cost for noticing. If raising a problem has ever cost the person who saw it, the noticing still happens. It just stays silent." },
    { id: "own", n: 2, name: "Own it", who: "The person who saw it", constructs: ["IAC"], sourceType: "applied", what: "The person who saw it makes the situation safe or workable now.", breaks: null },
    { id: "solve", n: 3, name: "Solve it", who: "The same person, with help at hand", constructs: ["IAC"], sourceType: "applied", what: "The instance in front of them gets fixed.", breaks: null },
    { id: "share", n: 4, name: "Share it", who: "The person who fixed it", constructs: ["PS"], sourceType: "applied", what: "Log three facts so other teams can learn: what I found, what I did, and what I think caused it. The entry names conditions and causes. It never names a person.", breaks: "Names. An entry that names a person is read as blame, and blame closes the channel." },
  ],
  loop: "When the same entry keeps coming back, the pattern loop starts: Ask, Propose, Pilot, Announce, Confirm. The field authors the fix. Authority resources it, announces it, and credits the authors.",
};

/* ------------------------------------------------------------------ */
/* SITE LANGUAGE. On the site today, not in the book.                  */
/* ------------------------------------------------------------------ */

export const SITE_TERMS = [
  { term: "stop-rule", sourceType: "site", bookEquivalent: "Monitoring triggers written down before launch, and authority to pause or modify a deployment (Chapters 4 and 7)." },
  { term: "two readings", sourceType: "site", bookEquivalent: "Participatory Sensemaking: compare the team's own assessment with the algorithm's (Chapter 4)." },
  { term: "witness", sourceType: "site", bookEquivalent: "Record who is in the room when the signal is discussed and what change follows (Chapter 7)." },
];

/* ------------------------------------------------------------------ */
/* MATCHING                                                            */
/* ------------------------------------------------------------------ */

const STOP = new Set("a an and are as at be but by for from has have i in is it its of on or our that the their them they this to was we were will with you your".split(" "));

export function tokenize(text) {
  return (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w));
}

function countPhrase(norm, phrase) {
  const esc = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = norm.match(new RegExp(`(^|[^a-z0-9])${esc}(?=$|[^a-z0-9])`, "g"));
  return m ? m.length : 0;
}

/** Word-boundary weighted match. "manage" never matches "age". */
export function matchCases(text, limit = 2, threshold = 3) {
  const norm = ` ${(text || "").toLowerCase().replace(/\s+/g, " ")} `;
  const scored = CASES.map((c) => {
    let score = 0;
    const hits = [];
    for (const [k, w] of Object.entries(c.kw)) {
      const n = countPhrase(norm, k);
      if (n) {
        score += w * Math.min(n, 2);
        hits.push(k);
      }
    }
    return { case: c, score, hits };
  })
    .filter((s) => s.score >= threshold)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit);
}

const CONSTRUCT_KW = {
  SAFETY: { afraid: 3, fear: 3, scared: 3, retaliation: 4, retaliate: 4, punished: 3, punish: 3, silence: 3, silent: 3, quiet: 2, "speak up": 4, "speaking up": 4, trust: 2, voice: 2, blame: 3, blamed: 3, "written up": 3, "nobody says": 3, "psychological safety": 4, safety: 3, safe: 2 },
  ECF: { layoff: 4, layoffs: 4, cut: 2, cuts: 2, eliminated: 3, eliminating: 3, burden: 3, unfair: 3, equity: 3, gap: 2, gaps: 2, disproportionate: 4, disproportionately: 4, access: 2, pay: 2, cost: 2, automation: 2, restructuring: 2, equitable: 3, fair: 2, fairness: 2, disabled: 2, parents: 2, caregivers: 2, forced: 2, mandate: 2 },
  PS: { interpret: 3, "black box": 4, explain: 2, unclear: 3, ambiguous: 3, confusing: 3, score: 2, ranking: 2, recommendation: 2, data: 1, objective: 3, "the numbers": 3, disagree: 2, "nobody knows": 3, handoff: 3, "next shift": 3, "other shift": 3, sensemaking: 4, "nobody tells": 3 },
  IAC: { deploy: 2, deploying: 2, rollout: 2, design: 2, governance: 3, committee: 2, decision: 1, stakeholders: 3, "not consulted": 4, "left out": 4, "no input": 4, "top-down": 3, vendor: 2, frontline: 2, "decided without": 4, inclusion: 2, inclusive: 2, perspectives: 2 },
};

/** Lead construct from the text. Returns null when the signal is too weak. */
export function leadConstruct(text, fallback = null, threshold = 2) {
  const norm = ` ${(text || "").toLowerCase().replace(/\s+/g, " ")} `;
  let best = null;
  let bestScore = 0;
  for (const [key, kws] of Object.entries(CONSTRUCT_KW)) {
    let s = 0;
    for (const [k, w] of Object.entries(kws)) s += w * Math.min(countPhrase(norm, k), 2);
    if (s > bestScore) {
      best = key;
      bestScore = s;
    }
  }
  if (bestScore < threshold) return fallback;
  return best;
}

/** Asked when neither a case nor a construct can be matched. */
export const FOLLOW_UPS = [
  { id: "affected", ask: "Who is most affected by this, and are they part of deciding it?", maps: "IAC" },
  { id: "reading", ask: "Is there a score, a report, or an official story that people are not allowed to question?", maps: "PS" },
  { id: "cost", ask: "Who carries the cost if this goes ahead as planned?", maps: "ECF" },
  { id: "voice", ask: "What happened to the last person who raised a problem about it?", maps: "SAFETY" },
];

/** Deterministic rotation so repeat use does not return the same text. */
export function pick(list, n, seed = 0) {
  if (!list.length) return [];
  const start = Math.abs(seed) % list.length;
  const out = [];
  for (let i = 0; i < Math.min(n, list.length); i++) out.push(list[(start + i) % list.length]);
  return out;
}

export function cite(entry) {
  if (!entry) return "";
  if (entry.sourceType === "applied") return "AILT in Practice";
  if (entry.sourceType === "site") return "Site";
  if (entry.sourceType === "research") return entry.ref || entry.cite || "";
  const ch = CHAPTERS.find((c) => c.n === entry.chapter);
  if (!ch) return "";
  return typeof ch.n === "number" ? `Chapter ${ch.n}, ${ch.title}` : ch.title;
}
