---
title: Accounts and integrations
description: Bring in calendars and task lists from Google, Microsoft, CalDAV servers, Nextcloud, Proton, Todoist, ClickUp, GitHub, Obsidian and calendar links.
---

Katlendar works on its own, with calendars and lists kept on your computer. To see the calendars you already have elsewhere, connect them under **Settings › Calendars**.

![Settings › Calendars](/guide/img/settings-calendars.webp)

At the top of that page, pick a kind:

| Kind | Syncs | Guide |
|---|---|---|
| **Calendar feed** | Read-only | [Subscriptions](subscriptions) |
| **CalDAV** | Both ways | [CalDAV and Nextcloud](caldav) |
| **Nextcloud** | Both ways | [CalDAV and Nextcloud](caldav#nextcloud) |
| **Google** | Both ways | [Google Calendar](google-calendar) |
| **Microsoft** | Both ways | [Microsoft 365 and Outlook](microsoft-365) |
| **Proton** | Both ways, with limits | [Proton Calendar](proton) |
| **Todoist** | Tasks, both ways | [Todoist](todoist) |
| **ClickUp** | Tasks, both ways | [ClickUp](clickup) |
| **GitHub** | Tasks, read-only | [GitHub](github) |
| **Obsidian** | Tasks, both ways, with the notes on your computer | [Obsidian](obsidian) |

"Both ways" means a change you make in Katlendar is sent to the account, and a change made elsewhere comes in.

## Manage integrations

Each connected account is listed under **Manage integrations**. For each of its calendars you choose:

- **Show and sync this calendar**: untick to leave it out entirely.
- **Bring the tasks kept in this calendar in as a task list**: for servers that keep tasks in calendars, such as Nextcloud.

**Sync now** fetches changes at once; {R} refreshes every account. **Sign out and remove** disconnects an account and forgets its sign-in. It asks first and says what goes from Katlendar, and whether some changes were not sent yet. What is in your account stays there. You can't undo signing out, but you can sign in again. An Obsidian vault has no sign-in, so there it is **Disconnect and remove**.

## When a sync fails

A warning sign stands at the top of the calendar, beside the layers button, until syncing works again. Hover over it to see which account or calendar is not up to date, why, and when it was last read. Click it to open **Settings › Calendars**.

## Where sign-ins are kept

Passwords, tokens and private links go into your desktop's keyring (GNOME Keyring, KWallet, macOS Keychain or Windows Credential Manager), never into Katlendar's files. See [Privacy](privacy#where-your-data-is-kept).

> [!note] On Linux without a running keyring, Katlendar can keep them in a file instead: turn on **Keep passwords in a file when no keyring is running** on the same page.

GitHub, Microsoft and Proton renew their sign-in now and then. If a renewed one can't be saved, a message says so, and the reason stands under the account in **Manage integrations**. The account goes on working while Katlendar is open, and Katlendar tries to save it again at every sync. Fix the cause before you quit, for example by starting a keyring, or you may have to sign in again.
