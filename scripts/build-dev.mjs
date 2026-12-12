// Builds the developer manual: dev/*.md -> public-dev/<page>/index.html,
// served on dev.katlendar.date by the Worker in wrangler.dev.jsonc.
// No dependencies; run with `node scripts/build-dev.mjs`.
//
// It uses the guide's Markdown (scripts/markdown.mjs) and look
// (scripts/guide.css). A link like [text](sync#provider) points at another
// page of the manual; the build fails when the page or heading is missing.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { esc, inline as inl, parse as prs } from "./markdown.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "dev");
const out = join(root, "public-dev");
const HOST = "https://dev.katlendar.date";

// The sidebar, in order. Every page in dev/ must be listed here.
const NAV = [
  ["Start", ["index", "getting-started"]],
  ["How it works", ["architecture", "data", "sync", "secrets", "maps", "update-check", "guide-links"]],
  ["Working on it", ["conventions", "testing", "releases"]],
  ["Outside", ["integrations", "website", "feedback"]],
];

function href(target) {
  if (/^[a-z]+:/i.test(target) || target.startsWith("/")) return target;
  if (target.startsWith("#")) return target;
  const [page, anchor] = target.split("#");
  const base = page === "index" || page === "" ? "/" : `/${page}/`;
  return anchor ? `${base}#${anchor}` : base;
}

const inline = (t) => inl(t, href);
const parse = (md) => prs(md, href);
const css = readFileSync(join(root, "scripts", "guide.css"), "utf8");

function head(title, description) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description ?? "")}">
<link rel="icon" href="/img/icon.png">
<style>${css}</style>
</head>
<body>
<header class="top">
  <button class="menu" aria-label="Show pages" onclick="document.body.classList.toggle('nav-open')">☰</button>
  <a class="brand" href="https://katlendar.date/"><img src="/img/icon.png" alt="">Katlendar</a>
  <a class="section" href="/">Developer manual</a>
  <div class="search"><input id="q" type="search" placeholder="Search the manual" autocomplete="off" aria-label="Search the manual"><ul id="results" hidden></ul></div>
  <a class="dl" href="https://github.com/kud3n013/katlendar">GitHub</a>
</header>`;
}

const script = `<script>
(function () {
  var q = document.getElementById("q"), list = document.getElementById("results"), data;
  function show() {
    var t = q.value.trim().toLowerCase();
    if (!t) { list.hidden = true; return; }
    var go = function () {
      var rank = function (d) { var i = d.t.toLowerCase().indexOf(t); return i === 0 ? (d.p ? 1 : 0) : i > 0 ? 2 : 3; };
      var hits = data.filter(function (d) { return (d.t + " " + d.p).toLowerCase().indexOf(t) >= 0; })
        .map(function (d, i) { return [rank(d), i, d]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; })
        .map(function (x) { return x[2]; }).slice(0, 10);
      list.innerHTML = hits.length ? hits.map(function (d) { return '<li><a href="' + d.u + '">' + d.t.replace(/</g, "&lt;") + "<span>" + d.p.replace(/</g, "&lt;") + "</span></a></li>"; }).join("") : '<li class="none">Nothing found</li>';
      list.hidden = false;
    };
    if (data) go(); else fetch("/search.json").then(function (r) { return r.json(); }).then(function (d) { data = d; go(); });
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

function sidebar(all, current) {
  return NAV.map(([group, ps]) => `<div class="group"><h4>${group}</h4><ul>${ps.map((p) => `<li><a href="${href(p)}"${p === current ? ' aria-current="page"' : ""}>${esc(all[p].fm.title)}</a></li>`).join("")}</ul></div>`).join("");
}

function layout(page, all) {
  const { name, fm, html, headings } = page;
  const flat = NAV.flatMap(([, ps]) => ps);
  const idx = flat.indexOf(name);
  const prev = all[flat[idx - 1]];
  const next = all[flat[idx + 1]];
  const toc = headings.filter((h) => h.level === 2);
  const title = name === "index" ? "Katlendar developer manual" : `${fm.title} · Katlendar developer manual`;
  return `${head(title, fm.description).replace("</head>", `<link rel="canonical" href="${HOST}${href(name)}">\n</head>`)}
<div class="shell">
  <nav class="side" aria-label="Manual pages">${sidebar(all, name)}</nav>
  <main>
    <article>
      <h1>${esc(fm.title)}</h1>
      ${fm.description && name !== "index" ? `<p class="lede">${inline(fm.description)}</p>` : ""}
      ${html}
    </article>
    <nav class="pager">${prev ? `<a class="prev" href="${href(prev.name)}"><span>Previous</span>${esc(prev.fm.title)}</a>` : "<span></span>"}${next ? `<a class="next" href="${href(next.name)}"><span>Next</span>${esc(next.fm.title)}</a>` : ""}</nav>
    <p class="edit"><a href="https://github.com/kud3n013/katlendar-site/edit/main/dev/${name}.md">Improve this page on GitHub</a></p>
  </main>
  <aside class="toc">${toc.length > 1 ? `<h4>On this page</h4><ul>${toc.map((h) => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`).join("")}</ul>` : ""}</aside>
</div>
${script}`;
}

function notFound(all) {
  return `${head("Not found · Katlendar developer manual", "")}
<div class="shell">
  <nav class="side" aria-label="Manual pages">${sidebar(all, null)}</nav>
  <main>
    <article>
      <h1>Nothing here</h1>
      <p class="lede">This page isn't in the developer manual. Try the search, or start at <a href="/">the first page</a>.</p>
    </article>
  </main>
  <aside class="toc"></aside>
</div>
${script}`;
}

// Build.
const pages = {};
for (const f of readdirSync(src).filter((f) => f.endsWith(".md"))) {
  const name = f.slice(0, -3);
  pages[name] = { name, ...parse(readFileSync(join(src, f), "utf8")) };
}
const errors = [];
const listed = NAV.flatMap(([, ps]) => ps);
for (const n of Object.keys(pages)) if (!listed.includes(n)) errors.push(`dev/${n}.md is not in NAV`);
for (const n of listed) if (!pages[n]) errors.push(`NAV lists ${n} but dev/${n}.md is missing`);
for (const p of Object.values(pages)) {
  if (!p.fm.title) errors.push(`dev/${p.name}.md has no title`);
  for (const m of p.html.matchAll(/href="\/([^/"#]*)\/?(?:#([^"]*))?"/g)) {
    const [, n, a] = m;
    if (n === "img" || n === "search.json") continue;
    const target = pages[n || "index"];
    if (!target) errors.push(`${p.name}.md links to missing page ${n}`);
    else if (a && !target.headings.some((h) => h.id === a)) errors.push(`${p.name}.md links to missing heading ${n}#${a}`);
  }
  for (const m of p.html.matchAll(/href="#([^"]+)"/g)) {
    if (!p.headings.some((h) => h.id === m[1])) errors.push(`${p.name}.md links to missing heading #${m[1]}`);
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "img"), { recursive: true });
copyFileSync(join(root, "public", "img", "icon.png"), join(out, "img", "icon.png"));
const search = [];
for (const p of Object.values(pages)) {
  const dir = p.name === "index" ? out : join(out, p.name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), layout(p, pages));
  search.push({ t: p.fm.title, p: "", u: href(p.name) });
  for (const h of p.headings) search.push({ t: h.text, p: p.fm.title, u: `${href(p.name)}#${h.id}` });
}
writeFileSync(join(out, "search.json"), JSON.stringify(search));
writeFileSync(join(out, "404.html"), notFound(pages));
writeFileSync(join(out, "_headers"), `/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
`);
console.log(`built ${Object.keys(pages).length} manual pages`);
