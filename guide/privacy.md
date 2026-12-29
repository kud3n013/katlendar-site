---
title: Privacy and your data
description: Where Katlendar keeps your calendars, tasks and passwords, and what it sends over the internet.
---

Katlendar has no account and no server of its own. Your calendars and tasks stay on your computer, and go only to the accounts you connect and to the [agents and scripts](mcp) you set up.

![Settings › Info](/guide/img/settings-info.webp)

## Where your data is kept

**Settings › Info** shows the exact folders.

| What | File | Usually |
|---|---|---|
| Calendars and tasks | `data.json` | Linux: `~/.local/share/katlendar/` · Windows: `%APPDATA%\katlendar\` · macOS: `~/Library/Application Support/katlendar/` |
| Settings and shortcuts | `config.json` | Linux: `~/.config/katlendar/` · Windows and macOS: beside `data.json` |
| Map pictures, to download them once | `tiles` folder | Linux: `~/.cache/katlendar/` · Windows: `%LOCALAPPDATA%\katlendar\` · macOS: `~/Library/Caches/katlendar/` |
| Passwords, tokens, private links | Your desktop's keyring | GNOME Keyring, KWallet, macOS Keychain, Windows Credential Manager |
| Token of the [local HTTP API](mcp#local-http-api) | `api-token` | Beside `data.json`, once you have used that API |
| Which [reminders](notifications) were shown or snoozed | `reminders.json` | Beside `data.json` |
| Copies of [Obsidian](obsidian#how-your-notes-are-kept-safe) notes, from before Katlendar changed them | `vault-backups` | Beside `data.json`, once a note was changed. Kept for at least 30 days |

Links of subscribed calendars other than Proton's are kept in `data.json` as plain text.

To back up, copy the two files. To move to another computer, copy them over and sign in to your accounts again.

### When a file can't be read

A damaged file, or one that this version doesn't know, is copied first, to `data.json.unreadable` or `config.json.unreadable`, and a notice in the window says so. Katlendar then starts with an empty calendar. Nothing is deleted on your servers: sign in again and your synced calendars fill up. Of the settings, only those that can't be read go back to their defaults.

If a newer version of Katlendar wrote the file, install that version, close Katlendar, and put the copy in place of `data.json`, under that name.

A file that can't be opened just now, because its permissions or another program are in the way, is left as it is. Katlendar saves nothing over it, and the notice stays until you start it again.

The password file, `secrets.json`, is treated the same way, if you let Katlendar keep one. A damaged one is copied to `secrets.json.unreadable`, which only you can read, and what was kept in it has to be connected again. The copy may still hold passwords, so delete it once you no longer need it.

> [!tip] **Carry it on a USB stick.** Make a folder named like the program with `.home` after it, beside it: `katlendar.exe.home` beside `katlendar.exe`. Katlendar then keeps everything in that folder instead.

> [!warning] On Linux without a running keyring, you can choose to keep passwords in a file (see [Accounts](accounts#where-sign-ins-are-kept)). A Proton link then stays in `data.json` too, and it holds the keys to that calendar, so keep the file private.

## What is sent, and where

- **Your accounts.** Events and tasks go straight between your computer and the accounts you connected. For Google, Katlendar uses its CalDAV address, and reads the labels of your events through Google's Calendar API.
- **An Obsidian vault.** Nothing is sent: Katlendar reads and writes the notes in the folder you chose, on your computer.
- **Agents and scripts.** See [below](#agents-and-scripts).
- **Place search.** What you type in a **Location** field, and the area the map shows, go to the search service you chose. See [Places](places).
- **Updates.** See below.
- **Feedback.** Only when you press **Send report**. See [Send feedback](#send-feedback).

[Reminders](notifications) are not sent anywhere: Katlendar gives them to your own system, which shows them and may keep them in its list of notifications. To keep names of events and tasks out of them, turn off [Show names](notifications#show-names).

Nothing else: no usage statistics, no crash reports.

## Agents and scripts

An AI agent, a script or a widget can use your calendar through Katlendar. See [AI agents and scripts](mcp).

| Way in | On by default | Can change data |
|---|---|---|
| MCP server, for AI agents | No: an agent has it only once you add Katlendar to that agent | Yes |
| Command line, `katlendar-cli` | Yes, for any program that runs under your user account | Yes: tick off a task, change its subtasks, plan tasks, run the focus timer |
| Local HTTP API | No: turn it on in **Settings › MCP**, or run `katlendar-cli serve` | No |

The HTTP API answers only on this computer, and gives out your data only to a request that carries its token.

They can read the titles, times, places and notes of your events and tasks, and details a service sent along, such as an event's address there. This includes the events and tasks from Google and your other accounts. Of a Todoist or ClickUp task they get everything the service sent, which can include names and email addresses of people on it. Of a task from an Obsidian vault they get its lines, where its note is, and for a note that is a task the whole note with its properties. Katlendar does not hand out your passwords or sign-in tokens. A change to a calendar or list that syncs goes to its service at the next sync.

> [!warning] An agent that runs in the cloud sends what it reads to its provider. That provider's own terms and privacy policy then apply, so read them before you connect it.

## Check for updates

When on, Katlendar asks on start and twice a day whether a newer version is out. It fetches only the list of releases, from `katlendar.date` (or GitHub when that can't be reached); nothing about you or your calendars is sent. When there is one, a note offers to open the [download page](https://katlendar.date/download).

Turn it off under **Settings › Info**.

## Send feedback

**Send feedback…** in the help (?) menu opens a form to report a problem, suggest an improvement or ask a question. Nothing is sent until you press **Send report**. Then what you wrote goes to `katlendar.date`, which emails it to the developer, together with:

- the email address you gave, if any, so the developer can reply;
- a picture, if you attached or pasted one;
- if **Include technical details** is ticked: the Katlendar version, your operating system, your processor type, your language and the view you were in.

Never your calendars, events, tasks or accounts. If you close the form with something you have not sent, it asks **Discard unsaved changes?** first. Each report gets a reference such as `KAT-7F3M2Q`; quote it if you write again.

If the report can't be sent, your text stays in the form. You can copy it, open it as an email draft, or open it as a GitHub issue. GitHub issues are public, so leave out anything personal.
