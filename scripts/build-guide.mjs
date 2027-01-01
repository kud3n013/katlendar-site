// Builds the guide: guide/*.md -> public/guide/<page>/index.html.
// No dependencies; run with `node scripts/build-guide.mjs`.
//
// The app links to /guide/<page>/#<heading>. Those pages and headings must
// never go away, so REQUIRED below lists them and the build fails if one is
// missing. The heading anchor is made by slug(), which matches the app's
// `guide::slug`.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { slug, esc, inline as inl, parse as prs } from "./markdown.mjs";
import { header, footer, foldScript, searchScript } from "./shell.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "guide");
const out = join(root, "public", "guide");

// The sidebar, in order. Every page in guide/ must be listed here.
const NAV = [
  ["Get started", ["index", "install", "window-tour", "first-steps"]],
  ["Calendar", ["views", "events", "blocks", "calendars", "places"]],
  ["Tasks", ["tasks", "quick-add", "tags"]],
  ["Planning", ["frames", "planner", "focus-timer", "notifications"]],
  ["Accounts", ["accounts", "google-calendar", "microsoft-365", "caldav", "proton", "todoist", "clickup", "github", "obsidian", "subscriptions"]],
  ["Customise", ["settings-general", "appearance", "shortcuts"]],
  ["Reference", ["command-bar", "mcp", "privacy", "glossary"]],
];

// Pages and headings the app links to (src/guide.rs). Settings rows link to
// the heading named like the row, so each row label is listed here.
const REQUIRED = {
  blocks: ["Task, event or frame"],
  frames: ["Plan into frames", "When no frame fits", "When today's frames are full", "Frame time goes first to", "Chosen tags", "Tasks it takes", "Keep other tasks out"],
  planner: ["Split long tasks", "Schedule tasks with no due date", "Buffer time", "Tasks in buffers", "Flexible tasks"],
  "focus-timer": ["Use the focus timer", "Start by itself", "Work for", "Break for", "Focus timer notifications"],
  notifications: ["Show names", "Time for day reminders", "Snooze length", "Test notification", "Reminders set on events", "Due tasks", "Overdue tasks"],
  "quick-add": ["Preset", "Understand plain dates and times", "Numeric dates", "Tag", "List", "Priority", "Date", "Time", "Duration", "Abbreviations", "Try it"],
  tasks: ["Default task list", "Earliest start", "Subtasks"],
  tags: ["Block colours", "Tags", "Colours", "Colour priority"],
  calendars: ["Default calendar"],
  accounts: [],
  "google-calendar": ["Use your own app registration"],
  "microsoft-365": ["Use your own app registration"],
  github: [],
  obsidian: ["Notes as tasks", "Checkboxes as tasks", "Task tag", "Note for new tasks"],
  places: ["Open places in", "Find places with", "Photon server", "Google API key"],
  shortcuts: [],
  "settings-general": ["Move task due date", "Automatically assign due dates", "Default block length", "Time format", "First day of the week", "Initial calendar view", "Time grid start", "Time grid end", "Time display resolution", "Time dragging resolution", "Limit events per day", "Undo grace period", "Show weekends", "Dim past events", "Show completed tasks", "Show scheduled tasks in the list", "Due dates on the calendar", "Close to tray", "Start at login"],
  appearance: ["Theme", "Task panel position", "Font", "Size", "Main colour", "Animations"],
  privacy: ["Check for updates"],
  mcp: ["Agent", "Local HTTP API", "Serve the local HTTP API", "Port", "Token"],
};

function href(target) {
  if (/^[a-z]+:/i.test(target) || target.startsWith("/")) return target;
  if (target.startsWith("#")) return target;
  const [page, anchor] = target.split("#");
  const base = page === "index" || page === "" ? "/guide/" : `/guide/${page}/`;
  return anchor ? `${base}#${anchor}` : base;
}

export { slug };

const inline = (t) => inl(t, href);
const parse = (md) => prs(md, href);

const css = ["public/site.css", "scripts/guide.css"].map((f) => readFileSync(join(root, f), "utf8")).join("");

// A picture's width and height, out of its WebP header.
function sizeOf(file) {
  const b = readFileSync(file);
  switch (b.toString("latin1", 12, 16)) {
    case "VP8 ": return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    case "VP8L": { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
    case "VP8X": return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
    default: throw new Error(`${file} is not a WebP picture`);
  }
}

// Gives each picture its size, so the page does not jump when it arrives.
// Where there is a <name>-dark.webp beside it, dark mode shows that one.
function pictures(html) {
  let first = true;
  return html.replace(/<img src="\/guide\/img\/([^"]+)\.webp"([^>]*)>/g, (_, name, rest) => {
    const [w, h] = sizeOf(join(out, "img", `${name}.webp`));
    if (first) rest = rest.replace(' loading="lazy"', "");
    first = false;
    const img = `<img src="/guide/img/${name}.webp" width="${w}" height="${h}"${rest}>`;
    if (!existsSync(join(out, "img", `${name}-dark.webp`))) return img;
    return `<picture><source media="(prefers-color-scheme: dark)" srcset="/guide/img/${name}-dark.webp">${img}</picture>`;
  });
}

function layout(page, all) {
  const { name, fm, html, headings } = page;
  const flat = NAV.flatMap(([, ps]) => ps);
  const idx = flat.indexOf(name);
  const prev = all[flat[idx - 1]];
  const next = all[flat[idx + 1]];
  const nav = NAV.map(([group, ps]) => `<div class="group"><h2>${group}</h2><ul>${ps.map((p) => `<li><a href="${href(p)}"${p === name ? ' aria-current="page"' : ""}>${esc(all[p].fm.title)}</a></li>`).join("")}</ul></div>`).join("");
  const toc = headings.filter((h) => h.level === 2);
  const title = name === "index" ? "Katlendar guide" : `${fm.title} · Katlendar guide`;
  const description = esc(fm.description ?? "");
  const address = `https://katlendar.date${href(name)}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${address}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Katlendar">
<meta property="og:url" content="${address}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="https://katlendar.date/img/share.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="/img/icon.png">
<style>${css}</style>
</head>
<body>
${header({ current: "guide", wide: true })}
<div class="shell">
  <div class="side">
    <details class="fold" open>
      <summary>Search and all guide pages</summary>
      <div class="search"><label for="q">Search the guide</label><input id="q" type="search" autocomplete="off"><ul id="results" hidden></ul></div>
      <nav aria-label="Guide pages">${nav}</nav>
    </details>
    ${foldScript}
  </div>
  <main id="main" tabindex="-1">
    <article>
      <h1>${esc(fm.title)}</h1>
      ${fm.description && name !== "index" ? `<p class="lede">${inline(fm.description)}</p>` : ""}
      ${pictures(html)}
    </article>
    <nav class="pager" aria-label="Previous and next page">${prev ? `<a class="prev" href="${href(prev.name)}"><span>Previous</span>${esc(prev.fm.title)}</a>` : ""}${next ? `<a class="next" href="${href(next.name)}"><span>Next</span>${esc(next.fm.title)}</a>` : ""}</nav>
    <p class="edit"><a href="https://github.com/kud3n013/katlendar-site/edit/main/guide/${name}.md">Improve this page on GitHub</a></p>
  </main>
  ${toc.length > 1 ? `<nav class="toc" aria-label="On this page"><h2>On this page</h2><ul>${toc.map((h) => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`).join("")}</ul></nav>` : ""}
</div>
${footer({ wide: true })}
${searchScript("/guide/search.json")}
</body>
</html>
`;
}

// Build.
const files = readdirSync(src).filter((f) => f.endsWith(".md"));
const pages = {};
for (const f of files) {
  const name = f.slice(0, -3);
  pages[name] = { name, ...parse(readFileSync(join(src, f), "utf8")) };
}
const errors = [];
const listed = NAV.flatMap(([, ps]) => ps);
for (const n of Object.keys(pages)) if (!listed.includes(n)) errors.push(`guide/${n}.md is not in NAV`);
for (const n of listed) if (!pages[n]) errors.push(`NAV lists ${n} but guide/${n}.md is missing`);
for (const [n, hs] of Object.entries(REQUIRED)) {
  if (!pages[n]) { errors.push(`the app links to /guide/${n}/ but guide/${n}.md is missing`); continue; }
  const ids = new Set(pages[n].headings.map((h) => h.id));
  for (const h of hs) if (!ids.has(slug(h))) errors.push(`the app links to /guide/${n}/#${slug(h)} but ${n}.md has no heading "${h}"`);
}
for (const p of Object.values(pages)) {
  for (const m of p.html.matchAll(/href="\/guide\/([^/"#]*)\/?(?:#([^"]*))?"/g)) {
    const [, n, a] = m;
    const target = pages[n || "index"];
    if (!target) errors.push(`${p.name}.md links to missing page ${n}`);
    else if (a && !target.headings.some((h) => h.id === a)) errors.push(`${p.name}.md links to missing heading ${n}#${a}`);
  }
  for (const m of p.html.matchAll(/src="\/guide\/img\/([^"]+)"/g)) if (!existsSync(join(out, "img", m[1]))) errors.push(`${p.name}.md uses missing image ${m[1]}`);
}
// the pages written by hand hold the same header and footer as the guide
for (const f of ["index.html", "404.html", "issues/new.html", "privacy/index.html", "terms/index.html"]) {
  const page = readFileSync(join(root, "public", f), "utf8");
  if (!page.includes(header())) errors.push(`public/${f} has another header than scripts/shell.mjs`);
  if (!page.includes(footer())) errors.push(`public/${f} has another footer than scripts/shell.mjs`);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

for (const d of readdirSync(out)) if (d !== "img") rmSync(join(out, d), { recursive: true, force: true });
const search = [];
for (const p of Object.values(pages)) {
  const dir = p.name === "index" ? out : join(out, p.name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), layout(p, pages));
  search.push({ t: p.fm.title, p: "", u: href(p.name) });
  for (const h of p.headings) search.push({ t: h.text, p: p.fm.title, u: `${href(p.name)}#${h.id}` });
}
writeFileSync(join(out, "search.json"), JSON.stringify(search));
console.log(`built ${Object.keys(pages).length} guide pages`);
