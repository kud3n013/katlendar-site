# katlendar.date

The website of [Katlendar](https://github.com/kud3n013/katlendar), a desktop calendar and task planner. This is a Cloudflare Worker that serves the static pages in `public/`. A small script in `src/worker.js` answers the addresses that depend on the newest release.

## Addresses the app relies on

Copies of Katlendar that are already installed call these addresses. **They must never stop working.** You may change where they point, but never remove one.

| Address | What it does | Used by |
|---|---|---|
| `/releases.json` | GitHub's release list, trimmed and cached for 10 minutes | `update::FEED`, the app's update check |
| `/download` | the download section of the home page | `update::RELEASES_PAGE` |
| `/help/google` | the Google sign-in setup guide | Settings › Accounts |
| `/help/microsoft` | the Microsoft sign-in setup guide | Settings › Accounts |

The site also offers `/download/windows`, `/download/macos`, `/download/linux`, `/download/deb` and `/download/checksums`. Each one is a direct link to that file in the newest release, so it never goes stale.

If the app gains a new link, add its address to this table and to the app's `CLAUDE.md`.

## Layout

- `public/`: the pages, served as they are. `_redirects` sends the help addresses on and `_headers` adds security headers.
- `src/worker.js`: `/releases.json` and `/download*`
- `docs/`: the sign-in guide. For now `/help/*` points to it here on GitHub. It moves to `docs.katlendar.date` once that site exists.
- `wrangler.jsonc`: the Worker's settings

## Run it locally

```bash
npx wrangler dev
```

## Deploying

Every push to `main` deploys through `.github/workflows/deploy.yml`. Set this up once:

1. **API token.** In Cloudflare, go to My Profile → API Tokens → Create Token and pick the template *Edit Cloudflare Workers*. Limit it to your account and to the zone `katlendar.date`.
2. **Repo secrets.** Add them under Settings → Secrets and variables → Actions in this repo:
   - `CLOUDFLARE_API_TOKEN`: the token from step 1
   - `CLOUDFLARE_ACCOUNT_ID`: shown on the dashboard's Workers & Pages page
3. **First deploy.** Push to `main`, or run the workflow by hand. The `custom_domain` route attaches `katlendar.date` to the Worker and creates its DNS record itself. Remove any existing A, AAAA or CNAME record on the apex first.
4. **Optional: GitHub token.** Without one, the Worker shares GitHub's limit of 60 unauthenticated requests an hour. Thanks to the cache it needs only about 6, so this is rarely a problem. To raise the limit, create a fine-grained token with no permissions (public repos only), then run:

   ```bash
   npx wrangler secret put GITHUB_TOKEN
   ```

## Domain settings (Cloudflare dashboard)

These are made once and are not stored in this repo:

- **www:** add a proxied `AAAA www 100::` record. Then go to Rules → Redirect Rules and add a rule that sends `www.katlendar.date/*` to `https://katlendar.date/${1}` with a 301.
- **DNSSEC:** under DNS → Settings, enable it. The registrar is Cloudflare, so there is nothing else to do.
- **HTTPS:** under SSL/TLS, set the mode to *Full (strict)* and turn on *Always Use HTTPS*.
- **Email:**
  - If you want mail at the domain, set up Email Routing to forward it to your inbox.
  - If you don't, publish records that say the domain never sends mail. `.date` domains are often spoofed, so this matters:
    - `TXT @ "v=spf1 -all"`
    - `TXT _dmarc "v=DMARC1; p=reject"`
  - If you do use Email Routing, use the SPF record it suggests instead of `-all`, and keep the DMARC `p=reject`.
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

## License

GPL-2.0, like the app.
