// Run: node scripts/check-db.mjs
import { readFileSync } from "node:fs";
import * as db from "../src/data/ailt-db.js";

const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); };

const chapterIds = new Set(db.CHAPTERS.map((c) => c.n));
const constructIds = new Set(Object.keys(db.CONSTRUCTS));
const toolIds = new Set(db.TOOLS.map((t) => t.id));
const scriptIds = new Set(db.SCRIPTS.map((s) => s.id));

function checkSource(e, where) {
  ok(["book", "applied", "site", "research"].includes(e.sourceType), `${where}: bad sourceType`);
  if (e.sourceType === "book") ok(chapterIds.has(e.chapter), `${where}: unknown chapter ${e.chapter}`);
  if (e.sourceType !== "book") ok(e.chapter === undefined, `${where}: non-book entry cites a chapter`);
  for (const a of e.also || []) ok(chapterIds.has(a), `${where}: unknown also-chapter ${a}`);
}
const checkConstructs = (list, where) => (list || []).forEach((c) => ok(constructIds.has(c), `${where}: unknown construct ${c}`));

Object.values(db.CONSTRUCTS).forEach((c) => checkSource(c, `construct ${c.id}`));
db.PREDICTIONS.forEach((p) => { checkSource(p, `prediction ${p.n}`); checkConstructs(p.constructs, `prediction ${p.n}`); });
db.CASES.forEach((c) => {
  checkSource(c, `case ${c.id}`);
  checkConstructs([c.lead, ...c.constructs], `case ${c.id}`);
  ok(typeof c.composite === "boolean", `case ${c.id}: composite flag missing`);
  ok(Object.keys(c.kw).length >= 5, `case ${c.id}: too few keywords`);
});
db.TOOLS.forEach((t) => { checkSource(t, `tool ${t.id}`); checkConstructs(t.constructs, `tool ${t.id}`); });
for (const [k, list] of Object.entries(db.MOVES)) {
  ok(constructIds.has(k), `moves: unknown construct ${k}`);
  ok(list.length >= 12, `moves ${k}: fewer than 12`);
  list.forEach((m, i) => {
    checkSource(m, `move ${k}[${i}]`);
    if (m.tool) ok(toolIds.has(m.tool), `move ${k}[${i}]: unknown tool ${m.tool}`);
    if (m.script) ok(scriptIds.has(m.script), `move ${k}[${i}]: unknown script ${m.script}`);
  });
}
db.SCRIPTS.forEach((s) => { checkSource(s, `script ${s.id}`); checkConstructs(s.constructs, `script ${s.id}`); });
db.DIAGNOSTICS.forEach((d) => { checkSource(d, `diagnostic ch${d.chapter}`); ok(d.questions.length === 3, `diagnostic ch${d.chapter}: needs 3 questions`); });
db.SECTORS.forEach((s) => checkSource(s, `sector ${s.id}`));
db.EVIDENCE.forEach((e) => checkSource(e, `evidence ${e.id}`));
ok(db.PRACTICE.steps.length === 4 && db.PRACTICE.steps.every((s) => s.what && !s.needsAuthor), "practice: steps not filled");
db.PRACTICE.steps.forEach((s) => { ok(s.sourceType === "applied", `practice ${s.id}: must be applied`); ok(s.chapter === undefined, `practice ${s.id}: must not cite a chapter`); });

// Research layer: every entry complete, every practice and behavior traced
const researchIds = new Set(db.RESEARCH.map((x) => x.id));
ok(researchIds.size === db.RESEARCH.length, "research: duplicate id");
db.RESEARCH.forEach((x) => {
  checkSource(x, `research ${x.id}`);
  ok(x.sourceType === "research", `research ${x.id}: must be research`);
  ok(["study", "standard", "law", "case"].includes(x.kind), `research ${x.id}: bad kind`);
  ok(x.cite && x.ref && x.finding && x.note && Number.isInteger(x.year), `research ${x.id}: cite, ref, finding, note, and year are required`);
  ok(x.ref.includes(String(x.year)), `research ${x.id}: year missing from reference`);
  ok(x.url === undefined || /^https:\/\/\S+$/.test(x.url), `research ${x.id}: bad url`);
  ok(!/\b(proves?|validates?|confirms?)\b[^.]*\bAILT\b/i.test(`${x.finding} ${x.note}`), `research ${x.id}: worded as a test of AILT`);
});
const checkRefs = (list, where) => (list || []).forEach((x) => ok(researchIds.has(x.id), `${where}: unknown research ${x.id}`));
const itemNs = new Set(db.INSTRUMENT.items.map((x) => x.n));
const caseIds = new Set(db.CASES.map((c) => c.id));
const usedResearch = new Set();
ok(db.SCANNER_SET.length === 5 && db.SCANNER_SET.every((c) => c.items.length === 3), "scanner: not five categories of three");
db.SCANNER_SET.forEach((c) => c.items.forEach((it, i) => {
  const where = `scanner ${c.category}[${i}]`;
  ok(it.q && it.q.endsWith("?"), `${where}: question missing`);
  ok(it.research.length >= 1, `${where}: no published source`);
  checkRefs(it.research, where);
  it.research.forEach((x) => usedResearch.add(x.id));
  (it.book.items || []).forEach((n) => ok(itemNs.has(n), `${where}: unknown Appendix A item ${n}`));
  if (it.book.tool) ok(toolIds.has(it.book.tool), `${where}: unknown tool`);
  if (it.book.script) ok(scriptIds.has(it.book.script), `${where}: unknown script`);
  if (it.book.case) ok(caseIds.has(it.book.case), `${where}: unknown case`);
}));
const dimConstruct = { iac: "IAC", ps: "PS", ecf: "ECF", psy: "SAFETY" };
const evidenceIds = new Set(db.EVIDENCE.map((x) => x.id));
ok(Object.keys(db.F360_BASIS).join() === "iac,ps,ecf,psy", "360 basis: wrong dimensions");
for (const [k, d] of Object.entries(db.F360_BASIS)) {
  ok(d.items.length === 5, `360 basis ${k}: not five behaviors`);
  checkRefs(d.research, `360 basis ${k}`);
  d.research.forEach((x) => usedResearch.add(x.id));
  d.evidence.forEach((id) => ok(evidenceIds.has(id), `360 basis ${k}: unknown evidence ${id}`));
  d.items.forEach((it, i) => {
    const where = `360 basis ${k}[${i}]`;
    ok(it.items.length >= 1 || (it.research || []).length >= 1, `${where}: no source`);
    checkRefs(it.research, where);
    (it.research || []).forEach((x) => usedResearch.add(x.id));
    it.items.forEach((n) => ok(db.INSTRUMENT.items.find((x) => x.n === n)?.construct === dimConstruct[k], `${where}: Appendix A item ${n} is not a ${dimConstruct[k]} item`));
  });
}
ok(Object.values(db.F360_BASIS).flatMap((d) => d.items).filter((it) => it.items.length).length === 18, "360 basis: the site says eighteen behaviors restate Appendix A");
db.RESEARCH.forEach((x) => ok(usedResearch.has(x.id), `research ${x.id}: listed but not used`));

// Instrument
const I = db.INSTRUMENT;
ok(I.items.length === 52, "instrument: not 52 items");
ok(I.items.every((x, i) => x.n === i + 1), "instrument: numbering");
for (const [k, n] of Object.entries({ IAC: 18, PS: 12, ECF: 12, SAFETY: 10 })) ok(I.items.filter((x) => x.construct === k).length === n, `instrument: ${k} count`);
ok(I.items.filter((x) => x.reverse).map((x) => x.n).join() === "43,45,47", "instrument: reverse items");
ok(I.maxScore === I.items.length * I.scale.max, "instrument: max score");
const allSeven = Object.fromEntries(I.items.map((x) => [x.n, 7]));
ok(db.scoreInstrument(allSeven).SAFETY.pct === 70, "instrument: reverse scoring not applied");
const best = Object.fromEntries(I.items.map((x) => [x.n, x.reverse ? 1 : 7]));
ok(Object.values(db.scoreInstrument(best)).every((s) => s.pct === 100), "instrument: best case is not 100");

// Matching fixtures
const top = (t) => db.matchCases(t)[0]?.case.id || null;
ok(top("I manage a warehouse team and we need better engagement on the night shift. Messages are not getting passed.") !== "eeoc-age", "match: 'manage' hit the age case");
ok(top("Our process is transparent and the apparent issue is management.") === null, "match: substring false positive");
ok(top("Software rejected applicants over 55 because of age.") === "eeoc-age", "match: age case missed");
ok(top("We are merging with a competitor and the consolidation is hitting their staff.") === "synergistic", "match: merger missed");
ok(top("The bank's loan model has higher denials in one zip code.") === "horizon-financial", "match: bank missed");
ok(top("Supervisors fix problems on their own shift and nothing is written down for the handoff.") === "innovatetech", "match: handoff missed");
ok(top("The scheduling tool treats call-outs as unreliable.") === "retail-scheduling", "match: scheduling missed");
ok(top("asdf asdf asdf") === null, "match: gibberish matched");
ok(db.leadConstruct("asdf asdf asdf") === null, "lead: gibberish got a construct");
ok(db.leadConstruct("People are afraid of retaliation if they speak up.") === "SAFETY", "lead: safety missed");
ok(db.leadConstruct("Layoffs are landing disproportionately on one group.") === "ECF", "lead: ecf missed");
ok(db.CHAPTERS.find((x) => x.n === 7).page === 81 && db.CHAPTERS.find((x) => x.n === "A").page === 254, "pages: not the v5 page numbers");
ok(db.TOOLS.find((t) => t.id === "equity-audit").steps.length === 5 && !db.TOOLS.find((t) => t.id === "equity-audit").steps.some((x) => x.needsAuthor), "equity audit: step 3 not restored");

// No em dashes, no model calls
const src = readFileSync(new URL("../src/data/ailt-db.js", import.meta.url), "utf8");
ok(!src.includes(String.fromCharCode(8212)), "em dash found in database");
ok(!/fetch\(/.test(src), "fetch call found in database");

// Engine
const eng = await import("../src/engine.js");
const vals = [1,2,3,4,5,5,4,3,2,1,1,1,5,5,3,3,2,4,4,5];
const code = eng.encodeRatings(vals);
ok(/^AILT-[0-9A-Z]{10}$/.test(code) && eng.decodeRatings(code).join() === vals.join(), "360: code does not round trip");
ok(eng.decodeRatings(code.slice(0, -1) + (code.endsWith("0") ? "1" : "0")) === null, "360: bad checksum accepted");
ok(eng.needsFollowUp("zxcv qwer asdf zxcv qwer asdf") === true, "advisor: gibberish did not ask a follow-up");
const reading = eng.advise("AI performance system flagged non-native English speakers as underperforming. Team is afraid to speak up.");
ok(reading.includes("## Sources") && reading.includes("Psychological safety check") && reading.includes("Who carries the cost"), "advisor: required sections missing");
db.SCANNER_SET.forEach((c) => c.items.forEach((_, i) => ok(eng.scannerBasis(c.category, i).includes("Published support:"), `scanner basis line missing for ${c.category}[${i}]`)));
for (const k of Object.keys(db.F360_BASIS)) for (let i = 0; i < 5; i += 1) ok(eng.f360Basis(k, i).length > 0, `360 basis line missing for ${k}[${i}]`);
const scan0 = eng.scanReport({ levels: {}, notes: {}, questions: db.SCANNER_SET.map((c) => ({ category: c.category, questions: c.items.map((x) => x.q) })) });
ok(scan0.text.includes("Published research and standards") && scan0.text.includes(db.BASIS_NOTE), "scanner report: research section or its limit missing");
ok(eng.basisPage("scanner").includes(db.BASIS_NOTE) && eng.basisPage("360").includes(db.BASIS_NOTE), "basis page: limit statement missing");
const appSrc = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");
ok(!/questions: \[\s*"/.test(appSrc), "App.jsx holds a question list outside the database");
for (const f of ["../src/engine.js", "../src/App.jsx", "../src/store.js", "../index.html"]) {
  const t = readFileSync(new URL(f, import.meta.url), "utf8");
  ok(!t.includes(String.fromCharCode(8212)), `em dash in ${f}`);
  ok(!/stop-rule|two readings/i.test(t), `site-only term presented in ${f}`);
}
const engSrc = readFileSync(new URL("../src/engine.js", import.meta.url), "utf8");
ok(!/fetch\(/.test(engSrc), "fetch call in engine");

const needs = [];
JSON.stringify(db, (k, v) => { if (k === "needsAuthor") needs.push(v); return v; });

if (fails.length) { console.error("FAIL\n- " + fails.join("\n- ")); process.exit(1); }
console.log(`Research: ${db.RESEARCH.length} published sources, 15 Scanner practices and 20 behaviors traced.`);
console.log(`OK. ${db.CASES.length} cases, ${Object.values(db.MOVES).flat().length} moves, ${db.SCRIPTS.length} scripts, ${db.TOOLS.length} tools, ${db.DIAGNOSTICS.length} diagnostics, ${I.items.length} instrument items, ${db.EVIDENCE.length} evidence entries.`);
console.log(`needsAuthor: ${needs.length}`);
needs.forEach((n) => console.log("  - " + n));
