---
title: Google Calendar
description: Connect your Google calendars so they sync both ways.
---

Works for Gmail and Google Workspace accounts. Events you add or change in Katlendar show up in Google Calendar, and the other way round.

## Sign in

1. Open **Settings › Calendars** and, at the top, click **Google**.
2. Type your Google address.
3. Click **Sign in with Google…**. Google's own sign-in page opens in your browser.
4. Sign in and allow Katlendar to see and edit your calendars.

Back in Katlendar, your Google calendars appear under **Manage integrations** and in the calendar list. The sign-in is kept in your desktop's keyring, so you don't sign in again. Removing the account in Katlendar also tells Google to forget it.

> [!note] If your copy of Katlendar asks for a **client ID** and has no **Use your own app registration** fold, it comes from before Katlendar had its own registration with Google. [Update](https://katlendar.date/download), or follow [Use your own app registration](#use-your-own-app-registration).

## When it goes wrong

| What you see | What to do |
| --- | --- |
| *"Google hasn't verified this app"* | Google is still reviewing Katlendar. Click **Advanced** → **Go to Katlendar (unsafe)** to go on; Katlendar still gets only your calendars. |
| "Access blocked" or "This app is blocked" | Your organisation decides which apps may read work calendars. Ask your Google Workspace admin to allow Katlendar, or use a [read-only link](subscriptions#google-and-microsoft). |
| The browser page says it can't reach `127.0.0.1` after you allow access | Go back to Katlendar and click **Sign in with Google…** again; a firewall or VPN may have blocked the hand-over. |
| Signed in, but no calendars | Remove the account under **Manage integrations** and sign in again, ticking the calendar permission if Google shows a box for it. |

> [!tip] No sign-in at all? A [read-only link](subscriptions#google-and-microsoft) shows your Google calendar in Katlendar, but changes made in Katlendar don't go back to Google.

## Use your own app registration

You don't need this to use Katlendar. It is for organisations that allow only apps they set up themselves, and for copies of Katlendar from before it had its own registration. It takes about five minutes and costs nothing.

You need a Google account. No billing account is needed.

### 1. Make a project

1. Open the [Google Cloud console](https://console.cloud.google.com/) and
   sign in with the Google account whose calendars you want.
2. Use the project picker at the top → **New project**. Any name works,
   for example `katlendar`. Make sure the new project is selected before
   going on.

### 2. Switch on the two APIs

1. Open the [CalDAV API page](https://console.cloud.google.com/apis/library/caldav.googleapis.com)
   and click **Enable**. Katlendar reads and saves your events through it.
2. Open the [Google Calendar API page](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com)
   and click **Enable**. Katlendar only reads the labels of your events
   through it, because CalDAV leaves them out.

Without the second one your events still sync, but without the names and
colours of their labels.

### 3. Set up the sign-in screen

1. Open [Google Auth Platform → Branding](https://console.cloud.google.com/auth/branding)
   and click **Get started** if asked.
2. App name: `katlendar` (anything works). Support email: your own.
3. Audience: **External**. Contact email: your own. Agree and **Create**.

### 4. Stop the weekly sign-out (recommended)

A project left in **Testing** hands out sign-ins that expire after
7 days, so Katlendar would ask you to sign in again every week. To avoid
that:

1. Open [Audience](https://console.cloud.google.com/auth/audience).
2. Click **Publish app** → **Confirm**.

You do not need Google to verify the app for your own use. The only
difference is that the sign-in page warns that the app is unverified;
see step 6.

If you'd rather stay in Testing, add your own address under
**Test users** on the same page instead, and expect to sign in again
weekly.

### 5. Make the client ID

1. Open [Clients](https://console.cloud.google.com/auth/clients) →
   **Create client**.
2. Application type: **Desktop app**. This matters: other types fail with
   `redirect_uri_mismatch`. Name: anything.
3. Click **Create**. Copy the **Client ID** and the **Client secret**, or
   click **Download JSON**.

### 6. Sign in from Katlendar

1. In Katlendar: **Settings › Calendars** → **Google**, and open **Use your own app registration** (older copies show the boxes straight away).
2. Fill in your Google address. Paste the client ID and client secret,
   or paste the whole downloaded JSON file into the client ID box; Katlendar
   takes both values out of it.
3. Click **Sign in with Google…**. Your browser opens Google's page.
4. If you published the app, Google says *"Google hasn't verified this
   app"*. Click **Advanced** → **Go to katlendar (unsafe)**. This only
   means Google hasn't reviewed a project you made yourself.
5. Allow access to your calendars. The browser says you're signed in and
   Katlendar lists your calendars.

The sign-in is kept in your desktop's keyring. Removing the account in
Katlendar also tells Google to forget it.

### When your own registration goes wrong

| What you see | Why | Fix |
| --- | --- | --- |
| `redirect_uri_mismatch` | The client isn't a Desktop app | Make a new client of type **Desktop app** (step 5) |
| `access_denied` or "has not completed the Google verification process" | The app is in Testing and you aren't a test user | Publish the app (step 4) or add yourself as a test user |
| "CalDAV API has not been used in project…" | The API is off, or it was switched on in another project | Enable it in the same project as the client (step 2) |
| Katlendar asks you to sign in again after a week | The app is still in Testing | Publish it (step 4), then sign in once more |
| Events show, but without the colours of their labels | The Google Calendar API is off in your project | Enable it in the same project as the client (step 2) |
| `invalid_client` | The ID or secret was cut off when copying | Paste the downloaded JSON instead |

The same client can sign in several of your Google accounts: publish the app, or add each address as a test user. The client ID is kept in Katlendar's data file. The sign-in itself (and the client secret) is kept in your desktop's keyring.
