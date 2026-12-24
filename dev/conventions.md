---
title: Conventions
description: The house rules every change follows: siblings, settings helpers, words, the guide and permanent web addresses.
---

Follow these rules in every change, by hand or with an AI helper.

## Siblings

Most features come in pairs: one for events, one for tasks. Before changing either half of a pair, open its **sibling** and match it: placement, row order, spacing, label and tooltip wording, and the helper it is built with.

| Events | Tasks |
|---|---|
| Settings › Active calendars (`page_active`) | Settings › Task lists (`page_lists`) |
| Default calendar | Default task list |
| the event editor (`event_form`) | the task editor (`task_form`) |
| the Event tab of the new block window (`dlg_create`) | its Task tab |

Both settings pages are in `src/settings/collections.rs`, topped by `collection_top`. The editors sit side by side in `src/dialogs/`, as `event_form.rs` and `task_form.rs`.

A change is finished when a picture of each sibling shows the same layout (see [Testing](testing#screenshots)). A new feature with an events half and a tasks half gets both, built alike.

## Settings helpers

Build settings rows from the helpers in `src/settings/mod.rs` (`collection_top` is in `src/settings/collections.rs`):

| Helper | What it draws |
|---|---|
| `page_top` | a page's title, and a line on what it is for |
| `heading` | the title of a part of a page |
| `row` | a named setting with its tooltip and (i) |
| `combo` | a dropdown |
| `add_row` | a name field with a "+ Add …" button |
| `collection_top` | title, description, default picker and add row |
| `row_lead` | the show box and colour button in front of a calendar's or list's name |
| `color_button` | that colour button alone, as on the Tags page |

When two pages need the same widget, it becomes a helper there.

## Words

Every text a person reads goes through `crates/katlendar-core/src/strings.rs`:

| Call | Use it for |
|---|---|
| `tr("Save")` | plain text |
| `trf("Could not reach the server ({}).", &[&e])` | text with values filled in; `{n}` picks a value by number, and `{{` is a plain brace |
| `trn(n, "{} open task", "{} open tasks", &[&n])` | text that counts something, so 1 reads "1 open task" |
| `later("…")` | text in a `const` table, translated when it is shown |

`strings::english(text)` gives back the English words. Settings rows use it for their guide link.

There are no translations yet. Each will be a file in a folder named `strings`, beside `strings.rs`, and an entry in `CATALOGS`. The language comes from `KATLENDAR_LANG`, then `LC_ALL`, `LC_MESSAGES` and `LANG`.

Write words the way the rest of the app does: plain, short, and saying what to do next.

## The guide

A feature that works in an unusual way gets an (i) beside its name. A new (i) or settings row needs its heading on the guide page, and the heading goes into `REQUIRED`. See [Guide links](guide-links).

A change people can see also needs its guide page updated, in the site repo.

## Web addresses

The app links only to addresses on `katlendar.date`. Copies already installed keep them forever, so they never change or go away. The site sends each one on to wherever its page lives.

| Address | In the app |
|---|---|
| `https://katlendar.date/releases.json` | `update::FEED` |
| `https://katlendar.date/download` | `update::RELEASES_PAGE` |
| `https://katlendar.date/help/google`, `/help/microsoft` | older copies' sign-in guides; the site sends them to the guide |
| `https://katlendar.date/guide/` | `guide::HOME` |
| `https://katlendar.date/guide/<page>/#<heading>` | `guide::url` |
| `https://katlendar.date/api/feedback` | `feedback::ENDPOINT` |
| `https://katlendar.date/issues/new` | `feedback::GITHUB_ISSUES` |

A new link in the app gets a new address on katlendar.date and a row in the site's [README](https://github.com/kud3n013/katlendar-site#addresses-the-app-relies-on), which holds the full list.

The exceptions are addresses of other services the app talks to: GitHub's API as the update check's fallback, sign-in pages, and calendar and map servers.

## Commits and pull requests

- Work on a branch and open a pull request to `main`.
- CI runs `cargo test` on Linux and `cargo check` on Windows and macOS. It must pass before merging.
- Keep `.claude/` out of git.
