/**
 * Book-grounded tools. No model. Every line comes from src/data/ailt-db.js,
 * which is built from Adaptive Inclusive Leadership Theory and carries a source
 * for each entry. AILT in Practice content is labeled as applied work.
 */
import {
  CONSTRUCTS, PREDICTIONS, ADAPTIVE_INEQUITY, CASES, PATTERNS, TOOLS, MOVES, SCRIPTS,
  DIAGNOSTICS, SECTORS, INSTRUMENT, HONESTY_LINES, PRACTICE, FOLLOW_UPS,
  RESEARCH, SCANNER_SET, F360_BASIS, BASIS_NOTE, EVIDENCE,
  matchCases, leadConstruct, pick, cite, scoreInstrument,
} from "./data/ailt-db.js";

export { FOLLOW_UPS, INSTRUMENT, scoreInstrument, CONSTRUCTS, SCANNER_SET, BASIS_NOTE };

const ORDER = ["IAC", "PS", "ECF", "SAFETY"];
const tool = (id) => TOOLS.find((t) => t.id === id);
const short = (e) => {
  const c = cite(e);
  return c ? c.replace(/^(Chapter \d+), .*/, "$1").replace(/^Appendix ([A-C]):.*/, "Appendix $1") : "";
};

function clip(text, n) {
  const t = (text || "").replace(/\s+/g, " ").trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
}

function steps(t) {
  return t.steps.map((s) => `${s.n}. ${s.title ? `${s.title}. ` : ""}${s.text}`).join("\n");
}

function sources(list) {
  const seen = new Set();
  const out = [];
  for (const e of list) {
    if (!e) continue;
    const c = cite(e);
    if (c && !seen.has(c)) { seen.add(c); out.push(`- ${c}`); }
  }
  return out.join("\n");
}

const COMPOSITE = HONESTY_LINES[0].text;
const ILLUSTRATION = "This case is an illustration from the book, not a report on a real organization. Its outcomes are described, not measured.";
const honesty = (k) => (k.chapter === 6 ? COMPOSITE : ILLUSTRATION);

/** True when the text gives no case and no construct to start from. */
export function needsFollowUp(raw) {
  const text = (raw || "").trim();
  if (text.length < 20) return false;
  return matchCases(text).length === 0 && leadConstruct(text) === null;
}

const PREDICTION_FOR = { IAC: [4, 3], PS: [2, 3], ECF: [4, 5], SAFETY: [1, 5] };

export function advise(raw, opts = {}) {
  const text = (raw || "").trim();
  const seed = opts.seed || 0;
  if (text.length < 20) {
    return "Describe the situation in a few sentences: what the system or the change is doing, who wants speed, and who is affected. The reading is only as specific as that.";
  }
  const hits = matchCases(text, 2);
  const found = hits.filter((h, i) => i === 0 || (h.score >= 4 && h.score >= hits[0].score * 0.6));
  const lead = opts.lead || leadConstruct(text, found[0]?.case.lead || null) || "IAC";
  const c = CONSTRUCTS[lead];
  const used = [c];

  const out = [`## What you described`, clip(text, 320)];

  out.push(`## The page this resembles`);
  if (found.length) {
    found.forEach(({ case: k }) => {
      used.push(k);
      out.push(`**${k.title}.** ${cite(k)}.`);
      out.push(k.summary);
      if (k === found[0].case && k.detail) k.detail.slice(0, 3).forEach((d) => out.push(`- ${d}`));
      out.push(k.lesson);
    });
    const comp = found.find((f) => f.case.composite);
    if (comp) out.push(`> ${honesty(comp.case)}`);
  } else {
    out.push(`No case in the book is a close match, so this reading starts from the capacity itself.`);
  }

  out.push(`## Where the book would start`);
  out.push(`**${c.name}.** ${c.definition}`);
  out.push(`It is not this: ${pick(c.isNot, 1, seed)[0]}`);

  out.push(`## Ask these first`);
  pick(c.leaderQuestions, 2, seed).forEach((q, i) => out.push(`${i + 1}. ${q}`));

  const S = CONSTRUCTS.SAFETY;
  out.push(`## Psychological safety check`);
  out.push(lead === "SAFETY" ? `A failure sign from the book: ${pick(S.failureSigns, 1, seed)[0]}` : pick(S.leaderQuestions, 1, seed)[0]);
  used.push(S);

  const E = CONSTRUCTS.ECF;
  out.push(`## Who carries the cost`);
  out.push(lead === "ECF" ? `${ADAPTIVE_INEQUITY.claim}` : `${pick(E.leaderQuestions, 1, seed)[0]} Name the group before the plan is locked.`);
  used.push(lead === "ECF" ? ADAPTIVE_INEQUITY : E);

  const pn = PREDICTION_FOR[lead][seed % 2];
  const p = PREDICTIONS.find((x) => x.n === pn);
  used.push(p);
  out.push(`## Prediction ${p.n}, applied`);
  out.push(`**${p.name}.** ${p.claim}`);
  out.push(p.apply);

  out.push(`## Do this before the next meeting`);
  const moves = pick(MOVES[lead], 3, seed);
  moves.forEach((m, i) => { used.push(m); out.push(`${i + 1}. ${m.text} (${short(m)})`); });
  if (lead !== "IAC") {
    const inside = pick(MOVES.IAC, 1, seed)[0];
    used.push(inside);
    out.push(`${moves.length + 1}. Put the people who do the work inside the decision: ${inside.text} (${short(inside)})`);
  }
  const withTool = moves.find((m) => m.tool);
  if (withTool) {
    const t = tool(withTool.tool);
    used.push(t);
    out.push(`### ${t.name}`);
    out.push(steps(t));
  }

  const soFar = out.join(" ").toLowerCase();
  const scripts = SCRIPTS.filter((s) => s.constructs.includes(lead) && !soFar.includes(s.quote.toLowerCase().slice(0, 40)));
  if (scripts.length) {
    const s = pick(scripts, 1, seed)[0];
    used.push(s);
    out.push(`## Say it in these words`);
    out.push(`> ${s.quote}`);
    out.push(`When: ${s.use}`);
  }

  out.push(`## ${PRACTICE.label}`);
  out.push(`If this is a problem on your own floor, run the everyday loop: ${PRACTICE.steps.map((x) => x.name).join(", ")}. ${PRACTICE.steps[3].what}`);
  out.push(`This part is applied work from the workbook. It is not from the book text.`);

  out.push(`## Sources`);
  out.push(sources(used));
  return out.join("\n\n");
}

/* ------------------------------------------------------------------ */
/* Meeting Architect                                                   */
/* ------------------------------------------------------------------ */

const MEETING = {
  strategy: { label: "Strategy / Planning", work: "Separate the adaptive part of the strategy from the technical install. A technical problem is solved with existing expertise. An adaptive challenge requires people to learn.", tools: ["pre-mortem"] },
  decision: { label: "Decision-Making", work: "The decision is not made until the people it affects have spoken and something in the proposal can still change.", tools: ["independent-first", "counterfactual", "devils-advocate"] },
  brainstorm: { label: "Brainstorm / Innovation", work: "Collect ideas from the edges first. In the book the most commercially successful ideas came from people at the edge of technical and non-technical roles.", tools: ["devils-advocate"] },
  retro: { label: "Retrospective", work: "Put the numbers by group on the table, not the average. Treat a gap as a signal to interpret together, not a reason to defend the system.", tools: ["equity-gap-monitor", "quarterly-review"] },
  change: { label: "Change Communication", work: "Run it as two-way sensemaking. Say what you know, what you do not yet know, and how you will figure it out together.", tools: ["equity-audit"] },
  crisis: { label: "Crisis Response", work: "Bring together people with different perspectives to make sense of what is happening. Open the channel instead of narrowing it.", tools: ["voice-channels"] },
  calibration: { label: "Calibration / Review", work: "Review one real person the system would rank, flag, or cut. Ask what the score cannot know.", tools: ["independent-first", "talent-review-question"] },
  update: { label: "Status Update", work: "Each update names one concern that has been raised and not yet addressed, and who can act on it.", tools: ["quarterly-review"] },
};

export const MEETING_TYPES = Object.entries(MEETING).map(([v, m]) => ({ v, l: m.label }));

export function designMeeting({ topic, type, duration, participants, context }, opts = {}) {
  const seed = opts.seed || 0;
  const M = MEETING[type] || MEETING.decision;
  const mins = Math.max(20, parseInt(duration, 10) || 60);
  const share = [0.12, 0.2, 0.3, 0.16, 0.12, 0.1];
  const names = ["Open", "Assess before you look", "The work", "Who carries the cost", "Triggers and voice", "Close in writing"];
  const blocks = share.map((s, i) => [names[i], Math.max(i === 2 ? 8 : 3, Math.round(mins * s))]);
  blocks[2][1] += mins - blocks.reduce((n, b) => n + b[1], 0);
  const situation = `${topic || ""}. ${context || ""}`.trim();
  const found = matchCases(situation, 1)[0]?.case || null;
  const lead = leadConstruct(situation, found?.lead || null) || "PS";
  const c = CONSTRUCTS[lead];
  const used = [c, found];
  const open = SCRIPTS.find((s) => s.id === "unsettling");
  const first = tool("independent-first");
  const audit = tool("equity-audit");
  const note = tool("decision-note");
  used.push(open, first, audit, note);

  const out = [
    `## ${topic || "Working session"}`,
    `${M.label}. ${mins} minutes. ${participants || "The people in the room"}. Built from the book, not from a model.`,
    context ? `Context you gave: ${clip(context, 280)}` : `Add context next time if the room has a live conflict. The agenda can only see what you wrote.`,
  ];
  if (found) {
    out.push(`## The case to put on the table`);
    out.push(`**${found.title}.** ${cite(found)}. ${found.summary}`);
    if (found.composite) out.push(`> ${honesty(found)}`);
  }
  out.push(`## 1. Open (${blocks[0][1]} min)`);
  out.push(`Say what is open to challenge today, including the plan and you. The book's line for a hard change:`);
  out.push(`> ${open.quote}`);

  out.push(`## 2. ${first.name} (${blocks[1][1]} min)`);
  out.push(steps(first));

  out.push(`## 3. The work of this meeting (${blocks[2][1]} min)`);
  out.push(M.work);
  out.push(`Given what you wrote, start from **${c.name}.** ${pick(c.leaderQuestions, 1, seed)[0]}`);
  M.tools.filter((id) => id !== "independent-first").slice(0, 2).forEach((id) => {
    const t = tool(id);
    used.push(t);
    out.push(`### ${t.name}`);
    out.push(steps(t));
  });

  out.push(`## 4. Who carries the cost (${blocks[3][1]} min)`);
  pick(CONSTRUCTS.ECF.leaderQuestions, 2, seed).forEach((q) => out.push(`- ${q}`));
  out.push(`- Who is not in this room of ${participants || "these participants"}, and whose work changes most?`);
  used.push(CONSTRUCTS.ECF);

  out.push(`## 5. Triggers and voice (${blocks[4][1]} min)`);
  out.push(`${audit.steps[3].title}. ${audit.steps[3].text}`);
  out.push(`${audit.steps[4].title}. ${audit.steps[4].text}`);

  out.push(`## 6. Close in writing (${blocks[5][1]} min)`);
  out.push(steps(note));
  out.push(`## Sources`);
  out.push(sources(used));
  return out.join("\n\n");
}

/* ------------------------------------------------------------------ */
/* Basis: what a Scanner practice or a 360 behavior was built from      */
/* ------------------------------------------------------------------ */

const paper = (id) => RESEARCH.find((x) => x.id === id);
const list = (a) => (a.length < 2 ? a.join("") : a.length === 2 ? a.join(" and ") : `${a.slice(0, -1).join(", ")}, and ${a[a.length - 1]}`);
const itemsText = (nums) => (nums && nums.length ? `Appendix A ${nums.length > 1 ? "items" : "item"} ${list(nums)}` : "");
const refText = (x) => { const p = paper(x.id); return p ? `${p.cite}${x.at ? `, ${x.at}` : ""}` : ""; };
const refLine = (p) => `- ${p.ref}${p.url ? ` ${p.url}` : ""}`;

function bookParts(b = {}) {
  const out = [];
  if (b.items && b.items.length) out.push(itemsText(b.items));
  if (b.tool) { const t = tool(b.tool); out.push(`${t.name} (${short(t)})`); }
  if (b.script) { const sc = SCRIPTS.find((x) => x.id === b.script); out.push(`the question "${sc.quote}" (${short(sc)})`); }
  if (b.case) { const k = CASES.find((x) => x.id === b.case); out.push(`${k.title} (${short(k)})`); }
  return out;
}

/** One line under a Scanner practice. */
export function scannerBasis(category, i) {
  const it = SCANNER_SET.find((c) => c.category === category)?.items[i];
  if (!it) return "";
  const book = bookParts(it.book);
  const res = it.research.map(refText).filter(Boolean);
  return [book.length ? `From the book: ${book.join("; ")}.` : "", res.length ? `Published support: ${res.join("; ")}.` : ""].filter(Boolean).join(" ");
}

/** One line under a 360 behavior. dim is iac, ps, ecf, or psy. */
export function f360Basis(dim, i) {
  const d = F360_BASIS[dim];
  const it = d?.items[i];
  if (!it) return "";
  const res = (it.research || []).map(refText).filter(Boolean);
  return [it.items.length ? `From the book: ${itemsText(it.items)}.` : "", res.length ? `Published support: ${res.join("; ")}.` : ""].filter(Boolean).join(" ");
}

const uniq = (ids) => [...new Set(ids)].map(paper).filter(Boolean);
const scannerPapers = (keep = () => true) => uniq(SCANNER_SET.flatMap((c) => c.items.flatMap((it, i) => (keep(c.category, i) ? it.research.map((x) => x.id) : []))));
const f360Papers = (dims = Object.keys(F360_BASIS)) => uniq(dims.flatMap((k) => [...F360_BASIS[k].research, ...F360_BASIS[k].items.flatMap((it) => it.research || [])].map((x) => x.id)));
const evidenceLine = (id) => { const ev = EVIDENCE.find((x) => x.id === id); return ev ? `- ${ev.cite}, as reported in the book (${short(ev)}): ${ev.claim} ${ev.stat}.` : ""; };
const withNotes = (papers) => papers.map((p) => `${refLine(p)}\n${p.finding}${p.note ? ` ${p.note}` : ""}`).join("\n\n");

/** The full source page for a tool, shown before the user starts. */
export function basisPage(which, behaviors = null) {
  if (which === "scanner") {
    return [
      "## What the fifteen practices are built on",
      "The questions were written for this tool. They are not quoted from the book. Each one is traced to the book's proposed instrument in Appendix A or to one of the book's tools, and to a published standard, regulation, or study. The line under each question names both.",
      "The report's readings and ninety-day steps come from the book.",
      `**${BASIS_NOTE}**`,
      "## Published research and standards",
      withNotes(scannerPapers()),
    ].join("\n\n");
  }
  return [
    "## Where the twenty behaviors come from",
    "Eighteen of the twenty restate an item from the book's proposed instrument in Appendix A for one leader. Two draw on published research instead. The list below names the source of each one.",
    "Appendix A describes the organization and the team, and it has not yet undergone formal psychometric validation. Rewording its items for one leader is an adaptation, and it is no more validated than the instrument.",
    `**${BASIS_NOTE}**`,
    ...(behaviors ? ["## Each behavior and its source", Object.keys(F360_BASIS).flatMap((k) => (behaviors[k] || []).map((b, i) => `${b} ${f360Basis(k, i)}`)).map((x, i) => `${i + 1}. ${x}`).join("\n")] : []),
    "## Evidence the book reports for each area",
    Object.keys(F360_BASIS).flatMap((k) => F360_BASIS[k].evidence.map(evidenceLine)).filter(Boolean).join("\n"),
    "## Published research",
    withNotes(f360Papers()),
  ].join("\n\n");
}

/* ------------------------------------------------------------------ */
/* AI Readiness Scanner                                                */
/* ------------------------------------------------------------------ */

export const SCAN_LEVELS = [
  { v: 0, label: "Not in place", short: "Not in place" },
  { v: 1, label: "Discussed, nothing written", short: "Discussed" },
  { v: 2, label: "In place for some systems", short: "Partly in place" },
  { v: 3, label: "In place, with a named owner and a review date", short: "In place" },
];

const SCAN_GUIDE = {
  "Governance and Decision-Making": { construct: "IAC", tool: "governance-committee", test: "Governance is missing when the answer is a title, a vendor, or the IT department. The book's governance questions are whose data, whose perspectives, and whose outcomes.", src: { sourceType: "book", chapter: 12 } },
  "Bias and Equity Monitoring": { construct: "ECF", tool: "equity-gap-monitor", test: "A non-discrimination policy does not test a model. Outcomes tracked only in the aggregate hide what is happening to one group.", src: { sourceType: "book", chapter: 3 } },
  "Psychological Safety and Voice": { construct: "SAFETY", tool: "voice-channels", test: "A year with no concerns raised is not proof of health. If voice consistently leads to no action, people stop speaking.", src: { sourceType: "book", chapter: 5 } },
  "Sensemaking and Transparency": { construct: "PS", tool: "independent-first", test: "A ranking is an opinion the room still has to interpret. If no one can explain it or override it, no one is governing it.", src: { sourceType: "book", chapter: 4 } },
  "Accountability and Audit": { construct: "ECF", tool: "equity-audit", test: "The employer owns the sorting. In Mobley v. Workday the screening tools were treated as an agent of the employer.", src: { sourceType: "book", chapter: 1 } },
};

export function scanReport({ orgName, industry, size, context, levels, notes, questions }) {
  const cats = questions.map((cat) => {
    const items = cat.questions.map((q, i) => {
      const key = `${cat.category}-${i}`;
      return { q, v: levels[key] ?? 0, note: (notes?.[key] || "").trim() };
    });
    const avg = items.reduce((n, x) => n + x.v, 0) / items.length;
    const status = avg < 1 ? "Gap" : avg < 2.4 ? "Partial" : "In place";
    return { ...cat, items, avg, status, guide: SCAN_GUIDE[cat.category] };
  });
  const all = cats.flatMap((c) => c.items);
  const low = all.filter((x) => x.v <= 1).length;
  const top = all.filter((x) => x.v === 3).length;
  const score = Math.round((all.reduce((n, x) => n + x.v, 0) / (all.length * 3)) * 100);
  const risk = low >= 8 ? "High" : low >= 4 ? "Serious" : low >= 1 ? "Uneven" : "Watchful";
  const org = orgName || "This organization";
  const used = [];
  const out = [
    `## ${org}: readiness from the book`,
    `${industry || "Sector not named"}. ${size || "Size not named"}. ${context ? clip(context, 220) : "No tools named."}`,
    `**Risk: ${risk}. Readiness ${score} of 100.** ${top} of ${all.length} practices are in place with a named owner and a date. ${low} are not in place or only discussed.`,
    `This reading uses the level you chose for each practice. It cannot see what is actually happening, so score it the way the people affected would.`,
  ];
  cats.forEach((cat) => {
    out.push(`## ${cat.category}: ${cat.status}`);
    out.push(cat.items.map((x, i) => `${i + 1}. ${SCAN_LEVELS[x.v].short}: ${x.q}${x.note ? ` Note: ${clip(x.note, 140)}` : ""}`).join("\n"));
    if (cat.status !== "In place") {
      out.push(`${cat.guide.test} (${short(cat.guide.src)})`);
      used.push(cat.guide.src);
    }
  });
  const weak = cats.filter((c) => c.status !== "In place").sort((a, b) => a.avg - b.avg);
  out.push(`## Ninety days`);
  if (!weak.length) {
    out.push(`Every category is marked in place. The next test is whether someone outside the sponsoring team would mark it the same way. Then put the quarterly review on the calendar.`);
  } else {
    const windows = ["Days 1 to 30", "Days 31 to 60", "Days 61 to 90"];
    weak.slice(0, 3).forEach((cat, i) => {
      const t = tool(cat.guide.tool);
      used.push(t);
      out.push(`### ${windows[i]}: ${cat.category}`);
      out.push(`Use the ${t.name} (${short(t)}).`);
      out.push(steps(t));
    });
  }
  const q = tool("quarterly-review");
  used.push(q);
  out.push(`### Every quarter after that`);
  out.push(steps(q));

  const sector = (industry || "").toLowerCase();
  const sec = SECTORS.find((s) => s.match.some((m) => sector.includes(m)));
  out.push(`## Sector`);
  out.push(sec ? sec.note : `The same theory is not the same practice in a firm, a hospital, a nonprofit, and an agency. Name which room you are in before you copy another sector's fix.`);
  used.push(sec || { sourceType: "book", chapter: 14 });
  out.push(`## Sources`);
  out.push(sources(used));
  const open = scannerPapers((category, i) => (levels[`${category}-${i}`] ?? 0) < 3);
  if (open.length) {
    out.push(`## Published research and standards behind the open practices`);
    out.push(`These support the practices you marked as not fully in place. ${BASIS_NOTE}`);
    out.push(open.map(refLine).join("\n"));
  }
  return { text: out.join("\n\n"), score, risk, cats: cats.map((c) => ({ category: c.category, status: c.status, pct: Math.round((c.avg / 3) * 100), color: c.color })) };
}

/* ------------------------------------------------------------------ */
/* Leadership Coach                                                    */
/* ------------------------------------------------------------------ */

const MODE_LINE = {
  reflect: "Reflect stays with a real moment. Do not generalize yet.",
  challenge: "Challenge is not an insult. It is the distinction the book will not let you blur.",
  plan: "A plan is a move someone else can check, with a name and a date.",
  practice: "Practice is the sentence you will say, not a theory of what you might say.",
  review: "Review counts only what already happened.",
};

const REVIEW = [
  "What did you do since last time that someone else could check, and what did you only intend?",
  "Which score, human or machine, did you accept too quickly?",
  "Where did you see a gap between groups, and who was in the room when it was discussed?",
  "What is the next single move, with a date?",
];

function pool(mode, lead) {
  const c = CONSTRUCTS[lead];
  if (mode === "challenge") {
    return [
      ...c.isNot.map((x, i) => ({ id: `not-${lead}-${i}`, src: c, text: `The book says ${c.name} is not this: “${x}” Where in your week does that describe you?` })),
      ...c.failureSigns.map((x, i) => ({ id: `fail-${lead}-${i}`, src: c, text: `A failure sign from the book: “${x}” When did you last see it, and what did you do?` })),
    ];
  }
  if (mode === "plan") {
    return MOVES[lead].map((m, i) => ({ id: `move-${lead}-${i}`, src: m, text: `A move from ${short(m)}: “${m.text}” Who will do it, by what date, and who can check that it happened?` }));
  }
  if (mode === "practice") {
    return SCRIPTS.filter((s) => s.constructs.includes(lead)).map((s) => ({ id: `script-${s.id}`, src: s, script: s, text: `The situation: ${s.use} Write the sentence you would actually say.` }));
  }
  if (mode === "review") {
    const q = tool("quarterly-review");
    return [
      ...REVIEW.map((t, i) => ({ id: `review-${i}`, src: q, text: t })),
      ...q.steps.map((s) => ({ id: `quarter-${s.n}`, src: q, text: `From the quarterly review: ${s.text}` })),
    ];
  }
  return [
    ...c.leaderQuestions.map((x, i) => ({ id: `lq-${lead}-${i}`, src: c, text: x })),
    ...DIAGNOSTICS.filter((d) => d.constructs.includes(lead)).flatMap((d) => d.questions.map((x, i) => ({ id: `diag-${d.chapter}-${i}`, src: d, text: x }))),
  ];
}

function nextQuestion(mode, lead, used, seed) {
  const order = [lead, ...ORDER.filter((k) => k !== lead)];
  for (const k of order) {
    const open = pool(mode, k).filter((q) => !used.includes(q.id));
    if (open.length) return open[seed % open.length];
  }
  return null;
}

export function coachOpen(mode, goal, opts = {}) {
  const seed = opts.seed || 0;
  const lead = leadConstruct(goal || "", ORDER[seed % 4]);
  const q = nextQuestion(mode, lead, [], seed);
  return {
    id: q.id,
    text: [`Goal on the table: ${goal?.trim() || "become the kind of leader the book describes."}`, MODE_LINE[mode] || MODE_LINE.reflect, q.text, `Source: ${cite(q.src)}.`].join("\n\n"),
  };
}

export function coachReply({ mode, goal, history, used = [], seed = 0 }) {
  const users = (history || []).filter((m) => m.role === "user");
  const last = users[users.length - 1]?.content || "";
  const lead = leadConstruct(`${last} ${goal || ""}`, ORDER[(users.length + seed) % 4]);
  const c = CONSTRUCTS[lead];
  const out = [`You said: “${clip(last, 240)}”`];
  const lastId = used[used.length - 1] || "";
  if (lastId.startsWith("script-")) {
    const s = SCRIPTS.find((x) => `script-${x.id}` === lastId);
    if (s) out.push(`The book's line for that moment: “${s.quote}” (${short(s)}). Keep yours if it is more specific to your room.`);
  } else {
    out.push(`That sits closest to **${c.name}.** ${pick(c.isNot, 1, users.length + seed)[0]}`);
  }
  const q = nextQuestion(mode, lead, used, seed + users.length);
  if (!q) {
    out.push("You have worked through every question in this mode. Switch modes, or take your last answer into this week's journal with a page number.");
    return { id: null, text: out.join("\n\n") };
  }
  out.push(q.text);
  out.push(`Source: ${cite(q.src)}. Answer in the specific, not the slogan.`);
  return { id: q.id, text: out.join("\n\n") };
}

/* ------------------------------------------------------------------ */
/* 360 Feedback                                                        */
/* ------------------------------------------------------------------ */

const DIMS = [
  ["iac", "IAC"], ["ps", "PS"], ["ecf", "ECF"], ["psy", "SAFETY"],
];

/** 20 ratings of 1 to 5 packed into a short code a rater can send back. */
export function encodeRatings(values) {
  if (values.length !== 20 || values.some((v) => !(v >= 1 && v <= 5))) return null;
  let n = 0n;
  for (const v of values) n = n * 5n + BigInt(v - 1);
  const sum = values.reduce((a, v, i) => a + v * (i + 1), 0) % 36;
  return `AILT-${n.toString(36).toUpperCase().padStart(9, "0")}${sum.toString(36).toUpperCase()}`;
}

export function decodeRatings(code) {
  const m = /^AILT-([0-9A-Z]{9})([0-9A-Z])$/.exec((code || "").trim().toUpperCase());
  if (!m) return null;
  let n = 0n;
  for (const ch of m[1]) n = n * 36n + BigInt(parseInt(ch, 36));
  const values = [];
  for (let i = 0; i < 20; i++) { values.unshift(Number(n % 5n) + 1); n /= 5n; }
  if (n !== 0n) return null;
  const sum = values.reduce((a, v, i) => a + v * (i + 1), 0) % 36;
  return sum.toString(36).toUpperCase() === m[2] ? values : null;
}

export const MIN_RATERS = 3;

export function gapReport({ leader, self, team, raters }) {
  const rows = DIMS.map(([id, key]) => {
    const c = CONSTRUCTS[key];
    const s = self[id] || 0;
    const t = team[id] || 0;
    const gap = s - t;
    let note = "Close enough to treat as a shared picture.";
    if (gap >= 15) note = "You rate yourself higher than the team does. That gap is a blind spot until you ask them what they see.";
    else if (gap <= -15) note = "The team rates you higher than you rate yourself. Ask what they are counting, and whether it survives a hard decision.";
    return { id, key, name: c.name, s, t, gap, note };
  });
  const worst = [...rows].sort((a, b) => a.t - b.t)[0];
  const widest = [...rows].sort((a, b) => Math.abs(b.gap) - Math.abs(a.gap))[0];
  const moves = pick(MOVES[worst.key], 3, raters);
  const used = [CONSTRUCTS[worst.key], ...moves, { sourceType: "book", chapter: 12 }];
  return [
    `## ${leader || "Leader"}: self against the team`,
    `${raters} raters. Team numbers are the average across all of them. No single response is shown.`,
    ...rows.map((r) => `### ${r.name}\nSelf ${r.s}%. Team ${r.t}%. Gap ${r.gap > 0 ? "+" : ""}${r.gap}.\n\n${r.note}`),
    `## Where to work`,
    `The lowest team score is **${worst.name}** at ${worst.t}%. ${CONSTRUCTS[worst.key].definition}`,
    `The widest gap is **${widest.name}** (${widest.gap > 0 ? "+" : ""}${widest.gap}). Ask the team what behavior produced their number. Do not explain it away in the same meeting.`,
    `## Thirty days`,
    ...moves.map((m, i) => `${i + 1}. ${m.text} (${short(m)})`),
    `${moves.length + 1}. Name who will check each one, and the date.`,
    `## Sources`,
    sources(used),
    `## Where the behaviors come from`,
    `Eighteen of the twenty behaviors restate an item from the book's proposed instrument in Appendix A for one leader. That instrument has not yet undergone formal psychometric validation. ${BASIS_NOTE}`,
    `Published research behind ${worst.name}:`,
    f360Papers([worst.id]).map(refLine).join("\n"),
  ].join("\n\n");
}

/* ------------------------------------------------------------------ */
/* Self-Assessment reading                                             */
/* ------------------------------------------------------------------ */

export function assessmentReading(answers, opts = {}) {
  const seed = opts.seed || 0;
  const sc = scoreInstrument(answers);
  const known = ORDER.filter((k) => sc[k].answered > 0);
  if (!known.length) return "Mark the items before you read a pattern.";
  const low = [...known].sort((a, b) => sc[a].pct - sc[b].pct)[0];
  const high = [...known].sort((a, b) => sc[b].pct - sc[a].pct)[0];
  const c = CONSTRUCTS[low];
  const lowest = INSTRUMENT.items
    .filter((i) => answers[i.n])
    .map((i) => ({ ...i, eff: i.reverse ? 8 - answers[i.n] : answers[i.n] }))
    .sort((a, b) => a.eff - b.eff)
    .slice(0, 3);
  const moves = pick(MOVES[low], 3, seed);
  const d = DIAGNOSTICS.find((x) => x.constructs[0] === low) || DIAGNOSTICS[0];
  const out = [
    `## Where to start`,
    `The lowest capacity is **${c.name}** at ${sc[low].pct}%. Take that one into the course, not all four at once.`,
    c.definition,
    `The strongest is ${CONSTRUCTS[high].name} at ${sc[high].pct}%. A high score that has never been tested against a hard decision is still unfinished.`,
    `## The three items you rated lowest`,
    ...lowest.map((i, n) => `${n + 1}. Item ${i.n}: ${i.text}${i.reverse ? " (You agreed. On this item, agreement is the low score.)" : ""}`),
    `## What to do about it`,
    ...moves.map((m, n) => `${n + 1}. ${m.text} (${short(m)})`),
    `## Three questions for your team`,
    ...d.questions.map((q) => `- ${q}`),
    `## Read this before you share the numbers`,
    `${INSTRUMENT.status} ${INSTRUMENT.referent}`,
    `## Sources`,
    sources([INSTRUMENT, c, ...moves, d]),
  ];
  return out.join("\n\n");
}

export const PATTERN_COUNT = PATTERNS.length;
export const CASE_COUNT = CASES.length;
