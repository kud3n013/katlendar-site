---
title: Sync
description: How calendars and task lists stay in step with servers, from the Provider trait to the background thread.
---

Sync has two halves:

- `crates/katlendar-core/src/sync/`, in the core, knows how to talk to each kind of server. Its `SyncEngine` (in `engine.rs`) decides which accounts and calendars are due, makes the work as `Job`s, and takes what they report into `Data`. It knows nothing about the window.
- `src/syncing/` is the window's side: it asks for a sync at the right moments, signs in, runs the jobs on background threads and shows what came of them.

## Provider

Every kind of server is a `Provider` (in `crates/katlendar-core/src/sync/mod.rs`). All its calls block, so they only ever run on a background thread.

| Call | What it does |
|---|---|
| `list_calendars` | the calendars and task lists on the account (`RemoteCalendar`) |
| `pull` | new, changed and deleted events since `state`, as a `Delta` |
| `pull_tasks` | the same for tasks |
| `home`, `forget_home` | where the calendars were found, kept so the next sync skips the search |
| `save_native`, `save_task_native` | write an event or task in the server's own format |
| `get` | read one item |
| `put` | write an item as iCalendar, guarded by a `Guard` |
| `delete` | delete an item, if its `etag` still matches |

Only `list_calendars` and `pull` must be written. The others have a default that does nothing or answers that it can't be done, so a provider implements only what its server offers.

A `Delta` carries `upserts`, `tasks`, `deletes` and `changed` addresses, plus the new `state` and `ctag`. When `full` is set, `upserts` (or `tasks`, for a task list) is everything there is, and anything missing from it is gone. A `window` limits that to a range of dates: events outside it are left as they are. `labels` holds the event labels of a Google calendar.

## Writing back

`push` sends a list of `PushJob`s and returns a `PushResult` for each one. A write is guarded:

- a new item is written only if nothing is at its address yet;
- a changed item is written only if the server still has the version that was read;
- if the server gives no versions, the write goes through. ClickUp's provider compares the time of the last change instead.

When the server's copy changed or went in the meantime, **the server wins**: its copy stays in place, and the edit made here is kept as a separate copy: a task's in the Inbox, an event's in the first own calendar. An event deleted here that changed on the server stays.

## Providers

| File | Server | Reads | Writes |
|---|---|---|---|
| `caldav.rs` | any CalDAV server: iCloud, Nextcloud, Radicale, Google's CalDAV | events and tasks | `put`, `delete` |
| `google.rs` | Google Calendar, over CalDAV with an OAuth token; event labels over Google's Calendar API | events | as CalDAV |
| `graph.rs` | Microsoft 365 and Outlook, over Microsoft Graph | events | `save_native`, `delete` |
| `todoist.rs` | Todoist, over its v1 sync API with the person's own token | tasks | `save_task_native`, `delete` |
| `clickup.rs` | ClickUp, over its API v2 with the person's own token | tasks | `save_task_native`, `delete` |
| `github.rs` | GitHub, over its REST API with a sign-in to katlendar's GitHub App or the person's own token | tasks assigned to them, their pull requests to change, and reviews they are asked for | nothing |
| `vault/` | an Obsidian vault: a folder of notes on this computer | tasks | `save_task_native`, `delete` |
| `proton.rs` | Proton Calendar, over Proton's own API | events | `save_native`, `put`, `delete` |
| `nextcloud.rs` | Nextcloud's Login Flow v2, which hands back an app password | | |
| `oauth.rs` | the browser sign-in Google and Microsoft share, and GitHub's sign-in with a code | | |

A subscribed feed is a provider too (`IcsFeed`, in `mod.rs`). It can only be read, and always whole.

Proton writes only to the person's own calendars. Shared calendars, calendars where they are a guest, and repeating events stay read-only. See [Integrations](integrations#proton) for how sign-in works.

## Errors

`SyncError` says why a sync failed:

| Variant | Meaning |
|---|---|
| `Auth` | the server refused the sign-in |
| `Conflict` | the item changed on the server since it was read |
| `TokenExpired` | the server forgot the sync state; everything is read again |
| `RateLimited` | the server is busy; it is tried again later |
| `Gone` | nothing is at that address |
| `Network` | the server couldn't be reached |
| `Other` | anything else |

`SyncError::text` gives the words the person sees. `sync::account_error` (in `engine.rs`) adds what to do for each kind of account, such as "sign out, then sign in once more".

## When sync runs

| When | Constant |
|---|---|
| every 15 minutes | `SYNC_EVERY_S` |
| 2 seconds after a change made here | `PUSH_AFTER_S` |
| on coming back to the window, at most once a minute | `SYNC_ON_FOCUS_S` |

`poll_sync` watches these moments, on every frame; while the window is minimised or closed to the tray, the regular sync goes on only if notifications are on, so nobody is reminded of a meeting that has moved. A calendar or account that keeps failing waits longer each time: `SyncEngine::back_off` doubles the wait, up to four hours. A Nextcloud browser sign-in is waited for 5 minutes (`NEXTCLOUD_WAIT_S`).

## The window's side

| File | What it does |
|---|---|
| `syncing/mod.rs` | `in_background`, `run_job`, and `SyncDone`, what a background thread hands back |
| `syncing/connect.rs` | subscribing, signing in and out, moving private links into the keyring |
| `syncing/run.rs` | `sync_feed`, `sync_account`, `pull_account`, `sync_all`, `sync_due`: each asks the engine for a job and runs it |
| `syncing/edits.rs` | `note_edits`: on each save, the core's `Shadow` marks what changed and puts deletes in the outbox |
| `syncing/take.rs` | `poll_sync`: take in the `SyncDone` messages; `SyncEngine::take` merges what a job reported into the data |
| `syncing/tests.rs` | tests of the above |
| `syncing/live.rs` | checks against real servers, off by default (see [Testing](testing#live-checks)) |

Access tokens live in memory only (`TokenCache`, in the core's `engine.rs`). Refresh tokens and passwords live in the keyring.

## Adding a kind of server

1. Write a `Provider` in `crates/katlendar-core/src/sync/`. Implement only the calls the server offers.
2. Add a flag to `Account`, and its name and logo to `Account::service` and `Account::icon`.
3. Open it in `sync::open_account`, and sign in from `syncing/connect.rs`.
4. Add its words to `account_error`.
5. Put sample answers in `crates/katlendar-core/src/sync/fixtures/` and test against them, or let a stand-in server in the test give them, as `clickup.rs` does.
6. Write its guide page on the site, and update the [privacy statement](website#privacy-statement-and-terms): a new server is a new place data goes.
