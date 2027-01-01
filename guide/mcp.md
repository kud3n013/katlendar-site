---
title: AI agents and scripts
description: Let Claude, Codex and other agents read and plan your calendar, and let scripts and widgets read it over HTTP.
---

Katlendar comes with two helpers beside the app: `katlendar-mcp`, which lets AI agents use your calendar, and `katlendar-cli`, for the terminal. Both work the way the window does. While Katlendar is open they go through it, so what they change shows at once and can be undone. While it is closed they read and write the saved data themselves.

Set them up in **Settings › MCP**.

## Agent

Pick the agent you use, and the page shows what to give it:

- **Claude Code**: a command to run once in a terminal. It adds Katlendar to every project. Start a new session afterwards.
- **Claude Desktop**, **Codex**, **Cursor**, **Google Antigravity** and **Hermes**: a snippet to add to the agent's configuration file. The page shows where that file is. Restart the agent after saving it.

Another agent works too if it can start a local MCP server: give it the path of `katlendar-mcp` as the command, with no arguments.

Katlendar never edits these files itself. Copy puts the command or snippet on the clipboard.

Once set up, ask the agent things like "what's on tomorrow?", "find me an hour for the report this week" or "move my open tasks to Monday". It can read your agenda, tasks, calendars and lists, and find free time. It can add and delete events, add, rename, move, tick and delete tasks and their subtasks, plan tasks into your frames, add calendars and lists, and read and control the [focus timer](focus-timer). A change it makes while Katlendar is open is one you can undo in the window.

> [!note] An agent sees the titles, times, places and notes of your events and tasks, and details a service sent along, such as an event's address there. Of a Todoist or ClickUp task it sees everything the service sent, which can include names and email addresses of people on it. Of a task from an [Obsidian](obsidian) vault it sees its lines, and for a note that is a task the whole note with its properties. It does not get your passwords or sign-in tokens. An agent that runs in the cloud sends what it reads to its provider, whose own terms and privacy policy then apply. See [Privacy and your data](privacy#agents-and-scripts).

## The focus timer

Ask an agent to "start the timer for the report", "pause it" or "how long until my break?". In a terminal, `katlendar-cli` does the same:

| Command | Does |
|---|---|
| `katlendar-cli focus` | shows the task, work or break, and the time left |
| `katlendar-cli focus start` | starts it for the task planned now; add a task's id (from `katlendar-cli task list`) for another one |
| `katlendar-cli focus pause`, `continue`, `skip`, `stop` | `skip` ends a break early |
| `katlendar-cli focus off <id>`, `on <id>` | whether it starts by itself for that task |
| `katlendar-cli focus watch` | prints a line at every change, until you stop it |

Put `--json` right after `katlendar-cli` to get JSON.

For a status bar, `watch` can also print a line every so many seconds. This is for a custom module in Waybar with `"return-type": "json"`, and needs `jq`:

```bash
katlendar-cli --json focus watch --every 30 | jq --unbuffered -c \
  '{text: (if .state == "off" then "" else "\(.title) \((.left_s + 59) / 60 | floor)m" end), class: .state}'
```

This one runs a program of yours, `work-begins.sh`, each time a round of work begins:

```bash
katlendar-cli --json focus watch | jq --unbuffered -r '"\(.state) \(.round)"' |
while read -r state round; do
  if [ "$state" = work ] && [ "$round" != "$last" ]; then ./work-begins.sh; fi
  [ "$state" = work ] && last=$round || last=
done
```

A timer starts by the plan only while Katlendar runs, with its window open or in the tray.

## Open an event or a task from a script

A status bar, a launcher or a script of yours can bring the Katlendar window forward with one event or task open in its editor:

| Command | Does |
|---|---|
| `katlendar-cli show event <id>` | opens that event; each time a repeating event happens has an id of its own |
| `katlendar-cli show task <id>` | opens that task |

The ids are in `katlendar-cli --json agenda`, `katlendar-cli --json task list` and the [local HTTP API](#local-http-api). If you have unsaved changes in an editor, Katlendar asks about them first.

Katlendar has to be running, with its window open or in the tray. When it isn't, the command ends with exit code `5`, so a script can start Katlendar and ask again. `4` means that nothing has that id, or that you are filling in a new block, which stays as it is.

On Wayland the desktop decides which window may come to the front. If Katlendar is on another workspace, some desktops only mark its window, and the event or task is open when you go there.

## Local HTTP API

For scripts and desktop widgets that can't use MCP. While it is on, Katlendar answers `GET` requests on `127.0.0.1`, this computer only, with your events, tasks, calendars, lists and focus timer in JSON. Nothing can be changed through it.

### Serve the local HTTP API

Turns the API on. It runs while Katlendar is open, also while the window is in the tray. To serve it without the window, run `katlendar-cli serve` in a terminal.

### Port

The port the API listens on, `7841` unless you change it. Change it when another program uses that port. `katlendar-cli serve --port 9000` picks one for the terminal server.

### Token

Every request but `/v1/health` sends the token from the file the settings page names, beside your data. On Linux:

```bash
curl -H "Authorization: Bearer $(cat ~/.local/share/katlendar/api-token)" http://127.0.0.1:7841/v1/agenda
```

The token is made the first time the API starts. Anyone who can read it can read your calendar, so keep it out of shared folders and scripts you publish. To change it, delete the file and turn the API off and on again.

A web page can't read the API, even one open on this computer: requests from browsers are refused.

### Requests

| Request | Answers with |
|---|---|
| `/v1/health` | `{"ok": true, "version": …}`, no token needed |
| `/v1/agenda?from=2026-12-22&days=7` | the events of those days. `from` is today unless given, `days` 1 to 366, 1 unless given |
| `/v1/tasks?list=<id>&open=false` | tasks. Only open ones unless `open=false`; all lists unless `list` is given |
| `/v1/collections` | your calendars and task lists, with their ids and colours. `read_only` says whether things can be added there |
| `/v1/free-time?from=2026-12-22T09:00&minutes=60` | when the next free time of that length starts, or `null` when there is none in the planner's reach |
| `/v1/focus` | the [focus timer](focus-timer): `state` (`work`, `break` or `off`), `paused`, `task`, `title`, `round`, `until`, `left_s` and more |
| `/v1/focus?rev=4&wait=60` | the same, but only once the timer has changed, or after 60 seconds (300 at most). Give the `rev` of the last answer |

A wrong value answers `400` with an `error` that says which. A missing or wrong token answers `401`.
