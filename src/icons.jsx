// AILT illustration set. Drawn for this site. One stroke weight, gold on dark.
// ToolArt: 48 grid, for the tool cards. Glyph: 24 grid, for modes and presets.

const GOLD = "#c8a434";
const SOFT = "#9ca3b4";

const base = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };

const ART = {
  // A compass: get your bearings on a situation.
  advisor: (
    <>
      <circle cx="24" cy="24" r="19" stroke={SOFT} strokeOpacity="0.45" strokeDasharray="1.5 4" />
      <circle cx="24" cy="24" r="14" stroke={GOLD} />
      <path d="M24 7v3M24 38v3M7 24h3M38 24h3" stroke={GOLD} />
      <path d="M24 13l4 11-4 11-4-11z" stroke={GOLD} />
      <path d="M24 13l4 11h-8z" fill={GOLD} fillOpacity="0.85" stroke="none" />
      <circle cx="24" cy="24" r="1.4" fill="#07090d" stroke={GOLD} />
    </>
  ),
  // Four bars for the four dimensions, against a target line.
  assessment: (
    <>
      <path d="M7 41h34" stroke={SOFT} strokeOpacity="0.6" />
      <path d="M7 15h34" stroke={SOFT} strokeOpacity="0.45" strokeDasharray="2 3.5" />
      <rect x="9.5" y="26" width="5.5" height="15" rx="1" stroke={GOLD} />
      <rect x="17.8" y="19" width="5.5" height="22" rx="1" stroke={GOLD} />
      <rect x="26.1" y="30" width="5.5" height="11" rx="1" stroke={GOLD} />
      <rect x="34.4" y="11" width="5.5" height="30" rx="1" stroke={GOLD} fill={GOLD} fillOpacity="0.22" />
    </>
  ),
  // A table with every seat drawn, one voice marked.
  meeting: (
    <>
      <ellipse cx="24" cy="24" rx="12.5" ry="7.5" stroke={GOLD} />
      <path d="M18 22.5h12M18 25.5h7" stroke={SOFT} strokeOpacity="0.6" />
      <circle cx="24" cy="9.5" r="2.6" stroke={SOFT} strokeOpacity="0.7" />
      <circle cx="39.5" cy="17" r="2.6" stroke={SOFT} strokeOpacity="0.7" />
      <circle cx="39.5" cy="31" r="2.6" stroke={SOFT} strokeOpacity="0.7" />
      <circle cx="24" cy="38.5" r="2.6" fill={GOLD} stroke={GOLD} />
      <circle cx="8.5" cy="31" r="2.6" stroke={SOFT} strokeOpacity="0.7" />
      <circle cx="8.5" cy="17" r="2.6" stroke={SOFT} strokeOpacity="0.7" />
    </>
  ),
  // A chip under a magnifier, with a check.
  scanner: (
    <>
      <rect x="9" y="9" width="20" height="20" rx="3" stroke={SOFT} strokeOpacity="0.65" />
      <path d="M14 9V5.5M19 9V5.5M24 9V5.5M9 14H5.5M9 19H5.5M9 24H5.5" stroke={SOFT} strokeOpacity="0.65" />
      <circle cx="28" cy="28" r="9.5" stroke={GOLD} fill="#151b26" />
      <path d="M35 35l7 7" stroke={GOLD} strokeWidth="2.2" />
      <path d="M23.5 28.2l3.2 3.2 5.3-6.2" stroke={GOLD} />
    </>
  ),
  // Two voices. The question comes first.
  coach: (
    <>
      <path d="M20 17h17a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-2v5l-6.5-5H20a3 3 0 0 1-3-3V20a3 3 0 0 1 3-3z" stroke={SOFT} strokeOpacity="0.6" />
      <path d="M10 7h17a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H18.5L12 28v-5h-2a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3z" stroke={GOLD} fill="#151b26" />
      <path d="M15.6 12.6a3 3 0 1 1 4.4 2.6c-.9.5-1.5 1-1.5 2" stroke={GOLD} />
      <circle cx="18.5" cy="19.6" r="0.5" fill={GOLD} stroke={GOLD} />
    </>
  ),
  // One leader, a ring of raters looking in.
  360: (
    <>
      <circle cx="24" cy="24" r="16" stroke={SOFT} strokeOpacity="0.5" strokeDasharray="2 4" />
      <circle cx="24" cy="24" r="5" stroke={GOLD} fill={GOLD} fillOpacity="0.22" />
      <path d="M24 12.5v4.5M34.9 20.5l-4.3 1.4M30.8 33.3l-2.7-3.7M17.2 33.3l2.7-3.7M13.1 20.5l4.3 1.4" stroke={GOLD} strokeOpacity="0.7" />
      <circle cx="24" cy="8" r="2.7" stroke={GOLD} fill="#151b26" />
      <circle cx="39.2" cy="19.1" r="2.7" stroke={GOLD} fill="#151b26" />
      <circle cx="33.4" cy="36.9" r="2.7" stroke={GOLD} fill="#151b26" />
      <circle cx="14.6" cy="36.9" r="2.7" stroke={GOLD} fill="#151b26" />
      <circle cx="8.8" cy="19.1" r="2.7" stroke={GOLD} fill="#151b26" />
    </>
  ),
  // Stacked frames, with an arrow out to its own site.
  framelab: (
    <>
      <rect x="15" y="7" width="24" height="24" rx="2.5" stroke={SOFT} strokeOpacity="0.45" />
      <rect x="11" y="12" width="24" height="24" rx="2.5" stroke={SOFT} strokeOpacity="0.7" fill="#151b26" />
      <rect x="7" y="17" width="24" height="24" rx="2.5" stroke={GOLD} fill="#151b26" />
      <path d="M12 24h14M12 29h9M12 34h11" stroke={GOLD} strokeOpacity="0.75" />
      <path d="M35.5 12.5l5-5M36.5 7.5h4v4" stroke={GOLD} />
    </>
  ),
};

export function ToolArt({ name, size = 44 }) {
  const art = ART[name];
  if (!art) return null;
  return (
    <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: size + 16, height: size + 16, borderRadius: 12, border: `1px solid ${GOLD}26`, background: "#0c1018", flexShrink: 0 }}>
      <svg width={size} height={size} viewBox="0 0 48 48" strokeWidth="1.5" {...base}>{art}</svg>
    </span>
  );
}

const GLYPHS = {
  eye: <><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.6" /></>,
  bolt: <path d="M13 3L5 13.5h6L10 21l8-10.5h-6z" />,
  route: <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" fill="currentColor" /></>,
  bars: <><path d="M4 20h16" /><path d="M7 20v-6M11 20V8M15 20v-9M19 20V5" /></>,
  person: <><circle cx="9" cy="8" r="3.5" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M16 11l2 2 3.5-3.5" /></>,
  cycle: <><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5" /><path d="M20 4v4.5h-4.5" /><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5" /><path d="M4 20v-4.5h4.5" /></>,
  building: <><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4" /></>,
  merge: <><path d="M6 4v5a6 6 0 0 0 6 6v5" /><path d="M18 4v5a6 6 0 0 1-6 6" /></>,
};

export function Glyph({ name, size = 18, color = GOLD }) {
  const g = GLYPHS[name];
  if (!g) return null;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" stroke={color} strokeWidth="1.6" style={{ color, flexShrink: 0, display: "block" }} {...base}>{g}</svg>
  );
}

export function Dot({ color = GOLD, size = 8 }) {
  return <span aria-hidden="true" style={{ display: "inline-block", width: size, height: size, borderRadius: "50%", background: color, flexShrink: 0 }} />;
}
