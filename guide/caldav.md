---
title: CalDAV and Nextcloud
description: Connect Fastmail, Nextcloud, Radicale, Baïkal and other CalDAV servers.
---

CalDAV is the open standard most calendar servers speak. Katlendar brings their calendars in and keeps them in step both ways: what you change here is sent to the server.

> [!note] Repeating events from a CalDAV server can't be changed in Katlendar yet. Change them on the server, or in its own app.

## CalDAV

For Fastmail, Radicale, Baïkal, mailbox.org, iCloud and other servers.

1. **Settings › Calendars**, under **Integrate your calendars**, click **CalDAV**.
2. Fill in the server address, your user name and a password.
3. Click **Connect**.

Use an **app password**, made in the server's security settings, not your main password. It is kept in your desktop's keyring.

## Nextcloud

Only the server's address is needed.

1. **Settings › Calendars**, click **Nextcloud**.
2. Type your server's address, such as `https://cloud.example.org`.
3. Click **Sign in with Nextcloud…**. Nextcloud's own sign-in page opens in your browser.

Nextcloud hands Katlendar an app password of its own, which goes into your keyring. You can revoke it in Nextcloud's security settings at any time.

## Tasks from the server

Nextcloud and many CalDAV servers keep tasks in calendars. Under **Manage integrations**, tick **Bring the tasks kept in this calendar in as a task list** to see them in the task panel. They sync both ways, like events.
