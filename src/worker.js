// Serves katlendar.date. Static pages come from public/; this script only
// answers the addresses that depend on the newest release:
//
//   /releases.json     the list the app's update check reads
//   /download          the download section of the home page
//   /download/<file>   the newest release's file for one system
//   /arch/x86_64/...   the pacman repository [katlendar]
//
// Release data comes from GitHub's API and is cached for ten minutes, so a
// new release shows up without the site being rebuilt.

const REPO = "kud3n013/katlendar";
const CACHE_S = 600;
const FEEDBACK_MAX_BYTES = 5 * 1024 * 1024;
const FEEDBACK_MAX_MESSAGE = 20_000;
const FEEDBACK_MAX_EMAIL = 320;
const FEEDBACK_CATEGORIES = new Set(["bug", "suggestion", "question"]);
const FEEDBACK_MAX_ATTACHMENT_BASE64 = 4 * 1024 * 1024;

// /download/<key> → the end of that system's file name on a release
const FILES = {
  windows: "-windows-x86_64.zip",
  macos: "-macos-universal.dmg",
  linux: "-linux-x86_64.tar.gz",
  deb: "_amd64.deb",
  checksums: "SHA256SUMS.txt",
};

// The pacman repository [katlendar]. Its files sit in the release "packages"
// of kud3n013/archrepo under the same names, so each address is only rewritten:
// no release list is read, and GitHub's API limit can't break anyone's update.
// The key that signs them is public/arch/katlendar.asc.
const ARCH_PACKAGES = "https://github.com/kud3n013/archrepo/releases/download/packages";
const ARCH_FILE = /^\/arch\/x86_64\/(katlendar\.(?:db|files)(?:\.sig)?|katlendar-\d[\w.]*-\d+-x86_64\.pkg\.tar\.zst(?:\.sig)?)$/;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (path === "/releases.json") {
      const list = await releases(env, ctx);
      if (!list) return new Response("GitHub did not answer", { status: 502 });
      return new Response(JSON.stringify(list), {
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": `public, max-age=${CACHE_S}`,
          "access-control-allow-origin": "*",
        },
      });
    }

    const arch = path.match(ARCH_FILE);
    if (arch) {
      return Response.redirect(`${ARCH_PACKAGES}/${arch[1]}`, 302);
    }

    if (path === "/api/feedback") {
      return feedback(request, env);
    }

    // the feedback window's fallback, with GitHub's title and body kept
    // after a "?" (0.1.0-beta.10 and earlier). With nothing there it is
    // public/issues/new.html, which reads what follows a "#" in the browser
    if (path === "/issues/new" && url.search) {
      return Response.redirect(`https://github.com/${REPO}/issues/new${url.search}`, 302);
    }

    if (path === "/download") {
      return Response.redirect(`${url.origin}/#download`, 302);
    }

    if (path.startsWith("/download/")) {
      const key = path.slice("/download/".length);
      const list = await releases(env, ctx);
      const newest = list && list.find((r) => !r.draft);
      const file = newest && FILES[key] && newest.assets.find((a) => a.name.endsWith(FILES[key]));
      // with no such file, the release page is the next best place
      const to = file ? file.browser_download_url : newest ? newest.html_url : `https://github.com/${REPO}/releases`;
      return Response.redirect(to, 302);
    }

    return env.ASSETS.fetch(request);
  },
};

async function feedback(request, env) {
  const headers = {
    "access-control-allow-headers": "content-type",
    "access-control-allow-methods": "POST, OPTIONS",
    "access-control-allow-origin": "https://katlendar.date",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  };
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405, headers);
  if (!env.EMAIL || !env.FEEDBACK_TO || !env.FEEDBACK_FROM) {
    console.error("feedback email binding or addresses are not configured");
    return json({ error: "feedback_unavailable" }, 503, headers);
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return json({ error: "content_type_required" }, 415, headers);
  }
  const length = Number(request.headers.get("content-length"));
  if (Number.isFinite(length) && length > FEEDBACK_MAX_BYTES) {
    return json({ error: "request_too_large" }, 413, headers);
  }

  let raw;
  try {
    raw = await request.text();
  } catch {
    return json({ error: "invalid_request" }, 400, headers);
  }
  if (new TextEncoder().encode(raw).byteLength > FEEDBACK_MAX_BYTES) {
    return json({ error: "request_too_large" }, 413, headers);
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "invalid_json" }, 400, headers);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "invalid_request" }, 400, headers);
  }
  const category = String(body.category || "");
  const message = String(body.message || "").trim();
  const email = String(body.email || "").trim();
  if (!FEEDBACK_CATEGORIES.has(category) || !message || message.length > FEEDBACK_MAX_MESSAGE || email.length > FEEDBACK_MAX_EMAIL) {
    return json({ error: "invalid_request" }, 400, headers);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "invalid_email" }, 400, headers);
  }
  const attachment = body.attachment;
  if (attachment != null && (!attachment || attachment.content_type !== "image/png" || attachment.filename !== "feedback-picture.png" || typeof attachment.data_base64 !== "string" || attachment.data_base64.length > FEEDBACK_MAX_ATTACHMENT_BASE64 || !/^[A-Za-z0-9+/]*={0,2}$/.test(attachment.data_base64))) {
    return json({ error: "invalid_attachment" }, 400, headers);
  }

  const id = `KAT-${crypto.randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase()}`;
  const lines = [
    `Report: ${id}`,
    `Category: ${category}`,
    `Reply email: ${email || "not provided"}`,
    "",
    message,
    "",
    "Technical details:",
    ...technicalDetails(body),
  ];
  let sent;
  try {
    sent = await env.EMAIL.send({
      from: env.FEEDBACK_FROM,
      to: env.FEEDBACK_TO,
      ...(email ? { replyTo: email } : {}),
      subject: `[${category}] ${id}`,
      text: lines.join("\n"),
      ...(attachment ? { attachments: [{ filename: attachment.filename, type: attachment.content_type, disposition: "attachment", content: Uint8Array.from(atob(attachment.data_base64), (c) => c.charCodeAt(0)) }] } : {}),
    });
  } catch (error) {
    // the code only: the message could quote an address from the report
    console.error("feedback delivery failed", (error && (error.code || error.name)) || "unknown");
    return json({ error: "feedback_unavailable" }, 503, headers);
  }
  if (!sent || !sent.messageId) {
    console.error("feedback delivery returned no message id");
    return json({ error: "feedback_unavailable" }, 503, headers);
  }
  return json({ ok: true, report_id: id }, 202, headers);
}

function technicalDetails(body) {
  const fields = [
    ["App version", body.app_version],
    ["OS", body.os],
    ["Architecture", body.architecture],
    ["Locale", body.locale],
    ["View", body.view],
    ["Context", body.report_context],
    ["Provider", body.sync_provider],
  ];
  return fields.filter(([, value]) => value != null && String(value).length > 0).map(([name, value]) => `${name}: ${String(value).slice(0, 500)}`);
}

function json(value, status, headers) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { ...headers, "content-type": "application/json; charset=utf-8" },
  });
}

/// The releases, newest first, in the shape of GitHub's list with only the
/// fields the app and the site read. Null when GitHub can't be reached.
async function releases(env, ctx) {
  const fresh = new Request("https://katlendar.date/__releases");
  // the last list GitHub gave, kept for a day to answer with when GitHub refuses
  const kept = new Request("https://katlendar.date/__releases-kept");
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const hit = cache && (await cache.match(fresh));
  if (hit) return hit.json();

  const headers = { accept: "application/vnd.github+json", "user-agent": "katlendar.date" };
  // a token (a secret named GITHUB_TOKEN) raises GitHub's limit from 60 to 5,000 an hour
  if (env.GITHUB_TOKEN) headers.authorization = `Bearer ${env.GITHUB_TOKEN}`;
  let resp;
  try {
    resp = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, { headers });
  } catch (e) {
    resp = null;
  }
  if (!resp || !resp.ok) {
    console.log("GitHub refused the release list", resp && resp.status, resp && (await resp.text()).slice(0, 200));
    const old = cache && (await cache.match(kept));
    return old ? old.json() : null;
  }
  const list = (await resp.json()).map((r) => ({
    tag_name: r.tag_name,
    name: r.name,
    html_url: r.html_url,
    draft: r.draft,
    prerelease: r.prerelease,
    published_at: r.published_at,
    assets: (r.assets || []).map((a) => ({ name: a.name, size: a.size, browser_download_url: a.browser_download_url })),
  }));

  if (cache) {
    const body = JSON.stringify(list);
    ctx.waitUntil(cache.put(fresh, new Response(body, { headers: { "cache-control": `max-age=${CACHE_S}` } })));
    ctx.waitUntil(cache.put(kept, new Response(body, { headers: { "cache-control": "max-age=86400" } })));
  }
  return list;
}
