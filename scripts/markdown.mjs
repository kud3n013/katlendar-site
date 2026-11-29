// Markdown for the guide and the developer manual. No dependencies.
// `href` turns a link target in the Markdown into the address it points at.

export function slug(text) {
  let s = "";
  for (const c of text) {
    if (/[\p{L}\p{N}]/u.test(c)) s += c.toLowerCase();
    else if ((/\s/.test(c) || c === "-") && s && !s.endsWith("-")) s += "-";
  }
  return s.replace(/-+$/, "");
}

export const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function inline(text, href) {
  const codes = [];
  let s = text.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = esc(s);
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => `<img src="${src}" alt="${alt}" loading="lazy">`);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${href(u.replace(/&amp;/g, "&"))}">${t}</a>`);
  s = s.replace(/\{([^{}]+)\}/g, (_, k) => k.split("+").map((x) => `<kbd>${x}</kbd>`).join("+"));
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[i])}</code>`);
}

export function parse(md, href) {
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
    if (para.length) html.push(`<p>${inline(para.join(" "), href)}</p>`), (para.length = 0);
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
      html.push(`<h${level} id="${id}">${inline(text, href)}<a class="anchor" href="#${id}" aria-label="Link to this section">#</a></h${level}>`);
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
        html.push(`<div class="callout ${kind[1]}"><strong>${label}</strong> ${inline(rest, href)}</div>`);
      } else html.push(`<blockquote>${inline(body.join(" "), href)}</blockquote>`);
      continue;
    }
    if (line.startsWith("|")) {
      flush();
      const rows = [];
      for (; i < lines.length && lines[i].startsWith("|"); i++) rows.push(lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
      const [head, , ...body] = rows;
      html.push(`<div class="table"><table><thead><tr>${head.map((c) => `<th>${inline(c, href)}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c, href)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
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
      html.push(`<${tag}>${items.map((it) => `<li>${inline(it.join(" "), href)}</li>`).join("")}</${tag}>`);
      continue;
    }
    if ((m = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) {
      flush();
      html.push(`<figure><img src="${m[2]}" alt="${esc(m[1])}" loading="lazy">${m[1] ? `<figcaption>${inline(m[1], href)}</figcaption>` : ""}</figure>`);
      i++;
      continue;
    }
    if (!para.length && lines[i + 1]?.startsWith(": ")) {
      // a term on its own line, then ": its meaning"
      const items = [];
      while (i < lines.length && lines[i].trim() && lines[i + 1]?.startsWith(": ")) {
        items.push(`<dt>${inline(lines[i].trim(), href)}</dt><dd>${inline(lines[i + 1].slice(2).trim(), href)}</dd>`);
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
