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

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "guide");
const out = join(root, "public", "guide");

// The sidebar, in order. Every page in guide/ must be listed here.
const NAV = [
  ["Get started", ["index", "install", "window-tour", "first-steps"]],
  ["Calendar", ["views", "events", "blocks", "calendars", "places"]],
  ["Tasks", ["tasks", "quick-add", "tags"]],
  ["Planning", ["frames", "planner"]],
  ["Accounts", ["accounts", "google-calendar", "microsoft-365", "caldav", "proton", "todoist", "subscriptions"]],
  ["Customise", ["settings-general", "appearance", "shortcuts"]],
  ["Reference", ["command-bar", "mcp", "privacy", "glossary"]],
];

// Pages and headings the app links to (src/guide.rs). Settings rows link to
// the heading named like the row, so each row label is listed here.
const REQUIRED = {
  blocks: ["Task, event or frame"],
  frames: ["Plan into frames", "When no frame fits", "When today's frames are full", "Frame time goes first to", "Chosen tags", "Tasks it takes", "Keep other tasks out"],
  planner: ["Split long tasks", "Schedule tasks with no due date", "Buffer time", "Tasks in buffers", "Flexible tasks"],
  "quick-add": ["Preset", "Understand plain dates and times", "Numeric dates", "Tag", "List", "Priority", "Date", "Time", "Duration", "Abbreviations", "Try it"],
  tasks: ["Default task list", "Earliest start", "Subtasks"],
  tags: ["Block colours", "Tags", "Colours", "Colour priority"],
  calendars: ["Default calendar"],
  accounts: [],
  "google-calendar": ["Use your own app registration"],
  "microsoft-365": ["Use your own app registration"],
  places: ["Open places in", "Find places with", "Photon server", "Google API key"],
  shortcuts: [],
  "settings-general": ["Move task due date", "Automatically assign due dates", "Default block length", "Time format", "First day of the week", "Initial calendar view", "Time grid start", "Time grid end", "Time display resolution", "Time dragging resolution", "Limit events per day", "Undo grace period", "Show weekends", "Dim past events", "Show completed tasks", "Show scheduled tasks in the list", "Due dates on the calendar", "Close to tray"],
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

const css = readFileSync(join(root, "scripts", "guide.css"), "utf8");

function layout(page, all) {
  const { name, fm, html, headings } = page;
  const flat = NAV.flatMap(([, ps]) => ps);
  const idx = flat.indexOf(name);
  const prev = all[flat[idx - 1]];
  const next = all[flat[idx + 1]];
  const nav = NAV.map(([group, ps]) => `<div class="group"><h4>${group}</h4><ul>${ps.map((p) => `<li><a href="${href(p)}"${p === name ? ' aria-current="page"' : ""}>${esc(all[p].fm.title)}</a></li>`).join("")}</ul></div>`).join("");
  const toc = headings.filter((h) => h.level === 2);
  const title = name === "index" ? "Katlendar guide" : `${fm.title} · Katlendar guide`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(fm.description ?? "")}">
<link rel="icon" href="/img/icon.png">
<link rel="canonical" href="https://katlendar.date${href(name)}">
<style>${css}</style>
</head>
<body>
<header class="top">
  <button class="menu" aria-label="Show pages" onclick="document.body.classList.toggle('nav-open')">☰</button>
  <a class="brand" href="/"><img src="/img/icon.png" alt="">Katlendar</a>
  <a class="section" href="/guide/">Guide</a>
  <div class="search"><input id="q" type="search" placeholder="Search the guide" autocomplete="off" aria-label="Search the guide"><ul id="results" hidden></ul></div>
  <a class="dl" href="/download">Download</a>
</header>
<div class="shell">
  <nav class="side" aria-label="Guide pages">${nav}</nav>
  <main>
    <article>
      <h1>${esc(fm.title)}</h1>
      ${fm.description && name !== "index" ? `<p class="lede">${inline(fm.description)}</p>` : ""}
      ${html}
    </article>
    <nav class="pager">${prev ? `<a class="prev" href="${href(prev.name)}"><span>Previous</span>${esc(prev.fm.title)}</a>` : "<span></span>"}${next ? `<a class="next" href="${href(next.name)}"><span>Next</span>${esc(next.fm.title)}</a>` : ""}</nav>
    <p class="edit"><a href="https://github.com/kud3n013/katlendar-site/edit/main/guide/${name}.md">Improve this page on GitHub</a></p>
  </main>
  <aside class="toc">${toc.length > 1 ? `<h4>On this page</h4><ul>${toc.map((h) => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`).join("")}</ul>` : ""}</aside>
</div>
<script>
(function () {
  var q = document.getElementById("q"), list = document.getElementById("results"), data;
  function show() {
    var t = q.value.trim().toLowerCase();
    if (!t) { list.hidden = true; return; }
    var go = function () {
      // a match in the name itself first, at its start before inside it, then a match in its page's name
      var rank = function (d) { var i = d.t.toLowerCase().indexOf(t); return i === 0 ? (d.p ? 1 : 0) : i > 0 ? 2 : 3; };
      var hits = data.filter(function (d) { return (d.t + " " + d.p).toLowerCase().indexOf(t) >= 0; })
        .map(function (d, i) { return [rank(d), i, d]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; })
        .map(function (x) { return x[2]; }).slice(0, 10);
      list.innerHTML = hits.length ? hits.map(function (d) { return '<li><a href="' + d.u + '">' + d.t.replace(/</g, "&lt;") + "<span>" + d.p.replace(/</g, "&lt;") + "</span></a></li>"; }).join("") : '<li class="none">Nothing found</li>';
      list.hidden = false;
    };
    if (data) go(); else fetch("/guide/search.json").then(function (r) { return r.json(); }).then(function (d) { data = d; go(); });
  }
  q.addEventListener("input", show);
  q.addEventListener("keydown", function (e) { if (e.key === "Enter") { var a = list.querySelector("a"); if (a) location.href = a.href; } if (e.key === "Escape") { q.value = ""; list.hidden = true; } });
  document.addEventListener("keydown", function (e) { if (e.key === "/" && document.activeElement !== q) { e.preventDefault(); q.focus(); } });
  document.addEventListener("click", function (e) { if (!e.target.closest(".search")) list.hidden = true; });
  var target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) target.classList.add("flash");
})();
</script>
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
