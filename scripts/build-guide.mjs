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
  ["Reference", ["command-bar", "privacy", "glossary"]],
];

// Pages and headings the app links to (src/guide.rs). Settings rows link to
// the heading named like the row, so each row label is listed here.
const REQUIRED = {
  blocks: ["Task, event or frame"],
  frames: ["Plan into frames", "When no frame fits", "When today's frames are full", "Frame time goes first to", "Chosen tags", "Tasks it takes", "Keep other tasks out"],
  planner: ["Split long tasks", "Schedule tasks with no due date", "Buffer time", "Tasks in buffers", "Flexible tasks"],
  "quick-add": ["Preset", "Understand plain dates and times", "Numeric dates", "Tag", "List", "Priority", "Date", "Time", "Duration", "Abbreviations", "Try it"],
  tasks: ["Default task list", "Earliest start"],
  tags: ["Block colours", "Tags", "Colours", "Colour priority"],
  calendars: ["Default calendar"],
  accounts: [],
  "google-calendar": [],
  "microsoft-365": ["Use your own app registration"],
  places: ["Open places in", "Find places with", "Photon server", "Google API key"],
  shortcuts: [],
  "settings-general": ["Move task due date", "Automatically assign due dates", "Default block length", "Time format", "First day of the week", "Initial calendar view", "Time grid start", "Time grid end", "Time display resolution", "Time dragging resolution", "Limit events per day", "Undo grace period", "Show weekends", "Dim past events", "Show completed tasks", "Show scheduled tasks in the list", "Due dates on the calendar"],
  appearance: ["Theme", "Task panel position", "Font", "Size", "Main colour", "Animations"],
  privacy: ["Check for updates"],
};

export function slug(text) {
  let s = "";
  for (const c of text) {
    if (/[\p{L}\p{N}]/u.test(c)) s += c.toLowerCase();
    else if ((/\s/.test(c) || c === "-") && s && !s.endsWith("-")) s += "-";
  }
  return s.replace(/-+$/, "");
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function href(target) {
  if (/^[a-z]+:/i.test(target) || target.startsWith("/")) return target;
  if (target.startsWith("#")) return target;
  const [page, anchor] = target.split("#");
  const base = page === "index" || page === "" ? "/guide/" : `/guide/${page}/`;
  return anchor ? `${base}#${anchor}` : base;
}

function inline(text) {
  const codes = [];
  let s = text.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = esc(s);
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => `<img src="${src}" alt="${alt}" loading="lazy">`);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${href(u.replace(/&amp;/g, "&"))}">${t}</a>`);
  s = s.replace(/\{([^{}]+)\}/g, (_, k) => k.split("+").map((x) => `<kbd>${x}</kbd>`).join("+"));
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[i])}</code>`);
}

function parse(md) {
  const fm = {};
  md = md.replace(/^---\n([\s\S]*?)\n---\n/, (_, b) => {
    for (const line of b.split("\n")) {
      const m = line.match(/^(\w+):\s*(.*)$/);
      if (m) fm[m[1]] = m[2];
    }
    return "";
  });
  const lines = md.split("\n");
  const html = [];
  const headings = [];
  const ids = new Set();
  let i = 0;
  const para = [];
  const flush = () => {
    if (para.length) html.push(`<p>${inline(para.join(" "))}</p>`), (para.length = 0);
  };
  while (i < lines.length) {
    const line = lines[i];
    let m;
    if (!line.trim()) { flush(); i++; continue; }
    if (line.startsWith("```")) {
      flush();
      const body = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) body.push(lines[i]);
      i++;
      html.push(`<pre><code>${esc(body.join("\n"))}</code></pre>`);
      continue;
    }
    if ((m = line.match(/^(#{1,3})\s+(.*)$/))) {
      flush();
      const level = m[1].length;
      const text = m[2].trim();
      if (level === 1) { fm.title ??= text; i++; continue; }
      let id = slug(text);
      if (ids.has(id)) throw new Error(`duplicate heading "${text}"`);
      ids.add(id);
      headings.push({ level, text, id });
      html.push(`<h${level} id="${id}">${inline(text)}<a class="anchor" href="#${id}" aria-label="Link to this section">#</a></h${level}>`);
      i++;
      continue;
    }
    if (line.startsWith(">")) {
      flush();
      const body = [];
      for (; i < lines.length && lines[i].startsWith(">"); i++) body.push(lines[i].replace(/^>\s?/, ""));
      const kind = body[0].match(/^\[!(\w+)\]\s*(.*)$/);
      if (kind) {
        const label = { tip: "Tip", note: "Note", warning: "Careful" }[kind[1]] ?? kind[1];
        const rest = [kind[2], ...body.slice(1)].filter(Boolean).join(" ");
        html.push(`<div class="callout ${kind[1]}"><strong>${label}</strong> ${inline(rest)}</div>`);
      } else html.push(`<blockquote>${inline(body.join(" "))}</blockquote>`);
      continue;
    }
    if (line.startsWith("|")) {
      flush();
      const rows = [];
      for (; i < lines.length && lines[i].startsWith("|"); i++) rows.push(lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
      const [head, , ...body] = rows;
      html.push(`<div class="table"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    if ((m = line.match(/^(\s*)([-*]|\d+\.)\s+/))) {
      flush();
      const ordered = /\d/.test(m[2]);
      const items = [];
      for (; i < lines.length; i++) {
        const l = lines[i];
        const im = l.match(/^([-*]|\d+\.)\s+(.*)$/);
        if (im) items.push([im[2]]);
        else if (/^\s{2,}\S/.test(l) && items.length) items.at(-1).push(l.trim());
        else break;
      }
      const tag = ordered ? "ol" : "ul";
      html.push(`<${tag}>${items.map((it) => `<li>${inline(it.join(" "))}</li>`).join("")}</${tag}>`);
      continue;
    }
    if ((m = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) {
      flush();
      html.push(`<figure><img src="${m[2]}" alt="${esc(m[1])}" loading="lazy">${m[1] ? `<figcaption>${inline(m[1])}</figcaption>` : ""}</figure>`);
      i++;
      continue;
    }
    if (!para.length && lines[i + 1]?.startsWith(": ")) {
      // a term on its own line, then ": its meaning"
      const items = [];
      while (i < lines.length && lines[i].trim() && lines[i + 1]?.startsWith(": ")) {
        items.push(`<dt>${inline(lines[i].trim())}</dt><dd>${inline(lines[i + 1].slice(2).trim())}</dd>`);
        i += 2;
        while (i < lines.length && !lines[i].trim()) i++;
      }
      html.push(`<dl>${items.join("")}</dl>`);
      continue;
    }
    para.push(line.trim());
    i++;
  }
  flush();
  return { fm, html: html.join("\n"), headings };
}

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
