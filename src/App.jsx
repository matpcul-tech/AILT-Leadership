import { useState, useEffect, useRef, useCallback } from "react";
import { advise, needsFollowUp, designMeeting, MEETING_TYPES, scanReport, SCAN_LEVELS, coachOpen, coachReply, gapReport, encodeRatings, decodeRatings, MIN_RATERS, assessmentReading, FOLLOW_UPS, INSTRUMENT, scoreInstrument, SCANNER_SET, scannerBasis, basisPage } from "./engine.js";
import { useSaved, nextSeed, copyText, download, printText, clearTools, exportEverything, hasSavedData } from "./store.js";
import { Program } from "./program.jsx";
import { MODULES } from "./curriculum.js";
import { ToolArt, Glyph, Dot } from "./icons.jsx";

const G = "#c8a434", D = "#07090d", D2 = "#0c1018", D3 = "#151b26", T = "#9ca3b4", L = "#e4ddd0";
const LINKEDIN = "https://www.linkedin.com/in/matthew-culwell-784240282";

function useInView(th = 0.15) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } }, { threshold: th });
    o.observe(el); return () => o.disconnect();
  }, [th]);
  return [ref, v];
}

function FI({ children, delay = 0, style = {} }) {
  const [ref, v] = useInView(0.1);
  return <div ref={ref} style={{ ...style, opacity: v ? 1 : 0, transform: v ? "none" : "translateY(40px)", transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s` }}>{children}</div>;
}

function AnimNum({ value, suffix = "" }) {
  const n = parseInt(value.toString().replace(/\D/g, ""));
  return <span>{isNaN(n) ? value : n.toLocaleString()}{suffix}</span>;
}

function Card({ children, style: s = {} }) {
  return <div style={{ background: D2, border: `1px solid ${G}10`, borderRadius: 12, padding: 28, ...s }}>{children}</div>;
}

function SectionTitle({ tag, title, sub }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 60 }}>
      <FI><div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: G, textTransform: "uppercase", marginBottom: 8 }}>{tag}</div></FI>
      <FI delay={0.1}><h2 style={{ fontSize: 32, fontWeight: 700, color: L, fontFamily: "'Cormorant Garamond',serif", marginBottom: 12 }}>{title}</h2></FI>
      {sub && <FI delay={0.2}><p style={{ fontSize: 15, color: T, maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>{sub}</p></FI>}
    </div>
  );
}

function Loading({ text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: 20 }}>
      <div style={{ width: 10, height: 10, borderRadius: "50%", background: G, animation: "ailt-pulse 1.2s ease-in-out infinite" }} />
      <span style={{ color: T, fontSize: 13 }}>{text}</span>
    </div>
  );
}

function ToolHeader({ title, subtitle, onBack, link }) {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid ${D3}`, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
        <button onClick={onBack} style={{ background: D2, border: `1px solid ${D3}`, borderRadius: 6, width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 14, color: T }}>←</button>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: L }}>{title}</div>
          <div style={{ fontSize: 10, color: T, letterSpacing: 0.5, textTransform: "uppercase" }}>{subtitle}</div>
        </div>
      </div>
      {link && <button onClick={async () => { if (await copyText(`https://www.ailt-leadership.com/tools/${link}`)) { setCopied(true); setTimeout(() => setCopied(false), 1600); } }} style={{ marginLeft: "auto", marginRight: 12, background: "transparent", border: `1px solid ${D3}`, borderRadius: 6, padding: "6px 10px", fontSize: 11, fontWeight: 600, color: copied ? G : T, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit" }}>{copied ? "Link copied" : "Copy link"}</button>}
      <div className="ailt-brand" style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }} onClick={onBack}>
        <div style={{ width: 24, height: 24, borderRadius: 6, background: `linear-gradient(135deg,${G},#8b6914)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: D }}>A</div>
        <span style={{ fontSize: 12, fontWeight: 600, color: T }}>AILT</span>
      </div>
    </div>
  );
}

const IS = { width: "100%", padding: "12px 14px", background: D2, border: `1px solid ${D3}`, borderRadius: 8, color: L, fontSize: 13, fontFamily: "inherit", outline: "none", boxSizing: "border-box" };

const F360_ITEMS = {
  iac: { key: "IAC", title: "Inclusive Adaptive Capacity (IAC)", color: "#2563eb", items: [
    ["I actively seek input from people with different backgrounds when facing challenges.", "Actively seeks input from people with different backgrounds when facing challenges."],
    ["I distinguish between technical problems and adaptive challenges.", "Distinguishes between technical problems and adaptive challenges."],
    ["I ensure people most affected by changes participate in planning.", "Ensures the people most affected by changes participate in planning."],
    ["When AI is introduced, I include diverse backgrounds in evaluation.", "When AI is introduced, includes people from diverse backgrounds in evaluating it."],
    ["I synthesize diverse perspectives rather than defaulting to seniority.", "Synthesizes diverse perspectives rather than defaulting to seniority."],
  ]},
  ps: { key: "PS", title: "Participatory Sensemaking (PS)", color: "#0d9488", items: [
    ["In ambiguous situations, I facilitate collective discussion.", "In ambiguous situations, facilitates collective discussion."],
    ["I encourage interpretations that differ from the official narrative.", "Encourages interpretations that differ from the official narrative."],
    ["When AI produces unexpected results, I involve diverse members in interpreting.", "When AI produces unexpected results, involves diverse team members in interpreting them."],
    ["I value multiple interpretations rather than insisting on one correct reading.", "Values multiple interpretations rather than insisting on one correct reading."],
    ["I encourage questioning assumptions behind algorithmic recommendations.", "Encourages questioning the assumptions behind algorithmic recommendations."],
  ]},
  ecf: { key: "ECF", title: "Equity-Centered Flexibility (ECF)", color: "#dc2626", items: [
    ["I assess how changes affect different groups differently.", "Assesses how changes affect different groups differently."],
    ["I adjust when changes disproportionately burden certain groups.", "Adjusts when changes disproportionately burden certain groups."],
    ["I balance speed during change with equitable outcomes.", "Balances speed during change with equitable outcomes."],
    ["I ensure equitable access to new tools and training.", "Ensures equitable access to new tools and training."],
    ["I monitor AI systems for differential outcomes across groups.", "Monitors AI systems for differential outcomes across groups."],
  ]},
  psy: { key: "SAFETY", title: "Psychological Safety", color: "#7c3aed", items: [
    ["People feel safe taking interpersonal risks on my team.", "People feel safe taking interpersonal risks on this leader's team."],
    ["Team members bring up problems openly.", "Team members bring up problems openly."],
    ["I respond constructively when someone challenges my decisions.", "Responds constructively when someone challenges a decision."],
    ["People do not fear punishment for admitting mistakes.", "People do not fear punishment for admitting mistakes."],
    ["People feel comfortable raising AI and tech concerns.", "People feel comfortable raising AI and tech concerns."],
  ]},
};
const F360_DIMS = Object.keys(F360_ITEMS);
const F360_KEYS = F360_DIMS.flatMap((d) => F360_ITEMS[d].items.map((_, i) => `${d}-${i}`));
const C_COLOR = { IAC: "#2563eb", PS: "#0d9488", ECF: "#dc2626", SAFETY: "#7c3aed" };

// The fifteen practices live in the database with the source of each one.
const SCAN_COLORS = ["#2563eb", "#dc2626", "#7c3aed", "#0d9488", G];
const SCANNER_QUESTIONS = SCANNER_SET.map((c, i) => ({ category: c.category, color: SCAN_COLORS[i], questions: c.items.map((x) => x.q) }));
const F360_BEHAVIORS = Object.fromEntries(Object.keys(F360_ITEMS).map((k) => [k, F360_ITEMS[k].items.map((x) => x[1])]));

const COACH_MODES = [
  { id: "reflect", label: "Reflect", icon: "eye", desc: "Questions from the book about a real moment" },
  { id: "challenge", label: "Challenge", icon: "bolt", desc: "The distinctions the book will not let you blur" },
  { id: "plan", label: "Plan", icon: "route", desc: "One move from the book, with a name and a date" },
  { id: "practice", label: "Practice", icon: "target", desc: "Write the sentence you would say, then see the book\u2019s line" },
  { id: "review", label: "Review", icon: "bars", desc: "The quarterly review questions, applied to you" },
];

const PRESETS = [
  { label: "AI Hiring Tool", icon: "person", prompt: "We are deploying AI resume screening. HR wants efficiency but I am concerned about bias. Workforce is 72% white, 65% male in leadership. Vendor will not share audit. What should I do?" },
  { label: "DEI Pushback", icon: "bolt", prompt: "Senior leaders call DEI performative. Employees of color feel significantly less included. I need to address both." },
  { label: "Restructuring", icon: "cycle", prompt: "Eliminating 40 positions due to AI automation. Affected roles disproportionately held by women and employees over 50. CEO wants speed." },
  { label: "Algorithm Conflict", icon: "bars", prompt: "AI performance system flagged non-native English speakers as underperforming. Manager raised it and was told the data is objective. Team is afraid to speak up." },
  { label: "Remote vs Office", icon: "building", prompt: "Leadership wants 5-day return to office. Remote workers are equally productive. Parents and disabled employees will quit if forced back." },
  { label: "Merger Culture", icon: "merge", prompt: "Merging with a hierarchical homogeneous company. We are flat and diverse. Both sides are suspicious." },
];

const FORMSPREE = "https://formspree.io/f/xpqkwnlk";
const WORKBOOK_PDF = "/ailt-in-practice-workbook.pdf";
const WORKBOOK_READY = typeof __WORKBOOK_READY__ !== "undefined" && __WORKBOOK_READY__;
const COURSE_OVERVIEW_PDF = "/ailt-course-overview.pdf";
const COURSE_WORKBOOK_PDF = "/ailt-course-participant-workbook.pdf";
const FRAMELAB_URL = "https://framelab-virid.vercel.app";

const TOOLS = [
  { id: "advisor", does: "Get a reading on a real situation", title: "Leadership Advisor", desc: "Describe a situation. The reading matches it to the book’s cases and names the chapter for every line.", tag: "From the book" },
  { id: "framelab", does: "Build a playbook for a hard room", title: "FrameLab", desc: "A situation engine that builds printable playbooks for sales, testimony, and high-control rooms. Opens on its own site.", tag: "Companion tool", href: FRAMELAB_URL },
  { id: "assessment", does: "Rate your organization on 52 items", title: "Self-Assessment", desc: "The 52-item instrument from Appendix A. Saved on this device so you can retake it and compare.", tag: "Appendix A" },
  { id: "meeting", does: "Build a timed, inclusive agenda", title: "Meeting Architect", desc: "A timed agenda built from the book’s tools, ending in a written decision note. Prints on one page.", tag: "From the book" },
  { id: "scanner", does: "Check your AI governance for gaps", title: "AI Readiness Scanner", desc: "Fifteen practices, each traced to the book and to a published standard or study. You get a ninety-day list from the book’s tools. Saved on this device.", tag: "Book and research" },
  { id: "coach", does: "Think it through with guided questions", title: "Leadership Coach", desc: "Five modes of questions drawn from the book. Your thread is saved on this device.", tag: "From the book" },
  { id: "360", does: "Compare your view with your team’s", title: "360 Feedback", desc: "Self versus team on twenty behaviors drawn from the book’s Appendix A. Your team rates you anonymously from their own phones.", tag: "Book and research" },
];

function RenderMd({ text }) {
  return (
    <>
      {text.split("\n").map((line, i) => {
        if (!line.trim()) return <div key={i} style={{ height: 8 }} />;
        if (line.startsWith("---")) return <hr key={i} style={{ border: "none", borderTop: `1px solid ${G}15`, margin: "16px 0" }} />;
        if (line.startsWith("## ")) return <div key={i} style={{ fontSize: 18, fontWeight: 700, color: G, marginTop: 20, marginBottom: 8, fontFamily: "'Cormorant Garamond',serif" }}>{line.slice(3)}</div>;
        if (line.startsWith("### ")) return <div key={i} style={{ fontSize: 15, fontWeight: 700, color: L, marginTop: 16, marginBottom: 6 }}>{line.slice(4)}</div>;
        if (line.startsWith("> ")) return <div key={i} style={{ fontSize: 13, color: L, background: G + "0d", borderLeft: `3px solid ${G}`, padding: "8px 14px", margin: "6px 0", borderRadius: "0 6px 6px 0", fontStyle: "italic", lineHeight: 1.6 }}>{line.slice(2)}</div>;
        if (line.startsWith("- ")) {
          let c = T;
          if (line.includes("IAC") || line.includes("🔷")) c = "#60a5fa";
          else if (line.includes("PS") || line.includes("🟢")) c = "#34d399";
          else if (line.includes("ECF") || line.includes("🔴")) c = "#f87171";
          else if (line.includes("Safety") || line.includes("🟣")) c = "#a78bfa";
          return <div key={i} style={{ fontSize: 13, color: c, lineHeight: 1.7, marginBottom: 4, paddingLeft: 14, position: "relative" }}><span style={{ position: "absolute", left: 0, color: G }}>•</span>{line.slice(2)}</div>;
        }
        if (/^\d+\./.test(line)) return <div key={i} style={{ fontSize: 13, color: L, lineHeight: 1.7, marginBottom: 6, paddingLeft: 4 }}>{line}</div>;
        if (line.includes("**")) {
          const parts = line.split(/\*\*(.+?)\*\*/g);
          return <div key={i} style={{ fontSize: 13, color: T, lineHeight: 1.7, marginBottom: 4 }}>{parts.map((s, j) => j % 2 === 1 ? <strong key={j} style={{ color: L }}>{s}</strong> : s)}</div>;
        }
        return <div key={i} style={{ fontSize: 13, color: T, lineHeight: 1.7, marginBottom: 4 }}>{line}</div>;
      })}
    </>
  );
}

function Basis({ label, text }) {
  return (
    <details style={{ marginTop: 16, border: `1px solid ${G}18`, borderRadius: 10, background: D2 }}>
      <summary style={{ padding: "13px 16px", fontSize: 12, fontWeight: 700, color: G, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>{label}</summary>
      <div style={{ padding: "0 16px 16px", overflowWrap: "anywhere" }}><RenderMd text={text} /></div>
    </details>
  );
}

const BTN = { background: `linear-gradient(135deg,${G},#a88a28)`, color: D, border: "none", borderRadius: 8, padding: "11px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" };
const BTN2 = { background: D2, border: `1px solid ${D3}`, borderRadius: 8, color: T, padding: "9px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" };
const LBL = { fontSize: 10, fontWeight: 700, color: T, textTransform: "uppercase", display: "block", marginBottom: 6, letterSpacing: 0.4 };
const off = (on) => (on ? {} : { background: D3, color: T, cursor: "not-allowed" });
const stamp = (t) => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
const slug = (s) => (s || "ailt").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "ailt";

function ResultActions({ title, text, file, extra }) {
  const [said, setSaid] = useState("");
  const say = (m) => { setSaid(m); setTimeout(() => setSaid(""), 1800); };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", margin: "0 0 14px" }}>
      <button style={BTN2} onClick={async () => say((await copyText(text)) ? "Copied" : "Copy failed")}>Copy</button>
      <button style={BTN2} onClick={() => { download(`${file}.txt`, `${title}\n\n${text.replace(/\*\*/g, "").replace(/^#+ /gm, "").replace(/^> /gm, "")}\n\nAdaptive Inclusive Leadership Theory, Matthew Culwell. www.ailt-leadership.com`); say("Downloaded"); }}>Download</button>
      <button style={BTN2} onClick={() => printText(title, text)}>Print</button>
      {extra}
      {said && <span style={{ fontSize: 12, color: G, fontWeight: 600 }}>{said}</span>}
    </div>
  );
}

function ToolBody({ children, max = 760 }) {
  return (
    <div style={{ flex: 1, minHeight: 0, overflowY: "auto", WebkitOverflowScrolling: "touch" }}>
      <div style={{ maxWidth: max, margin: "0 auto", padding: "20px 20px 48px" }}>{children}</div>
    </div>
  );
}

function AdvisorTool({ onBack }) {
  const [s, patch] = useSaved("advisor", { scenario: "", resp: "", history: [] });
  const [ask, setAsk] = useState(false);
  const [showPast, setShowPast] = useState(false);
  const out = useRef(null);
  const run = (prompt, lead) => {
    const text = (prompt || "").trim();
    if (!text) return;
    if (!lead && needsFollowUp(text)) { setAsk(true); patch({ scenario: text, resp: "" }); return; }
    setAsk(false);
    const resp = advise(text, { seed: nextSeed(), lead });
    patch((p) => ({ scenario: text, resp, history: text.length < 20 ? p.history : [{ t: Date.now(), scenario: text, resp }, ...p.history.filter((h) => h.scenario !== text)].slice(0, 10) }));
    setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="AILT Leadership Advisor" subtitle="A reading from the book's cases" onBack={onBack} link="advisor" />
      <ToolBody>
        <div style={{ fontSize: 13, color: T, lineHeight: 1.6, marginBottom: 12 }}>Describe a real situation, or start from one of these.</div>
        <div className="ailt-presets" style={{ marginBottom: 14 }}>
          {PRESETS.map((p, i) => (
            <button key={i} onClick={() => run(p.prompt)} style={{ background: D3, border: `1px solid ${G}15`, borderRadius: 8, padding: "10px 12px", cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>
              <Glyph name={p.icon} size={18} />
              <div style={{ fontSize: 11, fontWeight: 600, color: L, marginTop: 4 }}>{p.label}</div>
            </button>
          ))}
        </div>
        <textarea value={s.scenario} onChange={(e) => patch({ scenario: e.target.value })} placeholder="What is the system or the change doing, who wants speed, and who is affected?" rows={4} style={{ ...IS, resize: "vertical" }} />
        <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
          <button onClick={() => run(s.scenario)} disabled={!s.scenario.trim()} style={{ ...BTN, ...off(s.scenario.trim()) }}>Get the reading</button>
          {(s.scenario || s.resp) && <button style={BTN2} onClick={() => { patch({ scenario: "", resp: "" }); setAsk(false); }}>Clear</button>}
        </div>
        {ask && (
          <Card style={{ marginTop: 18, border: `1px solid ${G}40` }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: L, marginBottom: 6 }}>The book needs one more thing.</div>
            <div style={{ fontSize: 13, color: T, lineHeight: 1.6, marginBottom: 12 }}>Nothing you wrote points to one of its cases yet. Which of these is closest to what is happening?</div>
            {FOLLOW_UPS.map((f) => (
              <button key={f.id} onClick={() => run(s.scenario, f.maps)} style={{ ...BTN2, display: "block", width: "100%", textAlign: "left", marginBottom: 8, color: L, lineHeight: 1.5, fontSize: 13 }}>{f.ask}</button>
            ))}
          </Card>
        )}
        <div ref={out} style={{ scrollMarginTop: 12 }} />
        {s.resp && (
          <div style={{ marginTop: 20 }}>
            {s.resp.startsWith("## ") && <ResultActions title="AILT Leadership Advisor" text={s.resp} file={`ailt-advisor-${slug(s.scenario)}`} />}
            <Card><RenderMd text={s.resp} /></Card>
          </div>
        )}
        {s.history.length > 0 && (
          <div style={{ marginTop: 24 }}>
            <button style={BTN2} onClick={() => setShowPast((v) => !v)}>{showPast ? "Hide" : "Show"} earlier readings ({s.history.length})</button>
            {showPast && s.history.map((h) => (
              <button key={h.t} onClick={() => { patch({ scenario: h.scenario, resp: h.resp }); setAsk(false); setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth" }), 60); }} style={{ ...BTN2, display: "block", width: "100%", textAlign: "left", marginTop: 8, lineHeight: 1.5 }}>
                <span style={{ color: G }}>{stamp(h.t)}</span> <span style={{ color: L }}>{h.scenario.slice(0, 90)}{h.scenario.length > 90 ? "…" : ""}</span>
              </button>
            ))}
          </div>
        )}
      </ToolBody>
    </div>
  );
}

const ASSESS_SECTIONS = [
  { key: "IAC", title: "Inclusive Adaptive Capacity", parts: [["breadth", "Perspectival Breadth"], ["depth", "Integrative Depth"], ["reflexivity", "Adaptive Reflexivity"]] },
  { key: "PS", title: "Participatory Sensemaking", parts: [[null, null]] },
  { key: "ECF", title: "Equity-Centered Flexibility", parts: [[null, null]] },
  { key: "SAFETY", title: "Psychological Safety", parts: [[null, null]] },
];

function AssessmentTool({ onBack }) {
  const [s, patch] = useSaved("assessment", { answers: {}, history: [] });
  const [view, setView] = useState("take");
  const total = INSTRUMENT.items.length;
  const done = INSTRUMENT.items.filter((i) => s.answers[i.n]).length;
  const sc = scoreInstrument(s.answers);
  const complete = done === total;
  const sum = Object.values(sc).reduce((a, x) => a + x.sum, 0);
  const dimPct = (dim) => {
    const items = INSTRUMENT.items.filter((i) => i.dimension === dim && s.answers[i.n]);
    return items.length ? Math.round(((items.reduce((a, i) => a + s.answers[i.n], 0) / items.length - 1) / 6) * 100) : null;
  };
  const reading = assessmentReading(s.answers);
  const scoreLines = ASSESS_SECTIONS.map((x) => `${x.title}: ${sc[x.key].pct ?? 0}% (${sc[x.key].sum} of ${sc[x.key].max})`).join("\n");
  const full = `## Scores\n\n${scoreLines.split("\n").map((l) => `- ${l}`).join("\n")}\n\n${complete ? `Total after reverse scoring: ${sum} of ${INSTRUMENT.maxScore}.\n\n` : `${done} of ${total} items answered.\n\n`}${reading}`;
  const save = () => patch((p) => ({ history: [{ t: Date.now(), pct: Object.fromEntries(Object.keys(sc).map((k) => [k, sc[k].pct])), sum }, ...p.history].slice(0, 12) }));
  const lv = (p) => (p === null ? "Not taken" : p >= 80 ? "Strong" : p >= 60 ? "Developing" : p >= 40 ? "Emerging" : "Beginning");
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="AILT Self-Assessment" subtitle={`Appendix A · ${done} of ${total} answered`} onBack={onBack} link="assessment" />
      <div style={{ padding: "10px 20px", borderBottom: `1px solid ${D3}`, flexShrink: 0 }}>
        <div style={{ height: 4, background: D3, borderRadius: 2, overflow: "hidden", marginBottom: 10 }}><div style={{ height: "100%", width: `${(done / total) * 100}%`, background: G, transition: "width 0.3s" }} /></div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          {["take", "results"].map((v) => (
            <button key={v} onClick={() => setView(v)} style={{ background: view === v ? G : D2, color: view === v ? D : T, border: `1px solid ${view === v ? G : G + "20"}`, padding: "8px 20px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>{v === "take" ? "Answer" : "Results"}</button>
          ))}
        </div>
      </div>
      <ToolBody>
        {view === "take" && (
          <>
            <Card style={{ marginBottom: 16, padding: 18 }}>
              <div style={{ fontSize: 13, color: L, lineHeight: 1.6, marginBottom: 6 }}>Rate how true each statement is of your organization and your team, from 1 (Strongly Disagree) to 7 (Strongly Agree).</div>
              <div style={{ fontSize: 12, color: T, lineHeight: 1.6 }}>{INSTRUMENT.status} Your answers are saved on this device as you go.</div>
            </Card>
            {ASSESS_SECTIONS.map((sec) => (
              <Card key={sec.key} style={{ marginBottom: 16, padding: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                  <Dot color={C_COLOR[sec.key]} size={10} />
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: L, margin: 0 }}>{sec.title}</h3>
                  <span style={{ marginLeft: "auto", fontSize: 12, fontWeight: 600, color: C_COLOR[sec.key] }}>{sc[sec.key].answered}/{sc[sec.key].of}</span>
                </div>
                {sec.parts.map(([dim, label]) => (
                  <div key={dim || "all"}>
                    {label && <div style={{ fontSize: 10, fontWeight: 700, color: G, letterSpacing: 1.5, textTransform: "uppercase", margin: "14px 0 8px" }}>{label}</div>}
                    {INSTRUMENT.items.filter((i) => i.construct === sec.key && (dim === null || i.dimension === dim)).map((item) => (
                      <div key={item.n} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: `1px solid ${G}08` }}>
                        <div style={{ fontSize: 13, color: L, lineHeight: 1.55, marginBottom: 8 }}><span style={{ color: T, fontWeight: 600 }}>{item.n}.</span> {item.text}</div>
                        <div style={{ display: "flex", gap: 5 }}>
                          {[1, 2, 3, 4, 5, 6, 7].map((v) => {
                            const on = s.answers[item.n] === v;
                            return <button key={v} aria-label={`Item ${item.n}: ${v}`} onClick={() => patch((p) => ({ answers: { ...p.answers, [item.n]: v } }))} style={{ flex: 1, maxWidth: 44, height: 36, borderRadius: 6, border: `1px solid ${on ? C_COLOR[sec.key] : D3}`, background: on ? C_COLOR[sec.key] + "30" : "transparent", color: on ? L : T, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>{v}</button>;
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </Card>
            ))}
            <button style={{ ...BTN, width: "100%" }} onClick={() => setView("results")}>{complete ? "See your results" : `See results so far (${total - done} left)`}</button>
          </>
        )}
        {view === "results" && (
          <>
            <ResultActions title="AILT Self-Assessment" text={full} file="ailt-self-assessment" extra={complete && <button style={BTN2} onClick={save}>Save to history</button>} />
            <Card style={{ marginBottom: 16 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: L, marginBottom: 18, fontFamily: "'Cormorant Garamond',serif" }}>Your AILT Profile</h3>
              {ASSESS_SECTIONS.map((sec) => {
                const x = sc[sec.key];
                return (
                  <div key={sec.key} style={{ marginBottom: 18 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: L }}>{sec.title}</span>
                      <span style={{ fontSize: 12, color: C_COLOR[sec.key], fontWeight: 600, whiteSpace: "nowrap" }}>{x.pct ?? 0}% · {lv(x.pct)}</span>
                    </div>
                    <div style={{ height: 8, background: D3, borderRadius: 4, overflow: "hidden" }}><div style={{ height: "100%", width: `${x.pct ?? 0}%`, background: C_COLOR[sec.key], borderRadius: 4, transition: "width 0.8s" }} /></div>
                    {sec.key === "IAC" && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", marginTop: 6 }}>
                        {sec.parts.map(([dim, label]) => <span key={dim} style={{ fontSize: 11, color: T }}>{label}: {dimPct(dim) ?? "–"}{dimPct(dim) !== null ? "%" : ""}</span>)}
                      </div>
                    )}
                  </div>
                );
              })}
              <div style={{ marginTop: 20, padding: 16, background: D3, borderRadius: 10, textAlign: "center" }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: G, marginBottom: 4 }}>{complete ? "Total, after reverse scoring" : "Answered so far"}</div>
                <div style={{ fontSize: 30, fontWeight: 700, color: L, fontFamily: "'Cormorant Garamond',serif" }}>{complete ? `${sum} / ${INSTRUMENT.maxScore}` : `${done} / ${total} items`}</div>
              </div>
            </Card>
            <Card style={{ marginBottom: 16 }}><RenderMd text={reading} /></Card>
            {s.history.length > 0 && (
              <Card style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: L, marginBottom: 4 }}>Your saved results</div>
                <div style={{ fontSize: 12, color: T, marginBottom: 12 }}>The course asks for this in Week 7 and again in Week 12. Put them side by side.</div>
                {s.history.map((h) => (
                  <div key={h.t} style={{ display: "flex", flexWrap: "wrap", gap: "2px 12px", padding: "8px 0", borderTop: `1px solid ${G}10`, fontSize: 12 }}>
                    <span style={{ color: G, fontWeight: 600, minWidth: 96 }}>{stamp(h.t)}</span>
                    {ASSESS_SECTIONS.map((sec) => <span key={sec.key} style={{ color: T }}>{sec.key === "SAFETY" ? "Safety" : sec.key} {h.pct[sec.key]}%</span>)}
                  </div>
                ))}
              </Card>
            )}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button style={BTN2} onClick={() => setView("take")}>Back to the items</button>
              <button style={BTN2} onClick={() => { if (window.confirm("Clear your current answers? Saved results stay.")) { patch({ answers: {} }); setView("take"); } }}>Start a new attempt</button>
            </div>
          </>
        )}
      </ToolBody>
    </div>
  );
}

function MeetingTool({ onBack }) {
  const [s, patch] = useSaved("meeting", { topic: "", type: "decision", duration: "60", participants: "6-10", context: "", resp: "" });
  const out = useRef(null);
  const ready = s.topic.trim() || s.context.trim();
  const design = () => {
    patch({ resp: designMeeting(s, { seed: nextSeed() }) });
    setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="Meeting Architect" subtitle="A timed agenda from the book's tools" onBack={onBack} link="meeting" />
      <ToolBody>
        <div className="ailt-form4" style={{ marginBottom: 12 }}>
          <div><label style={LBL}>Topic</label><input value={s.topic} onChange={(e) => patch({ topic: e.target.value })} placeholder="e.g., Q3 AI review" style={IS} /></div>
          <div><label style={LBL}>Type</label><select value={s.type} onChange={(e) => patch({ type: e.target.value })} style={{ ...IS, appearance: "none" }}>{MEETING_TYPES.map((t) => <option key={t.v} value={t.v}>{t.l}</option>)}</select></div>
          <div><label style={LBL}>Minutes</label><input inputMode="numeric" value={s.duration} onChange={(e) => patch({ duration: e.target.value })} placeholder="60" style={IS} /></div>
          <div><label style={LBL}>People</label><input value={s.participants} onChange={(e) => patch({ participants: e.target.value })} placeholder="6-10" style={IS} /></div>
        </div>
        <label style={LBL}>Context</label>
        <textarea value={s.context} onChange={(e) => patch({ context: e.target.value })} placeholder="Tensions, stakes, who is in the room, what system is involved..." rows={3} style={{ ...IS, resize: "vertical" }} />
        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          <button onClick={design} disabled={!ready} style={{ ...BTN, ...off(ready) }}>Design the meeting</button>
          {s.resp && <button style={BTN2} onClick={() => patch({ resp: "" })}>Clear</button>}
        </div>
        <div ref={out} style={{ scrollMarginTop: 12 }} />
        {s.resp ? (
          <div style={{ marginTop: 20 }}>
            <ResultActions title={`Agenda: ${s.topic || "Working session"}`} text={s.resp} file={`ailt-agenda-${slug(s.topic)}`} />
            <Card><RenderMd text={s.resp} /></Card>
          </div>
        ) : <div style={{ textAlign: "center", padding: "40px 20px", color: T, fontSize: 14 }}>Fill in the details and design the meeting. The agenda prints on its own page.</div>}
      </ToolBody>
    </div>
  );
}

function ScannerTool({ onBack }) {
  const [s, patch] = useSaved("scanner", { step: 0, catIdx: 0, levels: {}, notes: {}, orgName: "", industry: "", size: "", context: "", report: null });
  const cat = SCANNER_QUESTIONS[s.catIdx] || SCANNER_QUESTIONS[0];
  const isSet = (k) => s.levels[k] !== undefined;
  const catDone = (c) => c.questions.every((_, i) => isSet(`${c.category}-${i}`));
  const answered = SCANNER_QUESTIONS.reduce((n, c) => n + c.questions.filter((_, i) => isSet(`${c.category}-${i}`)).length, 0);
  const allDone = answered === 15;
  const isLast = s.catIdx === SCANNER_QUESTIONS.length - 1;
  const top = useRef(null);
  const go = (i) => { patch({ catIdx: i }); setTimeout(() => top.current?.scrollIntoView({ block: "start" }), 30); };

  if (s.step === 0) return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="AI Readiness Scanner" subtitle="Fifteen practices, five categories" onBack={onBack} link="scanner" />
      <ToolBody max={600}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ marginBottom: 14, display: "flex", justifyContent: "center" }}><ToolArt name="scanner" size={52} /></div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: L, fontFamily: "'Cormorant Garamond',serif", marginBottom: 8 }}>Is your organization ready to deploy AI equitably?</h2>
          <p style={{ fontSize: 14, color: T, lineHeight: 1.7 }}>Fifteen practices across five categories. For each one you choose how far along you are. About five minutes. You get a readiness report and a ninety-day list.</p>
        </div>
        <Card>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div><label style={LBL}>Organization name (optional)</label><input value={s.orgName} onChange={(e) => patch({ orgName: e.target.value })} placeholder="e.g., Acme Corp" style={IS} /></div>
            <div><label style={LBL}>Industry</label><input value={s.industry} onChange={(e) => patch({ industry: e.target.value })} placeholder="e.g., Healthcare, Finance, Retail, Government" style={IS} /></div>
            <div><label style={LBL}>Organization size</label>
              <select value={s.size} onChange={(e) => patch({ size: e.target.value })} style={{ ...IS, appearance: "none" }}>
                <option value="">Select size...</option>
                <option>Under 50 employees</option><option>50 to 250 employees</option><option>250 to 1000 employees</option><option>1000 to 10000 employees</option><option>10000 plus employees</option>
              </select>
            </div>
            <div><label style={LBL}>What AI tools are you using or considering?</label>
              <textarea value={s.context} onChange={(e) => patch({ context: e.target.value })} placeholder="e.g., AI resume screening, scheduling, performance ratings, chatbots..." rows={3} style={{ ...IS, resize: "vertical" }} />
            </div>
            <button onClick={() => patch({ step: 1 })} style={{ ...BTN, padding: 14, fontSize: 14, marginTop: 6 }}>{answered ? `Continue (${answered} of 15 answered)` : "Begin"} →</button>
          </div>
        </Card>
        <Basis label="What these practices are built on" text={basisPage("scanner")} />
      </ToolBody>
    </div>
  );

  if (s.step === 1) return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="AI Readiness Scanner" subtitle={`Category ${s.catIdx + 1} of ${SCANNER_QUESTIONS.length} · ${answered} of 15`} onBack={onBack} link="scanner" />
      <div style={{ padding: "10px 20px", borderBottom: `1px solid ${D3}`, flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 4 }}>
          {SCANNER_QUESTIONS.map((c, i) => <button key={i} aria-label={c.category} onClick={() => go(i)} style={{ flex: 1, height: 6, borderRadius: 3, border: "none", padding: 0, background: catDone(c) ? c.color : i === s.catIdx ? c.color + "70" : D3, cursor: "pointer" }} />)}
        </div>
      </div>
      <ToolBody max={680}>
        <div ref={top} />
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <Dot color={cat.color} size={12} />
          <h3 style={{ fontSize: 17, fontWeight: 700, color: L, margin: 0 }}>{cat.category}</h3>
        </div>
        {cat.questions.map((q, i) => {
          const key = `${cat.category}-${i}`;
          return (
            <Card key={key} style={{ marginBottom: 14, padding: 18, border: `1px solid ${isSet(key) ? cat.color + "40" : G + "10"}` }}>
              <div style={{ fontSize: 14, color: L, lineHeight: 1.55, marginBottom: 6 }}>{i + 1}. {q}</div>
              <div style={{ fontSize: 11, color: T, lineHeight: 1.55, marginBottom: 12 }}>{scannerBasis(cat.category, i)}</div>
              {SCAN_LEVELS.map((lv) => {
                const on = s.levels[key] === lv.v;
                return <button key={lv.v} onClick={() => patch((p) => ({ levels: { ...p.levels, [key]: lv.v } }))} style={{ display: "block", width: "100%", textAlign: "left", marginBottom: 6, padding: "10px 12px", borderRadius: 8, border: `1px solid ${on ? cat.color : D3}`, background: on ? cat.color + "25" : "transparent", color: on ? L : T, fontSize: 13, fontWeight: on ? 600 : 500, cursor: "pointer", fontFamily: "inherit" }}>{lv.label}</button>;
              })}
              <input value={s.notes[key] || ""} onChange={(e) => { const v = e.target.value; patch((p) => ({ notes: { ...p.notes, [key]: v } })); }} placeholder="Optional note: who owns it, or what is missing" style={{ ...IS, fontSize: 12, marginTop: 4 }} />
            </Card>
          );
        })}
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          {s.catIdx > 0 ? <button onClick={() => go(s.catIdx - 1)} style={{ ...BTN2, flex: 1, padding: 12 }}>Previous</button> : <button onClick={() => patch({ step: 0 })} style={{ ...BTN2, flex: 1, padding: 12 }}>Details</button>}
          {!isLast && <button onClick={() => go(s.catIdx + 1)} disabled={!catDone(cat)} style={{ ...BTN, flex: 2, ...off(catDone(cat)) }}>Next category →</button>}
          {isLast && <button onClick={() => { if (allDone) patch({ step: 2, report: scanReport({ ...s, questions: SCANNER_QUESTIONS }) }); }} disabled={!allDone} style={{ ...BTN, flex: 2, ...off(allDone) }}>{allDone ? "Build the report" : `${15 - answered} left to answer`}</button>}
        </div>
      </ToolBody>
    </div>
  );

  const r = s.report;
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="AI Readiness Scanner" subtitle="Readiness report" onBack={onBack} link="scanner" />
      <ToolBody>
        {r && (
          <>
            <ResultActions title={`${s.orgName ? `${s.orgName}: ` : ""}AI Readiness Report`} text={r.text} file={`ailt-readiness-${slug(s.orgName)}`} />
            <Card style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, marginBottom: 16 }}>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: L, fontFamily: "'Cormorant Garamond',serif", margin: 0 }}>Readiness {r.score} of 100</h3>
                <span style={{ fontSize: 12, fontWeight: 700, color: G, textTransform: "uppercase", letterSpacing: 1 }}>Risk: {r.risk}</span>
              </div>
              {r.cats.map((c) => (
                <div key={c.category} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 5, fontSize: 12 }}><span style={{ color: L, fontWeight: 600 }}>{c.category}</span><span style={{ color: T, whiteSpace: "nowrap" }}>{c.status}</span></div>
                  <div style={{ height: 6, background: D3, borderRadius: 3, overflow: "hidden" }}><div style={{ height: "100%", width: `${Math.max(c.pct, 3)}%`, background: c.color, borderRadius: 3 }} /></div>
                </div>
              ))}
            </Card>
            <Card><RenderMd text={r.text} /></Card>
          </>
        )}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
          <button style={BTN2} onClick={() => patch({ step: 1, catIdx: 0 })}>Change answers</button>
          <button style={BTN2} onClick={() => { if (window.confirm("Clear this scan and start over?")) patch({ step: 0, catIdx: 0, levels: {}, notes: {}, report: null }); }}>Start over</button>
        </div>
      </ToolBody>
    </div>
  );
}

function CoachTool({ onBack }) {
  const [s, patch] = useSaved("coach", { mode: "reflect", goal: "", messages: [], used: [], started: false, seed: 0 });
  const [input, setInput] = useState("");
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [s.messages.length]);

  const send = () => {
    const msg = input.trim();
    if (!msg) return;
    setInput("");
    const history = [...s.messages, { role: "user", content: msg }];
    const reply = coachReply({ mode: s.mode, goal: s.goal, history, used: s.used, seed: s.seed });
    patch({ messages: [...history, { role: "assistant", content: reply.text }], used: reply.id ? [...s.used, reply.id] : s.used });
  };
  const start = () => {
    const seed = nextSeed();
    const first = coachOpen(s.mode, s.goal, { seed });
    patch({ started: true, seed, messages: [{ role: "assistant", content: first.text }], used: [first.id] });
  };
  const thread = s.messages.map((m) => `${m.role === "user" ? "You" : "Coach"}: ${m.content.replace(/\*\*/g, "")}`).join("\n\n");

  if (!s.started) return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="Leadership Coach" subtitle="Questions from the book" onBack={onBack} link="coach" />
      <ToolBody max={580}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ marginBottom: 14, display: "flex", justifyContent: "center" }}><ToolArt name="coach" size={52} /></div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: L, fontFamily: "'Cormorant Garamond',serif", marginBottom: 8 }}>Your AILT Leadership Coach</h2>
          <p style={{ fontSize: 14, color: T, lineHeight: 1.7 }}>It asks. You answer. Every question is taken from the book and names its chapter. It is not a chatbot and it does not call a model.</p>
        </div>
        <Card style={{ marginBottom: 18 }}>
          <label style={LBL}>What are you working on as a leader?</label>
          <textarea value={s.goal} onChange={(e) => patch({ goal: e.target.value })} placeholder="e.g., Build psychological safety on my team..." rows={3} style={{ ...IS, resize: "vertical" }} />
        </Card>
        <div style={LBL}>Choose a mode</div>
        {COACH_MODES.map((m) => (
          <button key={m.id} onClick={() => patch({ mode: m.id })} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 16px", background: s.mode === m.id ? G + "12" : D2, border: `1px solid ${s.mode === m.id ? G : D3}`, borderRadius: 10, cursor: "pointer", textAlign: "left", width: "100%", marginBottom: 8, fontFamily: "inherit" }}>
            <span style={{ marginTop: 2, flexShrink: 0 }}><Glyph name={m.icon} size={20} color={s.mode === m.id ? G : T} /></span>
            <div><div style={{ fontSize: 13, fontWeight: 700, color: s.mode === m.id ? G : L, marginBottom: 2 }}>{m.label}</div><div style={{ fontSize: 11, color: T, lineHeight: 1.5 }}>{m.desc}</div></div>
          </button>
        ))}
        <button onClick={start} style={{ ...BTN, width: "100%", padding: 14, fontSize: 14, marginTop: 10 }}>Start →</button>
      </ToolBody>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="Leadership Coach" subtitle={`${COACH_MODES.find((m) => m.id === s.mode)?.label} mode`} onBack={onBack} link="coach" />
      <div style={{ padding: "8px 16px", borderBottom: `1px solid ${D3}`, display: "flex", gap: 6, overflowX: "auto", flexShrink: 0 }}>
        {COACH_MODES.map((m) => (
          <button key={m.id} onClick={() => patch({ mode: m.id })} style={{ whiteSpace: "nowrap", fontSize: 11, padding: "6px 10px", borderRadius: 6, border: `1px solid ${s.mode === m.id ? G : D3}`, background: s.mode === m.id ? G + "15" : "transparent", color: s.mode === m.id ? G : T, cursor: "pointer", fontFamily: "inherit" }}>{m.label}</button>
        ))}
        <button onClick={async () => { await copyText(thread); }} style={{ marginLeft: "auto", whiteSpace: "nowrap", fontSize: 11, padding: "6px 10px", borderRadius: 6, border: `1px solid ${D3}`, background: "transparent", color: T, cursor: "pointer", fontFamily: "inherit" }}>Copy</button>
        <button onClick={() => download("ailt-coaching-thread.txt", `AILT Leadership Coach\nGoal: ${s.goal || "not set"}\n\n${thread}`)} style={{ whiteSpace: "nowrap", fontSize: 11, padding: "6px 10px", borderRadius: 6, border: `1px solid ${D3}`, background: "transparent", color: T, cursor: "pointer", fontFamily: "inherit" }}>Download</button>
        <button onClick={() => { if (window.confirm("End this thread and start a new one?")) { patch({ started: false, messages: [], used: [] }); setInput(""); } }} style={{ whiteSpace: "nowrap", fontSize: 11, padding: "6px 10px", borderRadius: 6, border: `1px solid ${D3}`, background: "transparent", color: T, cursor: "pointer", fontFamily: "inherit" }}>New</button>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "16px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {s.messages.map((msg, i) => (
          <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{ maxWidth: "88%", padding: "12px 16px", borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "4px 16px 16px 16px", background: msg.role === "user" ? G + "20" : D2, border: `1px solid ${msg.role === "user" ? G + "30" : D3}`, fontSize: 13, color: L, lineHeight: 1.7, whiteSpace: msg.role === "user" ? "pre-wrap" : "normal" }}>
              {msg.role === "assistant" ? <RenderMd text={msg.content} /> : msg.content}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div style={{ padding: "12px 16px", borderTop: `1px solid ${D3}`, flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} placeholder="Answer in the specific..." rows={2} style={{ ...IS, resize: "none", flex: 1 }} />
          <button aria-label="Send" onClick={send} disabled={!input.trim()} style={{ ...BTN, padding: "0 20px", fontSize: 18, flexShrink: 0, ...off(input.trim()) }}>→</button>
        </div>
      </div>
    </div>
  );
}

function RatingList({ scores, onRate, rater }) {
  return F360_DIMS.map((dim) => {
    const data = F360_ITEMS[dim];
    return (
      <Card key={dim} style={{ marginBottom: 14, padding: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}><Dot color={data.color} size={9} /><span style={{ fontSize: 13, fontWeight: 700, color: L }}>{data.title}</span></div>
        {data.items.map((item, i) => {
          const k = `${dim}-${i}`;
          return (
            <div key={k} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: i < 4 ? `1px solid ${G}08` : "none" }}>
              <div style={{ fontSize: 13, color: L, lineHeight: 1.5, marginBottom: 7 }}>{item[rater ? 1 : 0]}</div>
              <div style={{ display: "flex", gap: 6 }}>
                {[1, 2, 3, 4, 5].map((v) => {
                  const on = scores[k] === v;
                  return <button key={v} aria-label={`${k}: ${v}`} onClick={() => onRate(k, v)} style={{ flex: 1, maxWidth: 52, height: 36, borderRadius: 6, border: `1px solid ${on ? data.color : D3}`, background: on ? data.color + "30" : "transparent", color: on ? L : T, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>{v}</button>;
                })}
              </div>
            </div>
          );
        })}
      </Card>
    );
  });
}

function RaterView({ leader, onBack, onDone }) {
  const [scores, setScores] = useState({});
  const [code, setCode] = useState("");
  const [said, setSaid] = useState("");
  const filled = F360_KEYS.filter((k) => scores[k]).length;
  const who = leader || "this leader";
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="360 Feedback" subtitle={code ? "Your response code" : `Rating ${who} · ${filled} of 20`} onBack={onBack} />
      <ToolBody max={620}>
        {!code ? (
          <>
            <Card style={{ marginBottom: 16, padding: 18, border: `1px solid ${G}30` }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: L, marginBottom: 6 }}>You have been asked to rate {who}.</div>
              <div style={{ fontSize: 13, color: T, lineHeight: 1.65 }}>Rate each behavior from 1 (rarely) to 5 (consistently), as you actually see it. Nothing is sent anywhere. At the end you get a short code to send back. The code holds your 20 ratings and no name, and results are only shown once at least {MIN_RATERS} people have responded.</div>
            </Card>
            <RatingList scores={scores} rater onRate={(k, v) => setScores((p) => ({ ...p, [k]: v }))} />
            <button disabled={filled < 20} onClick={() => setCode(encodeRatings(F360_KEYS.map((k) => scores[k])))} style={{ ...BTN, width: "100%", padding: 14, ...off(filled === 20) }}>{filled < 20 ? `${20 - filled} left to rate` : "Get my response code"}</button>
          </>
        ) : (
          <Card style={{ textAlign: "center", border: `1px solid ${G}40` }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: G, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>Your response code</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: L, fontFamily: "monospace", letterSpacing: 2, marginBottom: 14, wordBreak: "break-all" }}>{code}</div>
            {onDone ? (
              <button style={BTN} onClick={() => onDone(code)}>Add this response</button>
            ) : (
              <>
                <button style={BTN} onClick={async () => { setSaid((await copyText(code)) ? "Copied" : "Select the code and copy it"); }}>Copy the code</button>
                {said && <div style={{ fontSize: 12, color: G, marginTop: 8 }}>{said}</div>}
                <p style={{ fontSize: 13, color: T, lineHeight: 1.65, marginTop: 14 }}>Send this code to {who} by text or email. That is the whole response. You can close this page.</p>
              </>
            )}
          </Card>
        )}
      </ToolBody>
    </div>
  );
}

function FeedbackTool({ onBack }) {
  const rateFor = (() => { const m = /[?&]for=([^&]*)/.exec(window.location.hash); return m ? decodeURIComponent(m[1]).slice(0, 60) : null; })();
  const [s, patch] = useSaved("f360", { step: 0, leader: "", self: {}, codes: [], report: "" });
  const [paste, setPaste] = useState("");
  const [note, setNote] = useState("");
  const [local, setLocal] = useState(false);
  if (rateFor !== null) return <RaterView leader={rateFor} onBack={onBack} />;
  if (local) return <RaterView leader={s.leader} onBack={() => setLocal(false)} onDone={(c) => { patch((p) => ({ codes: p.codes.includes(c) ? p.codes : [...p.codes, c] })); setLocal(false); }} />;

  const selfFilled = F360_KEYS.filter((k) => s.self[k]).length;
  const link = `https://www.ailt-leadership.com/#/tools/360?for=${encodeURIComponent(s.leader.trim())}`;
  const sets = s.codes.map(decodeRatings).filter(Boolean);
  const pctSelf = (dim) => Math.round((F360_ITEMS[dim].items.reduce((a, _, i) => a + (s.self[`${dim}-${i}`] || 0), 0) / 5) * 20);
  const pctTeam = (dim) => {
    const d = F360_DIMS.indexOf(dim);
    if (!sets.length) return 0;
    return Math.round((sets.reduce((a, v) => a + v.slice(d * 5, d * 5 + 5).reduce((x, y) => x + y, 0) / 5, 0) / sets.length) * 20);
  };
  const addCodes = () => {
    const found = paste.toUpperCase().match(/AILT-[0-9A-Z]{10}/g) || [];
    const good = found.filter((c) => decodeRatings(c));
    const fresh = good.filter((c) => !s.codes.includes(c));
    patch((p) => ({ codes: [...p.codes, ...fresh.filter((c, i) => fresh.indexOf(c) === i)] }));
    setNote(!found.length ? "No code found in what you pasted." : `${fresh.length} added.${good.length < found.length ? ` ${found.length - good.length} could not be read. Ask for it again.` : ""}${good.length > fresh.length ? " Duplicates were skipped." : ""}`);
    setPaste("");
  };
  const build = () => {
    const self = Object.fromEntries(F360_DIMS.map((d) => [d, pctSelf(d)]));
    const team = Object.fromEntries(F360_DIMS.map((d) => [d, pctTeam(d)]));
    patch({ step: 3, report: gapReport({ leader: s.leader, self, team, raters: sets.length }) });
  };

  if (s.step === 0) return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="360 Feedback" subtitle="Self against team" onBack={onBack} link="360" />
      <ToolBody max={560}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ marginBottom: 14, display: "flex", justifyContent: "center" }}><ToolArt name="360" size={52} /></div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: L, fontFamily: "'Cormorant Garamond',serif", marginBottom: 8 }}>AILT 360 Feedback</h2>
          <p style={{ fontSize: 14, color: T, lineHeight: 1.7 }}>Rate yourself on 20 behaviors. Send your team a link. Each person rates you on their own phone and sends back a short code. You see the team average once {MIN_RATERS} people have answered, never one person's ratings.</p>
        </div>
        <Card style={{ marginBottom: 18 }}>
          <label style={LBL}>Your name, as your team will see it</label>
          <input value={s.leader} onChange={(e) => patch({ leader: e.target.value })} placeholder="e.g., Alex Johnson" style={IS} />
        </Card>
        <button onClick={() => patch({ step: 1 })} disabled={!s.leader.trim()} style={{ ...BTN, width: "100%", padding: 14, fontSize: 14, ...off(s.leader.trim()) }}>Rate yourself first →</button>
        <Basis label="Where the twenty behaviors come from" text={basisPage("360", F360_BEHAVIORS)} />
      </ToolBody>
    </div>
  );

  if (s.step === 1) return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="360 Feedback" subtitle={`Your own rating · ${selfFilled} of 20`} onBack={onBack} link="360" />
      <ToolBody max={620}>
        <div style={{ fontSize: 13, color: T, marginBottom: 14, lineHeight: 1.6 }}>Rate yourself honestly, from 1 (rarely) to 5 (consistently).</div>
        <RatingList scores={s.self} onRate={(k, v) => patch((p) => ({ self: { ...p.self, [k]: v } }))} />
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ ...BTN2, flex: 1, padding: 12 }} onClick={() => patch({ step: 0 })}>Back</button>
          <button onClick={() => patch({ step: 2 })} disabled={selfFilled < 20} style={{ ...BTN, flex: 2, ...off(selfFilled === 20) }}>{selfFilled < 20 ? `${20 - selfFilled} left to rate` : "Collect team responses →"}</button>
        </div>
      </ToolBody>
    </div>
  );

  if (s.step === 2) return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="360 Feedback" subtitle={`${sets.length} response${sets.length === 1 ? "" : "s"} collected`} onBack={onBack} link="360" />
      <ToolBody max={620}>
        <Card style={{ marginBottom: 16, border: `1px solid ${G}30` }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: G, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Step 1: send this link to your team</div>
          <div style={{ fontSize: 12, color: L, fontFamily: "monospace", wordBreak: "break-all", background: D3, padding: 12, borderRadius: 8, marginBottom: 10 }}>{link}</div>
          <button style={BTN2} onClick={async () => setNote((await copyText(`I am asking for honest feedback on how I lead. It takes about three minutes and your ratings are anonymous. Open this link, rate 20 behaviors, and send me the code it gives you: ${link}`)) ? "Invitation copied. Paste it into a text or email." : "Copy failed. Select the link above.")}>Copy an invitation</button>
        </Card>
        <Card style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: G, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Step 2: paste the codes they send back</div>
          <textarea value={paste} onChange={(e) => setPaste(e.target.value)} placeholder="Paste one or more codes, e.g. AILT-23WXZ6LKRE" rows={3} style={{ ...IS, resize: "vertical", fontFamily: "monospace" }} />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
            <button style={{ ...BTN, ...off(paste.trim()) }} disabled={!paste.trim()} onClick={addCodes}>Add</button>
            <button style={BTN2} onClick={() => setLocal(true)}>Enter a paper response here</button>
          </div>
          {note && <div style={{ fontSize: 12, color: G, marginTop: 10, lineHeight: 1.5 }}>{note}</div>}
          <div style={{ fontSize: 13, color: L, marginTop: 14 }}><strong>{sets.length}</strong> of at least {MIN_RATERS} responses.</div>
          {sets.length > 0 && <button style={{ ...BTN2, marginTop: 8 }} onClick={() => patch((p) => ({ codes: p.codes.slice(0, -1) }))}>Remove the last one</button>}
        </Card>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ ...BTN2, flex: 1, padding: 12 }} onClick={() => patch({ step: 1 })}>Back</button>
          <button onClick={build} disabled={sets.length < MIN_RATERS} style={{ ...BTN, flex: 2, ...off(sets.length >= MIN_RATERS) }}>{sets.length < MIN_RATERS ? `Need ${MIN_RATERS - sets.length} more` : "Show the gap"}</button>
        </div>
        <p style={{ fontSize: 12, color: T, lineHeight: 1.6, marginTop: 14 }}>The minimum protects your raters. With fewer than {MIN_RATERS}, an average can be traced back to a person.</p>
      </ToolBody>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="360 Feedback" subtitle={`${s.leader}: self against team`} onBack={onBack} link="360" />
      <ToolBody>
        <ResultActions title={`360 Feedback: ${s.leader}`} text={s.report} file={`ailt-360-${slug(s.leader)}`} />
        <Card style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: L, marginBottom: 16, fontFamily: "'Cormorant Garamond',serif" }}>Self and team, {sets.length} raters</div>
          {F360_DIMS.map((dim) => {
            const data = F360_ITEMS[dim];
            const self = pctSelf(dim), team = pctTeam(dim), gap = self - team;
            return (
              <div key={dim} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: L }}>{data.title}</span>
                  <span style={{ fontSize: 11, color: Math.abs(gap) >= 15 ? "#f87171" : T, fontWeight: 600, whiteSpace: "nowrap" }}>{gap > 0 ? "+" : ""}{gap} pts</span>
                </div>
                {[["Self", self, data.color + "70"], ["Team", team, data.color]].map(([name, v, col]) => (
                  <div key={name} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 10, color: T, width: 34 }}>{name}</span>
                    <div style={{ flex: 1, height: 8, background: D3, borderRadius: 4, overflow: "hidden" }}><div style={{ height: "100%", width: `${v}%`, background: col, borderRadius: 4 }} /></div>
                    <span style={{ fontSize: 11, color: L, width: 34, textAlign: "right" }}>{v}%</span>
                  </div>
                ))}
              </div>
            );
          })}
        </Card>
        <Card><RenderMd text={s.report} /></Card>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
          <button style={BTN2} onClick={() => patch({ step: 2 })}>Add more responses</button>
          <button style={BTN2} onClick={() => { if (window.confirm("Clear this 360 and start a new one?")) patch({ step: 0, leader: "", self: {}, codes: [], report: "" }); }}>Start a new 360</button>
        </div>
      </ToolBody>
    </div>
  );
}

const TOOL_IDS = ["advisor", "assessment", "meeting", "scanner", "coach", "360"];
const LESSON_IDS = MODULES.flatMap(m => m.lessons.map(l => l.id));

function readRoute() {
  const h = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  if (!h) return { page: "home", lesson: null };
  const [a, b] = h.split("/");
  if (a === "course") return { page: "program", lesson: LESSON_IDS.includes(b) ? b : null };
  if (a === "tools" && TOOL_IDS.includes(b)) return { page: b, lesson: null };
  if (a === "privacy") return { page: "privacy", lesson: null };
  return { page: "home", lesson: null };
}

function toHash(page, lesson) {
  if (page === "home") return "";
  if (page === "program") return lesson ? `#/course/${lesson}` : "#/course";
  if (page === "privacy") return "#/privacy";
  return `#/tools/${page}`;
}

function WorkbookSignup({ onPrivacy }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const sending = status === "sending";
  const submit = async (e) => {
    e.preventDefault();
    if (!valid || sending) return;
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ email: email.trim(), request: "AILT in Practice Workbook", _subject: "Workbook request: AILT in Practice" }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch { setStatus("error"); }
  };
  if (status === "sent") return (
    <div>
      <div style={{ fontSize: 18, fontWeight: 700, color: G, fontFamily: "'Cormorant Garamond',serif", marginBottom: 6 }}>You are on the list</div>
      <div style={{ fontSize: 13, color: T, lineHeight: 1.7 }}>{WORKBOOK_READY ? "The workbook is ready now. You can open it below." : "The workbook goes to this address when it releases."}</div>
      {WORKBOOK_READY && <a href={WORKBOOK_PDF} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 14, background: `linear-gradient(135deg,${G},#a88a28)`, color: D, padding: "12px 24px", borderRadius: 10, fontSize: 13, fontWeight: 700, textDecoration: "none" }}>Open the workbook</a>}
    </div>
  );
  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" style={IS} />
      {status === "error" && <div style={{ fontSize: 12, color: "#f87171", padding: "8px 12px", background: "#f871711a", borderRadius: 6, border: "1px solid #f8717130" }}>Something went wrong. Please try again.</div>}
      <button type="submit" disabled={!valid || sending}
        style={{ background: valid && !sending ? `linear-gradient(135deg,${G},#a88a28)` : D3, color: valid && !sending ? D : T, border: "none", padding: "12px 24px", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: valid && !sending ? "pointer" : "not-allowed", alignSelf: "flex-start" }}>
        {sending ? "Sending..." : WORKBOOK_READY ? "Send me the workbook" : "Get it when it releases"}
      </button>
      <div style={{ fontSize: 11, color: T, lineHeight: 1.6 }}>Your email goes to Matthew through Formspree and is used only to send the workbook. <button type="button" onClick={onPrivacy} style={{ background: "none", border: "none", color: G, fontSize: 11, cursor: "pointer", padding: 0, textDecoration: "underline" }}>Privacy notice</button></div>
    </form>
  );
}

function CourseRequest({ teach, onPrivacy }) {
  const [f, setF] = useState({ name: "", email: "", org: "", note: "" });
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim());
  const valid = emailOk && (!teach || (f.name.trim() && f.org.trim()));
  const sending = status === "sending";
  const btn = { background: `linear-gradient(135deg,${G},#a88a28)`, color: D, padding: "12px 24px", borderRadius: 10, fontSize: 13, fontWeight: 700, textDecoration: "none", display: "inline-block" };
  const submit = async (e) => {
    e.preventDefault();
    if (!valid || sending) return;
    setStatus("sending");
    const body = teach
      ? { name: f.name.trim(), email: f.email.trim(), organization: f.org.trim(), message: f.note.trim(), request: "AILT course facilitator pack", _subject: "Facilitator pack request: AILT course" }
      : { email: f.email.trim(), request: "AILT course participant materials", _subject: "Course materials request: AILT course" };
    try {
      const res = await fetch(FORMSPREE, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(body) });
      setStatus(res.ok ? "sent" : "error");
    } catch { setStatus("error"); }
  };
  if (status === "sent") return teach ? (
    <div>
      <div style={{ fontSize: 18, fontWeight: 700, color: G, fontFamily: "'Cormorant Garamond',serif", marginBottom: 6 }}>Request received</div>
      <div style={{ fontSize: 13, color: T, lineHeight: 1.7 }}>Matthew reads every request and replies by email with the facilitator pack.</div>
    </div>
  ) : (
    <div>
      <div style={{ fontSize: 18, fontWeight: 700, color: G, fontFamily: "'Cormorant Garamond',serif", marginBottom: 6 }}>Both are ready</div>
      <div style={{ fontSize: 13, color: T, lineHeight: 1.7, marginBottom: 14 }}>Open them here. Print the workbook if you write by hand.</div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <a href={COURSE_OVERVIEW_PDF} target="_blank" rel="noopener noreferrer" style={btn}>Course overview</a>
        <a href={COURSE_WORKBOOK_PDF} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: "transparent", color: G, border: `1px solid ${G}40` }}>Course workbook</a>
      </div>
    </div>
  );
  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {teach && <input type="text" value={f.name} onChange={set("name")} placeholder="Your name" aria-label="Your name" style={IS} />}
      <input type="email" value={f.email} onChange={set("email")} placeholder="Email address" aria-label="Email address" style={IS} />
      {teach && <input type="text" value={f.org} onChange={set("org")} placeholder="Organization" aria-label="Organization" style={IS} />}
      {teach && <textarea value={f.note} onChange={set("note")} placeholder="Who you would teach, and how many people (optional)" aria-label="Who you would teach" rows={3} style={{ ...IS, resize: "vertical" }} />}
      {status === "error" && <div style={{ fontSize: 12, color: "#f87171", padding: "8px 12px", background: "#f871711a", borderRadius: 6, border: "1px solid #f8717130" }}>Something went wrong. Please try again.</div>}
      <button type="submit" disabled={!valid || sending}
        style={{ background: valid && !sending ? `linear-gradient(135deg,${G},#a88a28)` : D3, color: valid && !sending ? D : T, border: "none", padding: "12px 24px", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: valid && !sending ? "pointer" : "not-allowed", alignSelf: "flex-start" }}>
        {sending ? "Sending..." : teach ? "Request the facilitator pack" : "Send me the materials"}
      </button>
      <div style={{ fontSize: 11, color: T, lineHeight: 1.6 }}>Your details go to Matthew through Formspree and are used only for this request. <button type="button" onClick={onPrivacy} style={{ background: "none", border: "none", color: G, fontSize: 11, cursor: "pointer", padding: 0, textDecoration: "underline" }}>Privacy notice</button></div>
    </form>
  );
}

function PrivacyPage({ onBack }) {
  const [cleared, setCleared] = useState(false);
  const P = ({ children }) => <p style={{ fontSize: 15, color: T, lineHeight: 1.8, marginBottom: 16 }}>{children}</p>;
  const H = ({ children }) => <h3 style={{ fontSize: 18, fontWeight: 700, color: L, fontFamily: "'Cormorant Garamond',serif", margin: "24px 0 8px" }}>{children}</h3>;
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ToolHeader title="Privacy notice" subtitle="What this site keeps, and where" onBack={onBack} />
      <div style={{ flex: 1, overflow: "auto", padding: 24 }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <P>This site is run by Matthew Culwell. It has no accounts, no tracking pixels, and no advertising. This notice covers the places where your information can go.</P>
          <H>The contact form and the request forms</H>
          <P>When you send a message, your name, email address, and message are delivered to Matthew through Formspree, a form-handling service. They are used only to reply to you. They are not sold, shared for marketing, or added to a mailing list. Formspree keeps its own copy under its terms, and you can ask for your message to be deleted by writing through the same form.</P>
          <P>When you ask for the AILT in Practice workbook, your email address is delivered the same way and is used only to send you the workbook. It is not added to any other list.</P>
          <P>When you ask for the course materials or the facilitator pack, the details you enter are delivered the same way and are used only to answer that request.</P>
          <H>The tools and the course</H>
          <P>The six tools and the 12-week course run entirely in your browser. Advisor readings, assessment answers and saved results, meeting agendas, scanner answers, coaching threads, your own 360 ratings, and your course journal are stored in this browser's local storage on this device. Nothing you type into them is sent to this site or to any server. Clearing your browser data removes them.</P>
          <P>The 360 tool works without a server. A person rating a leader gets a short code that holds their 20 ratings and nothing else. They send that code to the leader themselves. The leader sees a team average only after at least three people have responded.</P>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "4px 0 8px" }}>
            <button style={BTN2} onClick={() => download("ailt-my-data.json", exportEverything(), "application/json")}>Download everything I have saved</button>
            <button style={BTN2} onClick={() => { if (window.confirm("Clear everything the six tools have saved on this device? Your course journal is not touched.")) { clearTools(); setCleared(true); } }}>Clear my tool data</button>
          </div>
          {cleared && <P>Tool data cleared from this device.</P>}
          <H>Third parties</H>
          <P>The site loads fonts from Google Fonts and is hosted on Vercel, both of which receive the ordinary technical information a browser sends when it requests a page, such as your IP address. The book link goes to Amazon, which has its own privacy policy. The course lectures are hosted on YouTube. Nothing is requested from YouTube until you tap a lecture to play it. Once you do, YouTube receives the same technical information and applies its own privacy policy.</P>
          <H>Questions</H>
          <P>Use the contact form. This notice was last updated in December 2026.</P>
        </div>
      </div>
    </div>
  );
}

export default function AILTSite() {
  const [route, setRoute] = useState(readRoute);
  const page = route.page;
  useEffect(() => {
    const h = () => setRoute(readRoute());
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);
  const setPage = (p, lesson) => {
    const next = toHash(p, lesson);
    if (window.location.hash === next || (!next && !window.location.hash)) { setRoute(readRoute()); return; }
    window.location.hash = next;
  };
  useEffect(() => {
    const names = { advisor: "Leadership Advisor", assessment: "Self-Assessment", meeting: "Meeting Architect", scanner: "AI Readiness Scanner", coach: "Leadership Coach", 360: "360 Feedback", program: "12-Week Course", privacy: "Privacy notice" };
    document.title = names[page] ? `${names[page]} | AILT` : "AILT - Leadership for the Age of Artificial Intelligence | Matthew Culwell";
  }, [page]);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [contact, setContact] = useState({ name: "", email: "", msg: "" });
  const [contactSent, setContactSent] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactError, setContactError] = useState("");

  const submitContact = async () => {
    if (!contact.name || !contact.email || !contact.msg) return;
    setContactLoading(true);
    setContactError("");
    try {
      const res = await fetch(FORMSPREE, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ name: contact.name, email: contact.email, message: contact.msg }),
      });
      if (res.ok) { setContactSent(true); } else { setContactError("Something went wrong. Please try again."); }
    } catch { setContactError("Could not connect. Please try again."); }
    setContactLoading(false);
  };

  const mainRef = useRef(null);
  useEffect(() => {
    const el = mainRef.current; if (!el) return;
    const h = () => setScrolled(el.scrollTop > 60);
    el.addEventListener("scroll", h); return () => el.removeEventListener("scroll", h);
  }, []);
  useEffect(() => { if (mainRef.current) mainRef.current.scrollTop = 0; }, [page]);
  const go = (id) => { if (page==="home") document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  const back = useCallback(() => { window.location.hash = ""; }, []);
  const W = (child) => <div className="ailt-full" style={{ background: D, color: L, fontFamily: "'Outfit',sans-serif", display: "flex", flexDirection: "column" }}>{child}</div>;

  if (page==="advisor")    return W(<AdvisorTool onBack={back} />);
  if (page==="assessment") return W(<AssessmentTool onBack={back} />);
  if (page==="meeting")    return W(<MeetingTool onBack={back} />);
  if (page==="scanner")    return W(<ScannerTool onBack={back} />);
  if (page==="coach")      return W(<CoachTool onBack={back} />);
  if (page==="360")        return W(<FeedbackTool onBack={back} />);
  if (page==="program")    return <Program onBack={back} initial={route.lesson} onLesson={id => { if (window.location.hash !== toHash("program", id)) window.history.pushState(null, "", toHash("program", id)); }} />;
  if (page==="privacy")    return W(<PrivacyPage onBack={back} />);

  return (
    <div className="ailt-page ailt-full" style={{ overflow: "hidden", background: D, color: L, fontFamily: "'Outfit',sans-serif" }}>
      <nav className={"ailt-nav" + (menu ? " menu-open" : "")} style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: (scrolled||menu)?D+"ee":"transparent", backdropFilter: (scrolled||menu)?"blur(20px)":"none", borderBottom: scrolled?`1px solid ${G}15`:"none", transition: "all 0.4s", padding: "0 40px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => { setMenu(false); setPage("home"); if(mainRef.current) mainRef.current.scrollTop=0; }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg,${G},#8b6914)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, color: D }}>A</div>
            <span style={{ fontSize: 15, fontWeight: 700, color: L }}>AILT</span>
          </div>
          <button className="ailt-burger" aria-label="Open menu" onClick={() => setMenu(m => !m)} style={{ display: "none", background: "none", border: `1px solid ${G}55`, color: L, borderRadius: 8, padding: "8px 12px", fontSize: 13, fontWeight: 600 }}>{menu ? "Close" : "Menu"}</button>
          <div className={"ailt-nav-links" + (menu ? " open" : "")} style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {["theory","evidence","book","tools","practice","course","about","contact"].flatMap(n => {
              const item = <button key={n} onClick={() => { setMenu(false); go(n); }} style={{ background: "none", border: "none", color: T, fontSize: 12, fontWeight: 600, padding: "8px 10px", cursor: "pointer", textTransform: "capitalize" }}>{n}</button>;
              // FrameLab is a companion tool on its own site, so it sits right after Tools and opens in a new tab.
              return n === "tools"
                ? [item, <a key="framelab" href={FRAMELAB_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)} style={{ color: T, fontSize: 12, fontWeight: 600, padding: "8px 10px", textDecoration: "none", whiteSpace: "nowrap" }}>FrameLab</a>]
                : [item];
            })}
            <button onClick={() => { setMenu(false); setPage("program"); }} style={{ background:`linear-gradient(135deg,${G},#a88a28)`, color: D, padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 700, border: "none", cursor: "pointer", marginLeft: 4 }}>Open the course</button>
            <a href="https://a.co/d/056JGgCx" target="_blank" rel="noopener noreferrer" style={{ background: "transparent", color: G, border: `1px solid ${G}40`, padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 700, textDecoration: "none" }}>Buy Book</a>
          </div>
        </div>
      </nav>

      <main ref={mainRef} className="ailt-full" style={{ overflowY: "auto", scrollBehavior: "smooth" }}>
        <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "80px 40px" }}>
          <div style={{ position: "absolute", top: "-20%", right: "-10%", width: 600, height: 600, background: `radial-gradient(circle,${G}08 0%,transparent 70%)`, pointerEvents: "none" }} />
          <div style={{ textAlign: "center", maxWidth: 800, position: "relative", zIndex: 1 }}>
            <FI><div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: G, textTransform: "uppercase", marginBottom: 16 }}>Adaptive Inclusive Leadership Theory</div></FI>
            <FI delay={0.15}><h1 className="ailt-hero-title" style={{ fontSize: 48, fontWeight: 300, color: L, fontFamily: "'Cormorant Garamond',serif", lineHeight: 1.15, marginBottom: 20 }}>Leadership for the<br /><span style={{ fontWeight: 700, fontStyle: "italic" }}>Age of Artificial Intelligence</span></h1></FI>
            <FI delay={0.3}><p style={{ fontSize: 17, color: T, lineHeight: 1.7, maxWidth: 600, margin: "0 auto 32px" }}>For executives, people leaders, and AI governance teams whose decisions now pass through algorithms. A theory, a book, six free tools, and a 12-week course that works from the book, page by page.</p></FI>
            <FI delay={0.45}><div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setPage("assessment")} style={{ background: `linear-gradient(135deg,${G},#a88a28)`, color: D, border: "none", padding: "14px 32px", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Take the free assessment</button>
              <a href="https://a.co/d/056JGgCx" target="_blank" rel="noopener noreferrer" style={{ background: "transparent", color: G, border: `1px solid ${G}40`, padding: "14px 32px", borderRadius: 10, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>Buy the book</a>
            </div></FI>
          </div>
        </section>

        <section style={{ background: D2, borderTop: `1px solid ${G}10`, borderBottom: `1px solid ${G}10`, padding: "36px 40px" }}>
          <div className="g4" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, textAlign: "center" }}>
            {[{n:"39948",s:"",l:"Participants in the meta-analysis AILT builds on"},{n:"105",s:"",l:"Independent samples"},{n:"5",s:"",l:"Testable propositions"},{n:"541",s:"",l:"Verified references"}].map((s,i)=>(
              <FI key={i} delay={i*0.1}>
                <div style={{ fontSize: 28, fontWeight: 700, color: G, fontFamily: "'Cormorant Garamond',serif" }}><AnimNum value={s.n} suffix={s.s} /></div>
                <div style={{ fontSize: 11, color: T, marginTop: 4 }}>{s.l}</div>
              </FI>
            ))}
          </div>
        </section>

        <section id="theory" style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto" }}>
          <SectionTitle tag="The Framework" title="Three Constructs, One Mediating Mechanism" sub="Adaptability and inclusivity are interdependent capacities with psychological safety as the bridge." />
          <div className="g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20 }}>
            {[
              {tag:"Construct 1",t:"Inclusive Adaptive Capacity",a:"IAC",c:"#2563eb",lv:"Organizational",d:"Responding to complex challenges by integrating diverse perspectives. In the AI age: ensuring diverse stakeholders govern AI systems."},
              {tag:"Construct 2",t:"Participatory Sensemaking",a:"PS",c:"#0d9488",lv:"Team",d:"Collective interpretation of ambiguity. When AI produces opaque recommendations, diverse teams must interpret outputs together."},
              {tag:"Construct 3",t:"Equity-Centered Flexibility",a:"ECF",c:"#dc2626",lv:"Cross-Level",d:"Adapting structures during change while advancing equity. Monitoring AI differential impacts and ensuring equitable access."},
              {tag:"Mediator",t:"Psychological Safety",a:"PSY",c:"#7c3aed",lv:"Foundation",d:"Shared belief the team is safe for risk-taking. Enables diverse voices and is reinforced when inclusive processes succeed."},
            ].map((c,i)=>(
              <FI key={i} delay={i*0.1}><Card>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, color: c.c, textTransform: "uppercase" }}>{c.tag}</div>
                  <div style={{ fontSize: 10, color: T, background: D3, padding: "3px 10px", borderRadius: 20 }}>{c.lv}</div>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: L, marginBottom: 4, fontFamily: "'Cormorant Garamond',serif" }}>{c.t} <span style={{ color: c.c, fontSize: 14 }}>({c.a})</span></h3>
                <p style={{ fontSize: 13, color: T, lineHeight: 1.7 }}>{c.d}</p>
              </Card></FI>
            ))}
          </div>
        </section>

        <section id="evidence" style={{ background: D2, padding: "100px 40px" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <SectionTitle tag="The Evidence" title="Built on Real Research" sub="Grounded in published meta-analyses and peer-reviewed research by other scholars." />
            <div className="g3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
              {[
                {c:"Li, Ling, & Zhu (2025)",s:"Asia Pacific J. of Management",st:"105 samples, N=39,948",f:"Inclusive leadership predicts performance, innovation, creativity, voice."},
                {c:"Frazier et al. (2017)",s:"Personnel Psychology",st:"136 samples, N>22,000",f:"Psychological safety meta-analysis confirming its role as enabler."},
                {c:"An et al. (2025)",s:"PNAS Nexus",st:"Large-scale experiment",f:"AI models systematically disadvantage Black male applicants."},
                {c:"Wang et al. (2014)",s:"J. of Applied Psychology",st:"42 samples",f:"Shared leadership predicts team effectiveness."},
                {c:"Kalinoski et al. (2013)",s:"J. of Organizational Behavior",st:"65 studies",f:"Active learning outperforms passive diversity training."},
                {c:"Harter et al. (2002)",s:"J. of Applied Psychology",st:"7,939 units",f:"Engagement predicts profitability and customer satisfaction."},
              ].map((e,i)=>(
                <FI key={i} delay={i*0.08}><Card style={{ height: "100%" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: G, marginBottom: 2 }}>{e.c}</div>
                  <div style={{ fontSize: 10, color: T, marginBottom: 8 }}>{e.s} • {e.st}</div>
                  <p style={{ fontSize: 12, color: T, lineHeight: 1.6 }}>{e.f}</p>
                </Card></FI>
              ))}
            </div>
          </div>
        </section>

        <section id="book" style={{ padding: "100px 40px" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <SectionTitle tag="The Book" title="Leadership for the Age of Artificial Intelligence" sub="73,000 words of theory, evidence, case studies, and practical application." />
            <div className="g2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }}>
              <FI><div style={{ background: `linear-gradient(135deg,${D2},${D3})`, border: `1px solid ${G}20`, borderRadius: 16, padding: 40, textAlign: "center" }}>
                <a href="https://a.co/d/056JGgCx" target="_blank" rel="noopener noreferrer" style={{ display: "block", maxWidth: 280, margin: "0 auto 24px" }}>
                  <img src="/book-cover.jpg" alt="Book cover: Leadership for the Age of Artificial Intelligence by Matthew Culwell" style={{ display: "block", width: "100%", height: "auto", borderRadius: 12, border: `1px solid ${G}30`, boxShadow: "0 24px 80px rgba(0,0,0,0.6)" }} />
                </a>
                <div style={{ fontSize: 22, fontWeight: 700, color: L, fontFamily: "'Cormorant Garamond',serif", marginBottom: 4 }}>Adaptive Inclusive<br />Leadership Theory</div>
                <div style={{ fontSize: 13, color: G, fontStyle: "italic" }}>by Matthew Culwell</div>
              </div></FI>
              <FI delay={0.15}><div>
                {["15 chapters with story-driven openings","Evidence from over 100,000 participants across the studies cited","10 For Your Organization application sections","AI governance cases: Amazon, iTutorGroup, Workday","52-item assessment + 541 verified references"].map((x,i)=>(
                  <div key={i} style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                    <span style={{ color: G, marginTop: 2 }}>→</span>
                    <span style={{ fontSize: 14, color: T, lineHeight: 1.6 }}>{x}</span>
                  </div>
                ))}
                <a href="https://a.co/d/056JGgCx" target="_blank" rel="noopener noreferrer"
                  style={{ display: "inline-block", marginTop: 16, background: `linear-gradient(135deg,${G},#a88a28)`, color: D, border: "none", padding: "12px 28px", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", textDecoration: "none" }}>
                  Get the Book on Amazon →
                </a>
              </div></FI>
            </div>
          </div>
        </section>

        <section id="tools" style={{ background: D2, padding: "100px 40px" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <SectionTitle tag="Free Tools" title="Tools Built from the Book" sub="Six tools built from the book for leaders, consultants, and organizations navigating AI-driven transformation, plus one companion tool." />
            <div className="g3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
              {TOOLS.map((t,i)=>{
                const El = "a";
                const linkProps = t.href ? { href: t.href, target: "_blank", rel: "noopener noreferrer" } : { href: `#/tools/${t.id}` };
                return (
                <FI key={i} delay={i*0.08}>
                  <El {...linkProps} style={{ display: "block", background: D3, border: `1px solid ${G}15`, borderRadius: 12, padding: 24, cursor: "pointer", textAlign: "left", width: "100%", boxSizing: "border-box", transition: "all 0.25s", position: "relative", overflow: "hidden", textDecoration: "none", fontFamily: "inherit" }}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor=G;e.currentTarget.style.transform="translateY(-2px)";}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor=G+"15";e.currentTarget.style.transform="none";}}>
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${G},#a88a28)`, opacity: 0.5 }} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                      <ToolArt name={t.id} />
                      <span style={{ fontSize: 9, fontWeight: 700, color: G, background: G+"15", padding: "3px 8px", borderRadius: 4, letterSpacing: 0.5, textTransform: "uppercase" }}>{t.tag}</span>
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: L, marginBottom: 3 }}>{t.title}</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: G, letterSpacing: 0.3, marginBottom: 8 }}>{t.does}</div>
                    <div style={{ fontSize: 12, color: T, lineHeight: 1.6 }}>{t.desc}</div>
                    <div style={{ marginTop: 12, fontSize: 11, fontWeight: 600, color: G }}>{t.href ? "Open" : "Open the tool"} →</div>
                  </El>
                </FI>
                );
              })}
            </div>
          </div>
        </section>

        <section id="practice" style={{ padding: "100px 40px", borderBottom: `1px solid ${G}10` }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <SectionTitle tag="New Applied Work" title="AILT in Practice" sub="Applied work that extends the book into daily practice. Unlike the six tools above, nothing here is drawn from the book text." />
            <div style={{ maxWidth: 600, margin: "0 auto" }}>
              <FI><Card>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, color: G, textTransform: "uppercase" }}>Workbook</div>
                  <div style={{ fontSize: 10, color: T, border: `1px solid ${G}40`, padding: "3px 10px", borderRadius: 20 }}>Applied work</div>
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: L, marginBottom: 8, fontFamily: "'Cormorant Garamond',serif" }}>AILT in Practice Workbook</h3>
                <p style={{ fontSize: 14, color: T, lineHeight: 1.7, marginBottom: 20 }}>See It, Own It, Solve It, Share It. A working process for the floor, with steps, goals, and real cases.</p>
                <WorkbookSignup onPrivacy={() => setPage("privacy")} />
              </Card></FI>
            </div>
          </div>
        </section>

        <section id="course" style={{ padding: "100px 40px" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <SectionTitle tag="12-Week Course" title="Read the Book. Write from It." sub="Twelve weeks through Adaptive Inclusive Leadership Theory. Each week uses the chapter titles from the book. A week counts only when the journal cites the page and uses the passage." />
            <div className="g3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
              {MODULES.map(m => ({ n: m.id, t: m.title, w: m.weeks.replace("\u2013", "-"), d: m.summary, first: m.lessons[0].id })).map((m,i)=>(
                <FI key={i} delay={i*0.08}>
                  <button onClick={() => setPage("program", m.first)} style={{ background: "transparent", border: "none", padding: 0, width: "100%", textAlign: "left", color: "inherit", cursor: "pointer" }}>
                    <Card style={{ height: "100%", position: "relative", overflow: "hidden" }}>
                      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,${G},#a88a28)` }} />
                      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, color: G, textTransform: "uppercase", marginBottom: 4 }}>Module {m.n}</div>
                      <div style={{ fontSize: 10, color: T, marginBottom: 10 }}>Weeks {m.w}</div>
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: L, marginBottom: 8 }}>{m.t}</h3>
                      <p style={{ fontSize: 12, color: T, lineHeight: 1.6 }}>{m.d}</p>
                      <div style={{ marginTop: 14, fontSize: 12, fontWeight: 700, color: G }}>Open module →</div>
                    </Card>
                  </button>
                </FI>
              ))}
            </div>
            <FI delay={0.5}><div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 40 }}>
              <button onClick={() => setPage("program")} style={{ background: `linear-gradient(135deg,${G},#a88a28)`, color: D, border: "none", padding: "14px 32px", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Start the 12-week course</button>
              <button onClick={() => go("contact")} style={{ background: "transparent", color: G, border: `1px solid ${G}40`, padding: "14px 32px", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Inquire About Enrollment</button>
            </div></FI>
            <div id="course-materials" className="g2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 56 }}>
              <FI><Card style={{ height: "100%" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, color: G, textTransform: "uppercase" }}>For participants</div>
                  <div style={{ fontSize: 10, color: T, border: `1px solid ${G}40`, padding: "3px 10px", borderRadius: 20 }}>Free</div>
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: L, marginBottom: 8, fontFamily: "'Cormorant Garamond',serif" }}>Course Overview and Workbook</h3>
                <p style={{ fontSize: 14, color: T, lineHeight: 1.7, marginBottom: 20 }}>A short overview of the twelve weeks, and a printable workbook with the reading, worksheets and a journal page for every week. You still need your own copy of the book.</p>
                <CourseRequest onPrivacy={() => setPage("privacy")} />
              </Card></FI>
              <FI delay={0.08}><Card style={{ height: "100%" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, color: G, textTransform: "uppercase" }}>For facilitators</div>
                  <div style={{ fontSize: 10, color: T, border: `1px solid ${G}40`, padding: "3px 10px", borderRadius: 20 }}>By request</div>
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: L, marginBottom: 8, fontFamily: "'Cormorant Garamond',serif" }}>Teach This Course</h3>
                <p style={{ fontSize: 14, color: T, lineHeight: 1.7, marginBottom: 20 }}>Six module decks with speaker notes, a facilitator guide, case cards and activities, and the rubrics. The pack holds the answers, so it is sent by request and not posted here.</p>
                <CourseRequest teach onPrivacy={() => setPage("privacy")} />
              </Card></FI>
            </div>
          </div>
        </section>

        <section style={{ background: D2, padding: "80px 40px" }}>
          <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
            <FI><Card style={{ padding: 40 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: G, textTransform: "uppercase", marginBottom: 12 }}>Academic Research</div>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: L, fontFamily: "'Cormorant Garamond',serif", marginBottom: 8 }}>AILT: An Integrative Framework for Leading Through Algorithmic Transformation</h3>
              <p style={{ fontSize: 13, color: T, lineHeight: 1.7, marginBottom: 16 }}>Conceptual paper with five testable propositions grounded in meta-analytic evidence from 105 samples (N = 39,948).</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                {["55 references","7,287 words","5 propositions","Research agenda"].map((t,i)=>(
                  <span key={i} style={{ fontSize: 11, color: G, background: G+"15", padding: "4px 12px", borderRadius: 20, fontWeight: 600 }}>{t}</span>
                ))}
              </div>
            </Card></FI>
          </div>
        </section>

        <section id="about" style={{ padding: "100px 40px" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <SectionTitle tag="About" title="Matthew Culwell" />
            <FI><Card style={{ padding: 32 }}>
              <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 28, alignItems: "start" }}>
              <img src="/matthew-culwell.jpg" alt="Matthew Culwell" style={{ width: "100%", height: "auto", borderRadius: 14, border: `1px solid ${G}30`, boxShadow: "0 16px 48px rgba(0,0,0,0.5)" }} />
              <div>
              <p style={{ fontSize: 15, color: T, lineHeight: 1.8, marginBottom: 16 }}>Matthew Culwell is the creator of Adaptive Inclusive Leadership Theory. He is a doctoral candidate in Strategic Leadership at Liberty University, where his research focuses on the intersection of leadership, artificial intelligence, and organizational equity.</p>
              <p style={{ fontSize: 15, color: T, lineHeight: 1.8, marginBottom: 16 }}>An enrolled Chickasaw citizen, Matthew brings a perspective shaped by both Indigenous community values and modern organizational leadership. AILT emerged from the observation that existing theories treat adaptability and inclusivity as separate capabilities, a gap that becomes critical when algorithms make decisions once exclusively human.</p>
              <p style={{ fontSize: 15, color: T, lineHeight: 1.8 }}>The framework integrates these capacities with five testable propositions, grounded in Li, Ling, and Zhu's published meta-analysis of 105 samples (N = 39,948) and in evidence from over 100,000 participants across the studies cited.</p>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 18, color: G, fontWeight: 700, fontSize: 13, textDecoration: "none", border: `1px solid ${G}40`, padding: "8px 14px", borderRadius: 8 }}>Matthew Culwell on LinkedIn</a>
              </div>
              </div>
            </Card></FI>
          </div>
        </section>

        <section id="contact" style={{ background: D2, padding: "100px 40px" }}>
          <div style={{ maxWidth: 600, margin: "0 auto" }}>
            <SectionTitle tag="Connect" title="Get in Touch" sub="Book, course, consulting, or speaking." />
            <FI><Card>
              {contactSent ? (
                <div style={{ textAlign: "center", padding: "40px 20px" }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>✓</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: G, fontFamily: "'Cormorant Garamond',serif", marginBottom: 8 }}>Message Sent</div>
                  <div style={{ fontSize: 14, color: T }}>Thank you for reaching out. Matthew will be in touch shortly.</div>
                  <button onClick={() => { setContactSent(false); setContact({name:"",email:"",msg:""}); setContactError(""); }} style={{ marginTop: 20, padding: "10px 20px", background: D3, border: `1px solid ${D3}`, borderRadius: 8, color: T, cursor: "pointer", fontSize: 13 }}>Send Another</button>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <input value={contact.name} onChange={e=>setContact(f=>({...f,name:e.target.value}))} placeholder="Your name" style={IS} />
                  <input value={contact.email} onChange={e=>setContact(f=>({...f,email:e.target.value}))} placeholder="Email address" style={IS} />
                  <textarea value={contact.msg} onChange={e=>setContact(f=>({...f,msg:e.target.value}))} placeholder="How can I help?" rows={5} style={{ ...IS, resize: "none" }} />
                  {contactError && <div style={{ fontSize: 12, color: "#f87171", padding: "8px 12px", background: "#f871711a", borderRadius: 6, border: "1px solid #f8717130" }}>{contactError}</div>}
                  <button onClick={submitContact} disabled={!contact.name||!contact.email||!contact.msg||contactLoading}
                    style={{ background: contact.name&&contact.email&&contact.msg&&!contactLoading?`linear-gradient(135deg,${G},#a88a28)`:D3, color: contact.name&&contact.email&&contact.msg&&!contactLoading?D:T, border: "none", padding: "14px 28px", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: contact.name&&contact.email&&contact.msg&&!contactLoading?"pointer":"not-allowed", alignSelf: "flex-start" }}>
                    {contactLoading ? "Sending..." : "Send Message"}
                  </button>
                  <div style={{ fontSize: 11, color: T, lineHeight: 1.6 }}>Your name, email, and message go to Matthew through Formspree and are used only to reply to you. <button onClick={() => setPage("privacy")} style={{ background: "none", border: "none", color: G, fontSize: 11, cursor: "pointer", padding: 0, textDecoration: "underline" }}>Privacy notice</button></div>
                </div>
              )}
            </Card></FI>
          </div>
        </section>

        <footer className="ailt-footer" style={{ borderTop: `1px solid ${G}10`, padding: "24px 40px" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 28, height: 28, borderRadius: 7, background: `linear-gradient(135deg,${G},#8b6914)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: D }}>A</div>
              <span style={{ fontSize: 12, color: T }}>Adaptive Inclusive Leadership Theory</span>
            </div>
            <div style={{ fontSize: 11, color: "#3a4252", display: "flex", gap: 14, alignItems: "center" }}>
              <span>© 2026 Matthew Culwell. All rights reserved.</span>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" style={{ color: T, fontSize: 11, textDecoration: "none" }}>LinkedIn</a>
              <button onClick={() => setPage("privacy")} style={{ background: "none", border: "none", color: T, fontSize: 11, cursor: "pointer", padding: 0 }}>Privacy</button>
            </div>
          </div>
        </footer>
      </main>

      <style>{`
        @keyframes ailt-pulse{0%,100%{opacity:.3;transform:scale(.8)}50%{opacity:1;transform:scale(1.2)}}
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:${G}20;border-radius:3px}
        input::placeholder,textarea::placeholder{color:#3a4252}
        ::selection{background:${G}30;color:${L}}
        select option{background:#0c1018}
        /* The top bar holds nine links and two buttons. Below 980px they no longer fit on one row, so the bar switches to the Menu button there. */
        @media (max-width: 980px) {
          .ailt-burger { display: inline-flex !important; align-items: center; }
          .ailt-nav.menu-open { background: #07090d !important; }
          .ailt-nav-links { display: none !important; }
          .ailt-nav-links.open {
            display: flex !important;
            flex-direction: column;
            align-items: stretch !important;
            position: absolute;
            top: 64px; left: 0; right: 0;
            background: #07090d;
            padding: 8px 32px 16px;
            border-bottom: 1px solid #c8a43433;
          }
          .ailt-nav-links.open button, .ailt-nav-links.open a { text-align: left; padding: 12px 8px !important; font-size: 15px !important; margin: 0 !important; }
        }
        @media (max-width: 860px) {
          .ailt-nav { padding: 0 16px !important; }
          .ailt-nav-links.open { padding: 8px 16px 16px; }
          .ailt-page section, .ailt-page footer { padding-left: 20px !important; padding-right: 20px !important; }
          .g2, .g3, .g4 { grid-template-columns: 1fr !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .about-grid img { max-width: 220px; }
          .ailt-hero-title { font-size: 36px !important; }
          .ailt-footer > div { flex-direction: column !important; gap: 10px; text-align: center; }
        }
        @media (min-width: 861px) and (max-width: 1100px) {
          .g3, .g4 { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  );
}

