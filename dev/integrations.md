---
title: Integrations
description: How katlendar is registered with Microsoft and Google, and how it reaches Proton, Nextcloud, Todoist, ClickUp, GitHub and Obsidian vaults.
---

The sync code for each service is in `crates/katlendar-core/src/sync/`. [Sync](sync) explains how they fit together.

## Signing in through the browser

`crates/katlendar-core/src/sync/oauth.rs` signs in as RFC 8252 describes for programs on a person's own computer:

- the sign-in page opens in the browser;
- its answer comes back to a port on this computer that listens only for that one answer, on `127.0.0.1` with a port the system picks;
- a fresh secret per sign-in (PKCE) ties the answer to this program.

The access token is held in memory only. The refresh token goes to the keyring (see [Secrets](secrets)).

## Microsoft 365 and Outlook.com

`crates/katlendar-core/src/sync/graph.rs`, through Microsoft Graph.

katlendar has its own app registration in Microsoft Entra. Its ID is `graph::CLIENT_ID`, `7d77eefe-6ef2-4727-8915-fadd4c44d9b8`. It is:

- a public client, with no secret;
- open to any account type: work, school and personal;
- set up with the redirect `http://localhost` (Microsoft takes any port with it) and the permission `Calendars.ReadWrite`.

The sign-in uses the `common` tenant, the scope `Calendars.ReadWrite offline_access`, and a `login_hint` with the address the person typed. Everything is read again every 30 days, so repeating events reach further ahead.

### Bringing your own registration

Someone can type their own client ID in the form that adds a Microsoft account. `graph::client_id(own)` prefers it to the built-in one. The guide explains this under "Use your own app registration", a heading the app links to.

### What the registration needs from the site

- `https://katlendar.date/.well-known/microsoft-identity-association.json` names the app's ID. It is in the site's `public/.well-known/`, and `public/_headers` serves it as JSON. Microsoft reads it to show katlendar.date as the publisher's domain.
- The registration's branding links to the privacy statement and the terms on katlendar.date.

If the Microsoft client ID ever changes, change it in both places: `graph::CLIENT_ID` and the `.well-known` file.

## Google Calendar

`crates/katlendar-core/src/sync/google.rs`, through Google's CalDAV address, `https://apidata.googleusercontent.com/caldav/v2/<email>/user`. The labels events carry are missing there, so they are read from Google's Calendar API (`google::API`). When they can't be read, the events still come.

katlendar has its own OAuth client with Google, of the type "Desktop app", in the Google Cloud project "katlendar". It works like Microsoft's:

- `google::CLIENT_ID` is the built-in client, and `CLIENT_SECRET`, private to `google.rs`, is its secret.
- `google::client_id(own)` prefers an ID the person brought, and falls back to the built-in one.
- `google::app()` uses the built-in secret only when the built-in ID is used. That secret is never kept in the keyring.

The sign-in:

- The scope is `https://www.googleapis.com/auth/calendar`. Google's CalDAV takes nothing narrower.
- It asks for `access_type=offline` and `prompt=consent`, so Google always hands back a refresh token.
- Signing out calls `google::revoke`, so the token stops working at Google too.

### The client secret

Google gives a Desktop client a secret but treats it as no secret: every copy of the program carries it, and the sign-in is protected by PKCE and the loopback answer instead. It is in the code on purpose.

GitHub's push protection still flags it. If you change it, allow the push at the unblock address GitHub prints, or through `gh api` on the repo's `secret-scanning/push-protection-bypasses`.

### A Google client of your own

The Google form on Settings › Calendars has a "Use your own app registration" fold, like Microsoft's, for organisations that allow no outside apps. There the person can paste the client JSON of their own Google Cloud project; `from_client_json` reads the ID and secret out of it. A brought secret is kept in the keyring beside the refresh token (`google::pack`). The guide explains this under "Use your own app registration" on its Google Calendar page.

While a project of one's own is in Testing mode, Google ends its sign-ins after 7 days. Publishing the project to production fixes that.

### Verification

Google has not yet verified katlendar's brand and its use of the calendar scope. Until it does, people see an "unverified app" warning when they sign in, and at most 100 people can sign in with the built-in client. Verification needs the privacy statement and terms on katlendar.date (see [The website](website#privacy-statement-and-terms)).

## Proton

`crates/katlendar-core/src/sync/proton.rs`, `proton_srp.rs` and `proton_keys.rs`. **This is unofficial.** Proton publishes no calendar API for other programs. The code follows what Proton's own open-source clients do (WebClients, go-proton-api, go-srp).

- It talks to `https://mail.proton.me/api`.
- It signs in with SRP, ported from go-srp (MIT), and asks for the second factor when the account has one.
- Events are end-to-end encrypted. The password opens the account's keys, those open each calendar's key, and that opens the events. The `pgp` crate decrypts and encrypts them.
- The password itself is never kept.
- It names itself to Proton as `Other`. `KATLENDAR_PROTON_APPVERSION` sets another name, should Proton start refusing that one.

Because the API isn't public, Proton can change it without notice. The live check covers Proton end to end; run it after any change here (see [Testing](testing#live-checks)).

When Proton answers with error 9001, it wants a check that the person is human. While signing in, the app opens that check in the browser, and the person then presses the sign-in button again. During a later sync it can't, so it asks them to sign out and sign in again.

## Nextcloud

`crates/katlendar-core/src/sync/nextcloud.rs`. Nextcloud is reached over CalDAV, with a sign-in through the browser ("Login Flow v2"). The person signs in on the server's own page, and the server hands katlendar an app password of its own. The main password is never seen.

## Todoist

`crates/katlendar-core/src/sync/todoist.rs`, through Todoist's API v1 with the person's own API token. Each project is a task list. Tasks are read through the Sync endpoint, which hands back only what changed since the last read, and written as commands to the same endpoint.

## ClickUp

`crates/katlendar-core/src/sync/clickup.rs`, through ClickUp's API v2 (`clickup::API`) with the person's own personal token. The token is pasted on Settings › Calendars and kept in the keyring only once ClickUp has accepted it. It is sent as it is, with no "Bearer" in front, and only to ClickUp. One ClickUp account can be connected at a time.

Each List is a task list named "Space / List", whether it is in a folder or not. Archived Lists are left out. A List the person may only view or comment on is read-only.

**What syncs both ways:** the name, the description as Markdown, the due day, the priority, the time estimate, tags, and whether the task is done.

- A status of the type `closed` or `done` counts as done. Ticking a task gives it the List's closed status, and unticking its first open one. A List without such a status refuses the change.
- An update sends only the fields that differ from the server's copy kept in `Task.raw`. Tags can't be set that way, so each one added or removed is a request of its own.
- ClickUp gives no versions. A task whose `date_updated` is no longer the one read here has changed there, and the server wins (see [Sync](sync#writing-back)).
- When the answer to a new task was lost, the next sync looks for a task of that name made since `Task.sending`, so the task isn't made twice.

**What doesn't sync:** due times, repeats, custom fields, assignees, sprint points, checklists, dependencies and attachments. They stay in ClickUp as they are; a due time is kept as long as the day isn't changed here. A place or a repeat set here stays here. Subtasks come in as tasks of their own; `Task.parent_href` keeps the parent's id, only to draw them under it. It is never sent.

**Limits:**

- ClickUp doesn't report deleted tasks. Most reads ask only for what changed, and each List is read whole again once a day (`WHOLE_EVERY_SECS`), so a task deleted there can take up to a day to go away here.
- ClickUp allows most plans 100 requests a minute. Its answer to one too many counts as `RateLimited`, and the account is tried again later.

**Tests:** the ones in `clickup.rs` check single requests against a stand-in server. `crates/katlendar-core/tests/clickup.rs` runs whole syncs against a stand-in that keeps its tasks the way ClickUp does. `crates/katlendar-core/tests/clickup_live.rs` does the same with the real ClickUp, by hand (see [Testing](testing#live-checks)).

## GitHub

`crates/katlendar-core/src/sync/github.rs`, through GitHub's REST API. It only reads. The person signs in to katlendar's GitHub App (`github::CLIENT_ID`) with a code, through `oauth::device`, or pastes a token of their own. A sign-in is kept in the keyring as `google::pack` writes it, which is how `open_account` tells it from a token. The app sees only where it is installed: the sign-in waits for that, and a sync that gets an empty list and finds no installation fails instead of dropping tasks. There is one task list, `github::ASSIGNED`: the open issues and pull requests assigned to the person, and the pull requests that wait for a review by the person, by name and not by team. The last have the tag `github::REVIEW_TAG`.

- `GET /issues` names everything assigned and open. An issue known here and missing there is asked for by itself, at the address in `Task.href`: closed means done, open but assigned to others means it leaves, a redirect means it moved or its repository was renamed, and 404 or 410 means it is gone. Any answer that can't be read fails the whole read and changes nothing.
- Which issues to ask for comes from the tasks themselves (`Data::mirrored_open`), not from a saved sync state, so an undo or a restored backup can't leave a task behind or bring it in twice.
- A task is known by GitHub's numeric `id`. When a moved issue has a new one, `Delta.renamed` hands the task over.
- The due date is that of the milestone, `milestone.due_on` as a date in UTC, until the person's own differs from what a sync gave: `Seen.own_due` then keeps it theirs. A date that only scheduling gave (`DueBy::Scheduling`) makes way for the milestone's.
- `Task.raw` holds a `Seen`: the title, labels, link and whether it is closed, as GitHub said last. `model/mirrored.rs` takes over only what changed since, so what the person set stays.
- Reviews come from `GET /search/issues`, which can lag, leave things out (`incomplete_results`) and ends at 1,000. It is only a pointer: a pull request that is new here is looked at before it becomes a task, and one the search no longer names is looked at before its task is ticked or goes. The task is done when the person sent a review after the last `review_requested` event that names them.
- A list that is no longer made is folded into the other one (`Data::fold_mirrored`), so tasks keep what was planned. Test builds had one for reviews.
- The person's own pull requests join the list when a reviewer asks for changes. `review:changes_requested` still names one after a new review was asked for, so each reviewer's last review and `requested_reviewers` decide.
- The search has its own rate limit and its own wait, and a failure there goes into `Delta.trouble`: the account says so, the rest is taken in, and nothing backs off. The same goes for one pull request that can't be read.
- After a rate limit nothing is sent before the time GitHub names in `Retry-After` or `X-RateLimit-Reset`.

**Tests:** `crates/katlendar-core/tests/github.rs` runs whole syncs against a stand-in GitHub.

## Obsidian

`crates/katlendar-core/src/sync/vault/` reads and writes the notes themselves. There is no server and no secret. What the formats look like, with sources, is in the app's `docs/research/obsidian-vaults.md`.

A chosen folder is one account with one task list. `VaultOptions` says what is a task. `Task.raw` keeps the task's text as last read, and `Task.etag` where it stands. No marks are added to notes: a task that moved or was renamed is found again by its text.

| File | Does |
|---|---|
| `line.rs` | one task line: the box, the Tasks plugin's marks, tags |
| `props.rs` | a note's properties, changed one at a time without rewriting the others |
| `read.rs` | finds the tasks in a note |
| `merge.rs` | brings two changes of the same lines together |
| `files.rs` | walks the folder, reads, writes, keeps the daily copies |
| `mod.rs` | the provider |

**Rules for writing.** These are people's own notes, so keep to them:

- Change only the task's lines or properties. Every other byte stays.
- Write only a file that has been quiet for two seconds (`SETTLE`). Write to a file beside it, read the note again, compare, then rename.
- Never delete or rename a note, follow a link out of the vault, or read `.obsidian`.
- A task is dropped only when two looks in a row miss it. A missing or empty folder is an error, not an empty list.

There is no file watcher. The folder is looked at every minute (`VAULT_LOOK_S`), when the window gets the focus, and after an edit. Only files whose size or time changed are read again.

**Tests:** `crates/katlendar-core/tests/support/sample_vault.rs` makes a vault full of awkward notes, and `tests/vault_whole.rs` changes every task in it and compares all files byte for byte. To get that vault for trying things out, with 3,000 more notes:

```bash
cargo run -p katlendar-core --example sample_vault -- /tmp/vault 3000
```

## CalDAV and subscriptions

Any other CalDAV server works with an address, a user name and a password (`crates/katlendar-core/src/sync/caldav.rs`). A calendar link (`.ics`) can be subscribed to, read only; the app reads it again from time to time (see [Sync](sync#when-sync-runs)).

## Trademarks

katlendar is not made by, affiliated with or supported by any of these services. The forms that connect Todoist, ClickUp, GitHub and Obsidian say so in the app, and so do their guide pages. Check a service's terms before adding one.
