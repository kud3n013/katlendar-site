---
title: The website
description: The site repo behind katlendar.date and dev.katlendar.date: the Worker, the guide, the privacy statement and terms, and the addresses that must never break.
---

The website lives in its own repo, `kud3n013/katlendar-site`. The app repo's `site/` folder only sends visitors of the old GitHub Pages address on to katlendar.date; don't edit the website there.

## What is in the repo

| Path | What it is |
|---|---|
| `public/` | the pages, served as they are: the home page, `privacy/`, `terms/`, `404.html` |
| `public/site.css` | the look of every page: colours, type, buttons, header and footer |
| `public/_redirects` | sends `/help/google` and `/help/microsoft` on to the guide |
| `public/_headers` | security headers, and the JSON type of the `.well-known` file |
| `public/.well-known/` | `microsoft-identity-association.json` (see [Integrations](integrations)) |
| `guide/` | the guide, one Markdown page each |
| `dev/` | this manual, one Markdown page each |
| `scripts/build-guide.mjs`, `scripts/build-dev.mjs` | turn them into HTML |
| `scripts/shell.mjs` | the header and footer every page has |
| `scripts/markdown.mjs`, `scripts/guide.css` | the Markdown both builds share, and what both add to `site.css` |
| `src/worker.js` | the script that answers the release and feedback addresses |
| `wrangler.jsonc`, `wrangler.dev.jsonc` | the two Workers' settings |

## The Worker

katlendar.date is a Cloudflare Worker, `katlendar-site`. It serves the files in `public/`. Its script, `src/worker.js`, answers the addresses that depend on the newest release:

- `/releases.json`: GitHub's release list, trimmed, for the update check;
- `/download`: on to the download section of the home page;
- `/download/<system>`: the newest release's file for that system.

and the two the app's feedback window uses:

- `/api/feedback`: takes a report and mails it to the developer (see [Feedback endpoint](feedback));
- `/issues/new`: on to GitHub's new-issue form, keeping `title` and `body`. With a `?` the Worker redirects; with a `#`, `public/issues/new.html` does it in the browser.

[Releases](releases#how-people-get-it) lists them. Everything else is a plain file.

dev.katlendar.date is a second Worker, `katlendar-dev`, from `wrangler.dev.jsonc`. It has no script and only serves the built manual in `public-dev/`.

Both attach their address as a Workers custom domain, which makes the DNS record by itself.

## Deploying

Every push to `main` deploys both, through `.github/workflows/deploy.yml`:

1. build the guide and this manual;
2. `wrangler deploy` for katlendar.date;
3. `wrangler deploy --config wrangler.dev.jsonc` for dev.katlendar.date.

The repo needs the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. The README explains how to make them, and the settings made once in the Cloudflare dashboard (www, DNSSEC, HTTPS, mail records).

To try it on your own computer:

```bash
node scripts/build-guide.mjs && npx wrangler dev
```

```bash
node scripts/build-dev.mjs && npx wrangler dev --config wrangler.dev.jsonc
```

## One look

Every page has the same header, footer, colours and buttons, on both addresses. The colours are the app's own, from its `docs/design.md`; check that text keeps a contrast of at least 4.5 to 1 when you change one. There are no web fonts, frameworks, trackers or files from other sites.

The guide and this manual get their header and footer from `scripts/shell.mjs`. The home page, the legal pages and the 404 page are written by hand and hold a copy, and `scripts/build-guide.mjs` stops when a copy differs.

The home page's version, date and file sizes come from `/releases.json`. Its download buttons use `/download/<system>`, so they work without it. The README says how its pictures are made.

## Addresses that never break

Installed copies of the app call addresses on katlendar.date, and keep calling them for years. The README's first table lists every one: what it does and what uses it. **Never remove one.** You may change where it points.

When the app gains a link, add its address to that table and to the app's `CLAUDE.md` (see [Conventions](conventions#web-addresses)).

Before tagging an app release, check that they answer. The README has the `curl` commands.

## The guide

The guide at `/guide/` explains every feature to the people who use katlendar. Each page in `guide/` starts with a `title` and a `description` and is listed in `NAV` in `scripts/build-guide.mjs`. Besides plain Markdown, the pages understand:

- `> [!tip]`, `> [!note]` and `> [!warning]` callouts;
- keys in braces, as `{Ctrl+T}`;
- a term followed by a `: meaning` line;
- links to other pages written `page#heading`.

The build stops on a link to a missing page, heading or picture, and on a missing heading the app links to (see [Guide links](guide-links)).

Pictures come from the app's `--screenshot` (see [Testing](testing#screenshots)). They are cropped with ffmpeg and saved as WebP in `public/guide/img/`. Dark mode shows `<name>-dark.webp` where there is one.

A change people can see in the app also needs its guide page updated.

## This manual

Pages in `dev/` work like the guide's and are listed in `NAV` in `scripts/build-dev.mjs`. The manual describes the code, so a change in the app can make a page wrong. Check facts against the app repo before writing them down, and update the page when you change what it describes.

## Privacy statement and terms

`public/privacy/index.html` and `public/terms/index.html` are written by hand, in HTML. They name the developer, say what the app and the site do with data, and say what the terms are.

Microsoft's app registration and Google's consent screen link to both. So they must stay at `/privacy/` and `/terms/`.

**Update them whenever data handling changes**, before the change ships. For example:

- a new service the app talks to, such as a calendar provider or a map service;
- something new sent to a service the app already uses;
- a change to what is stored, where, or for how long;
- a change to the update check or to what the website logs.

Then change the "Effective" date at the top of each page you changed. Earlier versions stay in the site repo's history.

The privacy statement has a section for each kind of data: accounts, Google user data, Microsoft user data, maps, the update check and the website. Add to the right one, or add a section.
