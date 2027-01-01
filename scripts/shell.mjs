// What every page shares besides public/site.css: the header, the footer
// and two small scripts. The guide and the developer manual are built with
// these. The pages written by hand (the home page, privacy, terms, 404) hold
// the same header and footer; scripts/build-guide.mjs stops when one differs.

const GITHUB = "https://github.com/kud3n013/katlendar";

// `site` is "" on katlendar.date, and its address on dev.katlendar.date.
// `current` is the menu entry the page belongs to, if any.
export function header({ site = "", current = "", wide = false } = {}) {
  const at = (name) => (current === name ? ' aria-current="page"' : "");
  return `<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap${wide ? " wide" : ""}">
    <a class="brand" href="${site}/"><img src="/img/cat.webp" width="472" height="322" alt="">Katlendar</a>
    <nav aria-label="Main">
      <a class="more" href="${site}/#features">Features</a>
      <a${site ? ' class="more"' : ""} href="${site}/guide/"${at("guide")}>Guide</a>
${site ? `      <a href="/"${at("manual")}>Manual</a>\n` : ""}      <a class="more" href="${GITHUB}">Source code</a>
      <a class="btn main" href="${site}/#download">Download</a>
    </nav>
  </div>
</header>`;
}

export function footer({ site = "", wide = false } = {}) {
  return `<footer class="foot">
  <div class="wrap${wide ? " wide" : ""}">
    <div>
      <a class="brand" href="${site}/"><img src="/img/cat.webp" width="472" height="322" alt="">Katlendar</a>
      <p>A hobby project, free and open source under GPL&#8209;2.0. Icons by <a href="https://tabler.io/icons">Tabler Icons</a>.</p>
    </div>
    <div>
      <h2>Katlendar</h2>
      <ul>
        <li><a href="${site}/#features">Features</a></li>
        <li><a href="${site}/#download">Download</a></li>
        <li><a href="${GITHUB}/releases">Releases</a></li>
      </ul>
    </div>
    <div>
      <h2>Help</h2>
      <ul>
        <li><a href="${site}/guide/">Guide</a></li>
        <li><a href="${GITHUB}/issues">Report a problem</a></li>
        <li><a href="${GITHUB}">Source code</a></li>
      </ul>
    </div>
    <div>
      <h2>Legal</h2>
      <ul>
        <li><a href="${site}/privacy/">Privacy statement</a></li>
        <li><a href="${site}/terms/">Terms of service</a></li>
      </ul>
    </div>
  </div>
</footer>`;
}

// Goes right after a <details class="fold" open>: closes it on a phone, and
// keeps it open where there is room beside the page. Without scripts the
// list is simply open.
export const foldScript = `<script>
(function (fold) {
  var room = matchMedia("(min-width: 861px)");
  function fit() { fold.open = room.matches; }
  fit();
  room.addEventListener("change", fit);
})(document.currentScript.previousElementSibling);
</script>`;

// The search box over the headings in `index` (a search.json).
export const searchScript = (index) => `<script>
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
    if (data) go(); else fetch("${index}").then(function (r) { return r.json(); }).then(function (d) { data = d; go(); }).catch(function () {});
  }
  q.addEventListener("input", show);
  q.addEventListener("keydown", function (e) { if (e.key === "Enter") { var a = list.querySelector("a"); if (a) location.href = a.href; } if (e.key === "Escape") { q.value = ""; list.hidden = true; } });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || document.activeElement === q) return;
    e.preventDefault();
    q.closest("details").open = true;
    q.focus();
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".search")) list.hidden = true; });
  var target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) target.classList.add("flash");
})();
</script>`;
