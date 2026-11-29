// Serves katlendar.date. Static pages come from public/; this script only
// answers the addresses that depend on the newest release:
//
//   /releases.json     the list the app's update check reads
//   /download          the download section of the home page
//   /download/<file>   the newest release's file for one system
//
// Release data comes from GitHub's API and is cached for ten minutes, so a
// new release shows up without the site being rebuilt.

const REPO = "kud3n013/katlendar";
const CACHE_S = 600;

// /download/<key> → the end of that system's file name on a release
const FILES = {
  windows: "-windows-x86_64.zip",
  macos: "-macos-universal.dmg",
  linux: "-linux-x86_64.tar.gz",
  deb: "_amd64.deb",
  checksums: "SHA256SUMS.txt",
};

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
