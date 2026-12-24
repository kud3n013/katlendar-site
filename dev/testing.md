---
title: Testing
description: The test suite, the sibling test, pictures of the window and the checks against real servers.
---

## Run the tests

```bash
cargo test
```

This runs the tests of the app and of the packages in `crates/`, more than 450 of them. Many sit at the bottom of the file they test, in a `tests` module. Larger groups have a `tests.rs` beside the code, or a file in a package's `tests/` folder. Tests that draw the window use `egui_kittest` and run headless, so they need no screen.

CI (`.github/workflows/ci.yml`) runs on every pull request:

| System | What runs |
|---|---|
| Ubuntu | `cargo test --locked -- --test-threads=1` |
| Windows, macOS | `cargo check --locked` |

It skips changes that touch only `site/`, `docs/` or Markdown files.

## The sibling test

`settings::tests::calendars_and_task_lists_pages_line_up` draws Settings › Active calendars and Settings › Task lists headless. It fails when their rows are in a different order or at different heights.

Each new pair of sibling pages goes into this test. See [Siblings](conventions#siblings).

## Screenshots

To look at the window without touching your own data, take a picture:

```bash
KATLENDAR_SHOW_SETTINGS=lists cargo run -q -- --screenshot /tmp/lists.png
```

A picture:

- uses sample data (`Data::sample`) and saves nothing;
- skips the lock, so it runs beside your open copy;
- waits for map tiles and takes the picture at frame 120.

Open the PNG to check it. An AI helper can read it too.

### Test aids

Each aid is an environment variable that sets the window up before the picture. These are most of them; `src/testaid.rs` lists every one.

| Aid | What it does |
|---|---|
| `KATLENDAR_NOW=2026-11-11T10:30` | the current time |
| `KATLENDAR_WINDOW=760x480` | the window size |
| `KATLENDAR_THEME=light` or `dark` | the theme |
| `KATLENDAR_FONT=<family>` | a font other than the system's |
| `KATLENDAR_SLOT=<minutes>` | the grid slot length |
| `KATLENDAR_PANEL_RIGHT` | the task panel on the right |
| `KATLENDAR_NARROW` | as if the window were narrow |
| `KATLENDAR_DAYS=3` | show that many days |
| `KATLENDAR_NAV=<n>`, `KATLENDAR_NAV_DAYS=<n>` | turn that many pages, or move that many days |
| `KATLENDAR_DEMO_ACCOUNT` | a signed-in account with calendars and lists |
| `KATLENDAR_GREY` | scheduled tasks are done and every frame skips tomorrow |
| `KATLENDAR_BUFFERS` | buffers around each Work event |
| `KATLENDAR_BLOCKS=dynamic` | blocks painted as gradients of their colours |
| `KATLENDAR_SHOW_MENU=<name>` | a menu, shown in a window |
| `KATLENDAR_SHOW_SETTINGS=<page>` | a settings page: general, appearance, active, lists, tags, colours, planner, frames, quick, calendars, maps, mcp, shortcuts or info |
| `KATLENDAR_SETTINGS_QUERY`, `KATLENDAR_SHORTCUT_QUERY` | text typed into the settings or shortcut search |
| `KATLENDAR_SUB_KIND=<n>`, `KATLENDAR_SUB_URL=<url>` | the integration being set up, and a subscription address |
| `KATLENDAR_SHOW_CREATE[=frame]`, `KATLENDAR_CREATE_AT=15` | the new block window open, its block at that hour |
| `KATLENDAR_SHOW_FRAME` | the first frame's editor open |
| `KATLENDAR_SHOW_EDIT=<n>` | the editor of the nth block open |
| `KATLENDAR_SHOW_NEWTASK=<list>` | a new task, as that list's + opens it |
| `KATLENDAR_QUICK=<text>` | the new task bar (Ctrl+T) with that typed in |
| `KATLENDAR_LIST_EDIT=<list>`, `KATLENDAR_NEW_LIST` | a list's editor, or the new-list window |
| `KATLENDAR_DRAG="title@x,y"` | a task, or a colour priority row, held as if dragged |
| `KATLENDAR_MORPH=<0..1>` | the task panel part way between the rail and open |
| `KATLENDAR_UPDATE=<version>` | the notice that that version is out |
| `KATLENDAR_GEO=<lat>,<lon>`, `KATLENDAR_PICK[=<words>]` | sample places at that spot; the place picker open |
| `KATLENDAR_MAPS=google` | places from Google Maps, with no key saved |
| `KATLENDAR_REPEAT=<field>` | a repeat field (crep, erep, rep) filled in |

Some only work while a picture is being taken. Read `src/testaid.rs` for the values each one takes.

### Without a screen

On a server or in CI, run the picture under a virtual screen with software drawing:

```bash
LIBGL_ALWAYS_SOFTWARE=1 xvfb-run -a -s "-screen 0 1920x1080x24" cargo run -q -- --screenshot /tmp/shot.png
```

`scripts/cloud-setup.sh` installs the packages this needs.

## Servers you run yourself

Some tests talk to a real calendar server when you give them one. Without the variables, they pass without doing anything.

| Variables | Server |
|---|---|
| `KATLENDAR_TEST_CALDAV`, `KATLENDAR_TEST_USER`, `KATLENDAR_TEST_PASS` | any CalDAV server, such as Radicale on your own computer |
| `KATLENDAR_TEST_NEXTCLOUD` | a Nextcloud server |

## Live checks

Live checks talk to the real services. They are marked `#[ignore]`, so `cargo test` skips them. Run them by hand.

**Proton** uses the account set up in your own copy of katlendar (`src/syncing/live.rs`):

```bash
cargo test -p katlendar live_ -- --ignored --nocapture
```

It makes a test event about a week ahead, named "katlendar map check (delete me)", changes it and deletes it again, also when a step fails. It goes through the same code as the app: the keyring's secret, `open_account`, `sync::push` and `pull`. It only reads `data.json` and `config.json`, so the app may stay open. `KATLENDAR_LIVE_CALENDAR` names the calendar to use; without it, the first one that can be written to. What the map checks found is in `docs/map-checks.md`.

**ClickUp** needs a List that may be written to (`crates/katlendar-core/tests/clickup_live.rs`):

```bash
KATLENDAR_LIVE_CLICKUP_LIST=<list id> KATLENDAR_LIVE_CLICKUP_ACCOUNT=<account id> cargo test -p katlendar-core --test clickup_live -- --ignored --test-threads=1
```

The account ID is that of a ClickUp account in your `data.json`, whose token is read from the keyring. `KATLENDAR_LIVE_CLICKUP_TOKEN` gives a token instead. Only the named List is synced. Every task made there is named "Katlendar live test …" and deleted when its test ends.

No other service has a live check yet.

The keyring check needs a running keyring:

```bash
cargo test keyring_round_trip -- --ignored
```

Run the live checks after changing a provider, the keyring code or the map code.
