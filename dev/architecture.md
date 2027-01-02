---
title: Architecture
description: A map of the source tree, and how one frame of the app runs.
---

Katlendar is two parts. The window is the `katlendar` package, in `src/`: egui draws it every frame from one `App` value. Everything that isn't drawing (the data, its rules, the planner, sync) is the core, the `katlendar-core` package in `crates/katlendar-core/`, which knows nothing about egui. Anything slow (network, disk work that can wait) runs on a background thread and sends its result back.

`src/main.rs` re-exports most of the core's modules, so the window's code can write `crate::model::Task`.

## One frame

`src/frame.rs` runs a frame in this order:

1. The tray icon and requests from other programs are answered.
2. `poll_sync` (in `src/syncing/take.rs`) takes in what background threads have finished, then starts any sync that is due.
3. `poll_reminders` (in `src/reminding.rs`) shows the reminders that are due and does what was pressed on one.
4. The update check runs if it is due.
5. Keys and mouse navigation are handled.
6. The task panel, the toolbar and the calendar view are drawn, then any open window.

Steps 1 to 4 are in `logic`, which also runs while the window is hidden. The rest is in `ui`. On Linux there is no window while Katlendar is closed to the tray: `main` waits there, and wakes for requests, reminders and the syncs they need.

An edit changes `Data` in memory. `App::save` writes it to disk, and `note_edits` (in `src/syncing/edits.rs`) has the core's `Shadow` (in `crates/katlendar-core/src/edits.rs`) mark what must be sent to a server.

## Background threads

Every background thread starts through `worker::spawn`, which names it `katlendar-<name>`. The name shows up in a debugger and in a panic message, so pick one that says what the thread does.

The window never waits on the network or the keyring. Such work goes to a thread. `App::in_background` runs sync work that way: the thread sends each `SyncDone` message over a channel and wakes the window, which takes it in on the next frame. A thread that can't be started is reported instead of taking the app down.

## Command line, MCP server and HTTP API

The window isn't the only way in. `katlendar-cli` is a command line and `katlendar-mcp` an MCP server for AI agents. Each is a small program of its own in `crates/`, on the same core, and every release package holds both beside the app. They ask the running window over a local socket, and open the data themselves only when no window is running. A local HTTP API lets scripts and widgets read the calendar, and never change it. It is off until it is turned on under Settings › MCP, or run with `katlendar-cli serve`.

The app's repo explains how this fits together in [docs/architecture.md](https://github.com/kud3n013/katlendar/blob/main/docs/architecture.md), and how to set up the MCP server in [docs/mcp.md](https://github.com/kud3n013/katlendar/blob/main/docs/mcp.md).

## Module map

The window, in `src/`:

| Module | What it holds |
|---|---|
| `main.rs` | command-line options, the data lock, window start-up |
| `app.rs` | `App`: what is open, being edited or dragged, and the calendar actions the views and commands share |
| `frame.rs` | one frame of the window, and the screenshot mode |
| `commands.rs` | everything that can be asked for by key, menu or the command bar, and its shortcut |
| `views/` | the calendar: the time grid, the month, the agenda, and right-click menus |
| `panel/` | the task panel (left or right), the rail it folds into, and the toolbar above the calendar |
| `dialogs/` | pop-up windows: the event, task and frame editors, the new block window, the card of details, the command bar, messages |
| `settings/` | the settings window: the row helpers in `mod.rs`, and most pages in a file of their own |
| `syncing/` | the window's side of sync: signing in, running the core's sync jobs, taking in answers |
| `maps/` | tiles, the map widget, place search and the place picker: see [Maps](maps) |
| `controls.rs` | the buttons |
| `markdown.rs` | notes drawn as Markdown |
| `subtasks.rs` | a checklist's rows: fold, drag, type in place |
| `repeat_ui.rs` | the repeat rows of the block window and the editors |
| `theme.rs` | the palette, the colours that mean something, text sizes and corner radii |
| `fonts.rs` | the fonts: the system's text font unless another is picked, with its emoji font behind it |
| `motion.rs` | every animation duration and easing |
| `ids.rs` | egui IDs that are not scoped to one ui, with a test that none clash |
| `guide.rs` | addresses in the guide, and the (i) buttons |
| `tray.rs` | the icon in the system tray |
| `activate.rs` | brings the open window forward on Wayland when another program passes on its leave to |
| `notify/` | shows a system notification and hears what was pressed: `linux.rs`, `windows.rs`, `macos.rs`, and the clock that wakes the app |
| `reminding.rs` | the reminders that are due, as notifications |
| `update.rs` | the update check |
| `feedback.rs` | the feedback form: see [Feedback endpoint](feedback) |
| `testaid.rs` | the `KATLENDAR_*` aids for pictures and checks |

The core, in `crates/katlendar-core/src/`:

| Module | What it holds |
|---|---|
| `model/` | data, preferences, saving and the task planner: see [Data model](data) |
| `sync/` | talking to each kind of server, and deciding what to sync when: see [Sync](sync) |
| `edits.rs` | what changed here since the last sync |
| `reminders.rs` | which events and tasks to remind of, and when |
| `api.rs` | `Command` and `Query`: the changes and reads the window and the other programs share |
| `store.rs` | the data opened without a window |
| `ipc.rs`, `agent.rs` | the local socket, and the client the other programs use |
| `http.rs` | the local HTTP API |
| `focus.rs` | the focus timer: its rules, worked out from saved moments |
| `ics.rs` | fetching and reading calendar feeds, and iCalendar text |
| `tz.rs` | time zone names as servers write them, turned into IANA zones |
| `checklist.rs` | the checklist in a Markdown text, as a tree of any depth |
| `notes.rs` | notes as Markdown, for drawing them |
| `strings.rs` | `tr`, `trf`, `trn` and the translations |
| `secrets.rs` | the keyring |
| `platform.rs` | what differs per system: where files are kept, how a link is opened |
| `autostart.rs` | the entry that starts Katlendar at login: a file and a systemd user unit, a registry value or a launch agent |
| `icons.rs` | glyphs of the icon font (`assets/tabler/tabler.ttf`), which `assets/tabler/build.py` builds from Tabler Icons and a few drawings of its own; the code points are the app's and never change |
| `worker.rs` | named background threads |

## Where to look first

- A new setting: the page's file in `src/settings/`, then a heading on the guide's settings page (see [Guide links](guide-links)).
- A new kind of account: `crates/katlendar-core/src/sync/`, then `src/syncing/connect.rs`.
- Something on the calendar: `src/views/`. In the task list: `src/panel/`.
- Something in the editors: `src/dialogs/event_form.rs` and `src/dialogs/task_form.rs`.
