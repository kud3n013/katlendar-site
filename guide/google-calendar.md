---
title: Google Calendar
description: Connect your Google calendars so they sync both ways.
---

Katlendar has no sign-in registration of its own with Google yet. Until it has, you make one, once, in your own Google account, and paste its ID into Katlendar, as [Use your own app registration](#use-your-own-app-registration) shows. It takes about five minutes and costs nothing. Your calendar data still goes only between your computer and Google: the registration just tells Google's sign-in page which program is asking.

> [!tip] In a hurry? A [read-only link](subscriptions#google-and-microsoft) needs no registration, but changes made in Katlendar don't go back to Google.

## Use your own app registration

You need a Google account. No billing account is needed.

### 1. Make a project

1. Open the [Google Cloud console](https://console.cloud.google.com/) and
   sign in with the Google account whose calendars you want.
2. Use the project picker at the top → **New project**. Any name works,
   for example `katlendar`. Make sure the new project is selected before
   going on.

### 2. Switch on the CalDAV API

Katlendar talks to Google over CalDAV, so this is the one API it needs.

1. Open the [CalDAV API page](https://console.cloud.google.com/apis/library/caldav.googleapis.com).
2. Click **Enable**.

You do *not* need the "Google Calendar API".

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

1. In Katlendar: **Settings › Calendars**, under **Integrate your calendars**, click **Google**. If your copy shows a **Use your own app registration** fold, open it.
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
| `invalid_client` | The ID or secret was cut off when copying | Paste the downloaded JSON instead |

### Why make your own

A registration built into the app has to be reviewed by Google before everyone can use it, and Google could switch it off for everyone at once. One of your own answers only to you. The same client can sign in several of your Google accounts: publish the app, or add each address as a test user.

The client ID is kept in Katlendar's data file. The sign-in itself (and the client secret) is kept in your desktop's keyring.
