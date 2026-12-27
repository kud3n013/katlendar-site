# katlendar.date

The website of [Katlendar](https://github.com/kud3n013/katlendar), a desktop calendar and task planner. This is a Cloudflare Worker that serves the static pages in `public/`. A small script in `src/worker.js` answers the addresses that depend on the newest release.

## Addresses the app relies on

Copies of Katlendar that are already installed call these addresses. **They must never stop working.** You may change where they point, but never remove one.

| Address | What it does | Used by |
|---|---|---|
| `/releases.json` | GitHub's release list, trimmed and cached for 10 minutes | `update::FEED`, the app's update check |
| `/download` | the download section of the home page | `update::RELEASES_PAGE` |
| `/help/google` | sends on to `/guide/google-calendar/` | older copies, Settings › Calendars |
| `/help/microsoft` | sends on to `/guide/microsoft-365/` | older copies, Settings › Calendars |
| `/guide/` | the guide's home | the Guide button beside the settings cog |
| `/guide/<page>/#<heading>` | a guide page, at a heading | each (i) in the app (`src/guide.rs`) |
| `/privacy/` | the privacy statement | Microsoft Entra's app branding (Privacy statement URL) and Google's OAuth consent screen |
| `/api/feedback` | takes a report from the feedback window and mails it to the developer (see `dev/feedback.md`) | `feedback::ENDPOINT`, Send feedback in the help menu |
| `/issues/new` | sends on to GitHub's new-issue form, keeping `title` and `body`. After a `#` (`/issues/new#title=…&body=…`) the page's script hands them on, so the text never reaches the server; after a `?`, as 0.1.0-beta.10 and earlier write it, the Worker redirects. Both must keep working | `feedback::GITHUB_ISSUES`, the feedback window's Open GitHub issue when a report could not be sent |
| `/.well-known/microsoft-identity-association.json` | names katlendar's Microsoft app registration, so Microsoft accepts katlendar.date as its publisher domain | Microsoft Entra, not the app (`graph::CLIENT_ID`) |
| `/arch/x86_64/` | the pacman repository `[katlendar]`: sends each file on to the `packages` release of [archrepo](https://github.com/kud3n013/archrepo), which builds and signs it | `/etc/pacman.conf` on people's computers, not the app |
| `/arch/katlendar.asc` | the public key that signs that repository (archrepo's `keys/archrepo.asc`; change both together) | people setting the repository up |
| `/terms/` | the terms of service | the Terms of service URL of Microsoft Entra's app registration and Google's OAuth consent screen |
| `https://dev.katlendar.date/` | the developer manual, for whoever maintains or works on Katlendar | the app's README and contributors; the app itself doesn't link to it yet |

The (i) next to a setting opens the heading named like that setting. So the guide pages the app names in `src/guide.rs` never get renamed, and their headings keep their words. `scripts/build-guide.mjs` lists them in `REQUIRED` and fails the build if one goes missing.

The site also offers `/download/windows`, `/download/macos`, `/download/linux`, `/download/deb` and `/download/checksums`. Each one is a direct link to that file in the newest release, so it never goes stale.

This table is the one full list of these addresses. If the app gains a new link, add its address here.

## Layout

- `public/`: the pages, served as they are. `_redirects` sends the help addresses on and `_headers` adds security headers.
- `public/site.css`: the look of every page: colours, type, buttons, header and footer. The colours come from the app's `docs/design.md`.
- `scripts/shell.mjs`: the header, the footer and two small scripts. The guide and the manual are built with them. The pages written by hand (home, privacy, terms, 404) hold the same header and footer, and the guide's build stops when one differs: change `shell.mjs` first, then copy the result into those four pages.
- `guide/`: the guide, one Markdown page each. `scripts/build-guide.mjs` turns it into `public/guide/` (not kept in git); the pictures live in `public/guide/img/`.
- `src/worker.js`: `/releases.json`, `/download*`, `/api/feedback`, `/issues/new` and `/arch/x86_64/`. The name `[katlendar]` is permanent too: pacman asks for `katlendar.db`.
- `wrangler.jsonc`: the Worker's settings
- `dev/`: the developer manual, one Markdown page each. `scripts/build-dev.mjs` turns it into `public-dev/` (not kept in git), which a second Worker serves on dev.katlendar.date.
- `wrangler.dev.jsonc`: the second Worker's settings. It only serves files.
- `scripts/markdown.mjs`: the Markdown both builds share. `scripts/guide.css` is what both add to `public/site.css`.

## Run it locally

```bash
node scripts/build-guide.mjs
```

```bash
npx wrangler dev
```

The developer manual:

```bash
node scripts/build-dev.mjs
```

```bash
npx wrangler dev --config wrangler.dev.jsonc
```

## Writing the guide

Each page in `guide/` starts with a `title` and `description`, and must be listed in `NAV` in `scripts/build-guide.mjs`. Besides plain Markdown it understands `> [!tip]`, `> [!note]` and `> [!warning]` callouts, `{Ctrl+T}` for keys, a term followed by a `: meaning` line, and links to other pages written as `page#heading`. The build stops on a link to a missing page, heading or picture.

Pictures are taken from the app with `KATLENDAR_SHOW_SETTINGS=… cargo run -- --screenshot` (see the app's `src/testaid.rs`), cropped and marked with ffmpeg, and saved as WebP in `public/guide/img/`. The build reads each picture's size, and dark mode shows `<name>-dark.webp` where there is one.

## The home page

The download buttons lead to `/download/<system>`, so they work with no script. A small script reads `/releases.json` for the version, the date and the file sizes, and offers the visitor's own system first. A phone or tablet keeps the button that leads to the downloads. When the list can't be read, the page only leaves those details out.

The pictures in `public/img/` are parts of the app's window, taken with `--screenshot` and its sample data on a display at double scale:

| Files | What | Window |
|---|---|---|
| `window-*.webp`, `window-*-2x.webp` | the whole window | 1280 × 786 |
| `window-phone-*.webp` | the same at a phone's width | 440 × 605, `KATLENDAR_DAYS=2` |
| `tasks-*.webp` | the top of the task panel | cut from the whole window |
| `frames-*.webp`, `frames-phone-*.webp` | weekdays with a frame | 1130 × 590, `KATLENDAR_DAYS=4`, cut |

Each comes in light and dark. `share.png` is what other sites show beside a link. Retake them together with the guide's `window.webp` and `window-dark.webp`, so the site shows one version of the app.

## Writing the developer manual

Pages in `dev/` work like the guide's and are listed in `NAV` in `scripts/build-dev.mjs`. A link to another page is written as `page#heading`. Check facts against the app repo before writing them down: the manual describes the code, so a change there can make a page wrong.

## Deploying

Every push to `main` deploys through `.github/workflows/deploy.yml`. Set this up once:

1. **API token.** In Cloudflare, go to My Profile → API Tokens → Create Token and pick the template *Edit Cloudflare Workers*. Limit it to your account and to the zone `katlendar.date`.
2. **Repo secrets.** Add them under Settings → Secrets and variables → Actions in this repo:
   - `CLOUDFLARE_API_TOKEN`: the token from step 1
   - `CLOUDFLARE_ACCOUNT_ID`: shown on the dashboard's Workers & Pages page
3. **First deploy.** Push to `main`, or run the workflow by hand. The `custom_domain` route attaches `katlendar.date` to the Worker and creates its DNS record itself. Remove any existing A, AAAA or CNAME record on the apex first.

   The same run deploys a second Worker, `katlendar-dev`, from `wrangler.dev.jsonc`. Its `custom_domain` route does the same for `dev.katlendar.date`. If there is already a DNS record named `dev`, delete it first. If the deploy can't attach the domain, do it by hand: Workers & Pages → `katlendar-dev` → Settings → Domains & Routes → Add → Custom domain → `dev.katlendar.date`.
4. **Optional: GitHub token.** Without one, the Worker shares GitHub's limit of 60 unauthenticated requests an hour. Thanks to the cache it needs only about 6, so this is rarely a problem. To raise the limit, create a fine-grained token with no permissions (public repos only), then run:

   ```bash
   npx wrangler secret put GITHUB_TOKEN
   ```

## Domain settings (Cloudflare dashboard)

These are made once and are not stored in this repo:

- **www:** add a proxied `AAAA www 100::` record. Then go to Rules → Redirect Rules and add a rule that sends `www.katlendar.date/*` to `https://katlendar.date/${1}` with a 301.
- **DNSSEC:** under DNS → Settings, enable it. The registrar is Cloudflare, so there is nothing else to do.
- **HTTPS:** under SSL/TLS, set the mode to *Full (strict)* and turn on *Always Use HTTPS*.
- **Email:** mail at the domain is Proton Mail; `contact@katlendar.date` is the address the terms and privacy pages give. The records, all DNS only:
  - `TXT @ "protonmail-verification=…"`: Proton's ownership check. Keep it, Proton checks again from time to time.
  - `MX @ mail.protonmail.ch` (10) and `MX @ mailsec.protonmail.ch` (20).
  - `TXT @ "v=spf1 include:_spf.protonmail.ch ~all"`: the only SPF record, since a domain may have one.
  - `CNAME protonmail._domainkey`, `protonmail2._domainkey` and `protonmail3._domainkey`, pointing to the `…domains.proton.ch` names in Proton's DKIM tab.
  - `TXT _dmarc "v=DMARC1; p=quarantine"`.
  - `TXT @ "google-site-verification=…"` belongs to Google Search Console, not to mail.
- **Account:** turn on two-factor sign-in for the Cloudflare account and the GitHub account.

## Checklist before the next app release

The app already calls these addresses, so check that they answer before tagging a release:

```bash
curl -s https://katlendar.date/releases.json | head -c 200
```

```bash
curl -sI https://katlendar.date/download
```

```bash
curl -sI https://katlendar.date/help/google
```

```bash
curl -sI https://katlendar.date/guide/frames/
```

## License

GPL-2.0, like the app.
