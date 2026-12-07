// One place for everything the six tools keep. It lives in this browser only.
import { useCallback, useEffect, useState } from "react";

const KEY = "ailt-tools-v1";
const COURSE_KEY = "ailt-program-v3";

function readAll() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
}

function writeTool(id, data) {
  try {
    const all = readAll();
    all[id] = data;
    all._v = 1;
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* Storage can be full or blocked. The tool still works for this visit. */
  }
}

/** State that survives a refresh. `patch` merges, `reset` returns to the starting value. */
export function useSaved(id, initial) {
  const [value, setValue] = useState(() => ({ ...initial, ...(readAll()[id] || {}) }));
  useEffect(() => { writeTool(id, value); }, [id, value]);
  const patch = useCallback((p) => setValue((s) => ({ ...s, ...(typeof p === "function" ? p(s) : p) })), []);
  const reset = useCallback(() => setValue(initial), [initial]);
  return [value, patch, reset];
}

export function nextSeed() {
  const all = readAll();
  const n = (all._seed || 0) + 1;
  try { localStorage.setItem(KEY, JSON.stringify({ ...all, _seed: n })); } catch { /* see above */ }
  return n;
}

export function hasSavedData() {
  const all = readAll();
  return Object.keys(all).some((k) => !k.startsWith("_"));
}

export function clearTools() {
  try { localStorage.removeItem(KEY); } catch { /* see above */ }
}

export function exportEverything() {
  let course = null;
  try { course = JSON.parse(localStorage.getItem(COURSE_KEY)); } catch { /* see above */ }
  return JSON.stringify({ exported: new Date().toISOString(), site: "www.ailt-leadership.com", tools: readAll(), course }, null, 2);
}

export function download(name, text, type = "text/plain") {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const t = document.createElement("textarea");
      t.value = text;
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      const ok = document.execCommand("copy");
      t.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Prints a result on its own clean page, in black on white. */
export function printText(title, md) {
  const body = md.split("\n").map((line) => {
    const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    if (!line.trim()) return "";
    if (line.startsWith("## ")) return `<h2>${bold(line.slice(3))}</h2>`;
    if (line.startsWith("### ")) return `<h3>${bold(line.slice(4))}</h3>`;
    if (line.startsWith("> ")) return `<blockquote>${bold(line.slice(2))}</blockquote>`;
    if (line.startsWith("- ")) return `<p class="li">&bull; ${bold(line.slice(2))}</p>`;
    return `<p>${bold(line)}</p>`;
  }).join("\n");
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>
    body{font-family:Georgia,serif;color:#111;max-width:700px;margin:32px auto;padding:0 24px;line-height:1.55;font-size:12.5pt}
    h1{font-size:20pt;margin:0 0 4px} h2{font-size:14pt;margin:22px 0 6px;border-bottom:1px solid #bbb;padding-bottom:3px}
    h3{font-size:12pt;margin:14px 0 4px} p{margin:0 0 7px} .li{padding-left:14px}
    blockquote{margin:8px 0;padding:6px 14px;border-left:3px solid #999;font-style:italic}
    .foot{margin-top:28px;font-size:9.5pt;color:#555;border-top:1px solid #bbb;padding-top:8px}
  </style></head><body><h1>${esc(title)}</h1>${body}
  <div class="foot">Adaptive Inclusive Leadership Theory, Matthew Culwell. www.ailt-leadership.com. Built from the book, not from a model.</div></body></html>`;
  const frame = document.createElement("iframe");
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
  document.body.appendChild(frame);
  frame.contentDocument.open();
  frame.contentDocument.write(html);
  frame.contentDocument.close();
  setTimeout(() => {
    try { frame.contentWindow.focus(); frame.contentWindow.print(); } catch { /* printing is unavailable here */ }
    setTimeout(() => frame.remove(), 60000);
  }, 150);
}
