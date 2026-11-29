---
title: Microsoft 365 and Outlook
description: Connect Outlook.com or Microsoft 365 calendars so they sync both ways.
---

Works for personal accounts (Outlook.com, Hotmail, Live) and for work or school accounts (Microsoft 365). Events you add or change in Katlendar show up in Outlook, and the other way round.

## Sign in

1. Open **Settings › Calendars** and, under **Integrate your calendars**, click **Microsoft**.
2. Type your Microsoft address.
3. Click **Sign in with Microsoft…**. Microsoft's own sign-in page opens in your browser.
4. Sign in and click **Accept**. Katlendar asks only to read and change your calendars.

Back in Katlendar, your Outlook calendars appear under **Manage integrations** and in the calendar list. The sign-in is kept in your desktop's keyring, so you don't sign in again.

> [!note] If your copy of Katlendar asks for an **Application (client) ID** and has no **Use your own app registration** fold, it comes from before Katlendar had its own registration with Microsoft. [Update](https://katlendar.date/download), or follow [Use your own app registration](#use-your-own-app-registration).

## When it goes wrong

| What you see | What to do |
| --- | --- |
| "Need admin approval" | Your organisation decides which apps may read work calendars. Ask your IT team to allow Katlendar, or use a [read-only link](subscriptions#google-and-microsoft). |
| The browser page says it can't reach `localhost` after you accept | Go back to Katlendar and click **Sign in with Microsoft…** again; a firewall or VPN may have blocked the hand-over. |
| Signed in, but no calendars | Remove the account under **Manage integrations** and sign in again, accepting every permission. |

> [!tip] No sign-in at all? A [read-only link](subscriptions#google-and-microsoft) shows your Outlook calendar in Katlendar, but changes made in Katlendar don't go back to Outlook.

## Use your own app registration

You don't need this to use Katlendar. It is for organisations that allow only apps they register themselves, and for copies of Katlendar from before it had its own registration. It takes about ten minutes in Microsoft's admin pages.

### 1. Open the app registrations

Open [Microsoft Entra admin center → App registrations](https://entra.microsoft.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade)
and sign in.

- **Work or school account:** you can usually register apps yourself. If
  you see "you do not have access", ask your IT admin, or use the steps
  below with a personal account instead.
- **Personal account only:** registering an app needs a Microsoft Entra
  directory, which you get by signing up for an
  [Azure free account](https://azure.microsoft.com/free/). No paid service
  is needed. Then come back to the link above.

If Azure says *"You're not eligible for an Azure free account"* or *"Your
current account type is not supported"*:

- The free offer is only for people new to Azure. A card, phone number or
  address used on Azure before, even under another Microsoft account, is
  turned down. Try a card and number never used there.
- A Microsoft account made from a Gmail or other non-Microsoft address
  can count as the wrong kind of account. Sign up with an Outlook.com
  address instead.
- Pick **Pay-As-You-Go** instead of the free offer. It asks for a card,
  but registering an app costs nothing; you are billed only for Azure
  services you start, and this needs none.
- If none of that works, use a [read-only link](subscriptions#google-and-microsoft)
  instead.

### 2. Register the app

1. **New registration**.
2. Name: `katlendar`.
3. Supported account types: **Any Entra ID Tenant + Personal Microsoft
   accounts** (older pages call it *Accounts in any organizational
   directory and personal Microsoft accounts*). Pick this even if you only have one
   kind of account; the narrower choices fail with `AADSTS700016` or
   `AADSTS50020` for the other kind.
4. Redirect URI: platform **Public client/native (mobile & desktop)**,
   address `http://localhost` (exactly that: `http`, no port, no slash).
5. **Register**.

### 3. Add the calendar permission

1. In the new app: **API permissions** → **Add a permission** →
   **Microsoft Graph** → **Delegated permissions**.
2. Tick **Calendars.ReadWrite** → **Add permissions**.

`User.Read` is there already; leave it. `offline_access` is asked for at
sign-in, so you don't have to add it.

### 4. Copy the ID

On the app's **Overview** page, copy **Application (client) ID**. It
looks like `1a2b3c4d-…`. Don't copy the Directory (tenant) ID next to it.

### 5. Sign in with it

1. In Katlendar: **Settings › Calendars** → **Microsoft**, and open **Use your own app registration** (older copies show the box straight away).
2. Fill in your Microsoft address and paste the Application (client) ID.
3. Click **Sign in with Microsoft…**, sign in in the browser and accept.

The same registration can sign in several of your Microsoft accounts. Its ID is kept in Katlendar's data file, the sign-in in your desktop's keyring.

### When your own registration goes wrong

| What you see | Why | Fix |
| --- | --- | --- |
| `AADSTS50011` (redirect URI mismatch) | The redirect isn't `http://localhost` under the mobile & desktop platform | Authentication → add platform **Mobile and desktop applications** → `http://localhost` |
| `AADSTS7000218` (client secret required) | The redirect was added under the **Web** platform | Remove the Web one; add it under **Mobile and desktop applications** |
| `AADSTS700016` (app not found) | You pasted the tenant ID, or the account types are too narrow | Paste the Application (client) ID; set account types as in step 2 (Authentication → Supported account types) |
| `AADSTS50020` (account not in tenant) | Account types set to this directory only | Same as above |
| "Need admin approval" | Your organisation doesn't let users approve apps | Ask an admin to grant consent on **API permissions** → **Grant admin consent** |
| Signed in, but no calendars | `Calendars.ReadWrite` wasn't added | Add it (step 3), then remove and add the account again in Katlendar |
