---
title: GitHub
description: See the issues and pull requests assigned to you, the changes reviewers want from you and the reviews you are asked for as tasks, and plan time for them.
---

The open issues and pull requests assigned to you on GitHub come in as tasks, in a [list](tasks#task-lists) of their own called **GitHub**. So do your own pull requests when a reviewer asks for changes. Pull requests that wait for your review come into the same list, with the tag `review`. Katlendar only reads GitHub: nothing you do here changes anything there.

## Connect

1. In Katlendar, **Settings › Calendars**, at the top, click **GitHub**, then **Sign in with GitHub…**.
2. Katlendar shows a short code and copies it, and GitHub's page opens in your browser. Paste the code there and approve.
3. The first time, a second page opens. Pick your account or an organisation, choose **All repositories** or only the ones you want to see here, and click **Install**.

Katlendar notices by itself when you are done. It may only read issues and pull requests, not your code. The sign-in is kept in your desktop's keyring and renews itself; after six months without Katlendar you sign in again. You can connect one GitHub account at a time.

### More repositories or organisations

Under **Settings › Calendars › GitHub**, click **Choose repositories on GitHub** and pick another account or organisation, or change what you chose. In an organisation, an owner may have to approve it.

Katlendar only sees repositories you chose. An issue assigned to you in someone else's project, where you can't install it, doesn't come in this way. A token may see it.

### Use a token instead

1. On GitHub, [make a fine-grained token](https://github.com/settings/personal-access-tokens/new?name=Katlendar&description=Reads+what+is+assigned+to+me+or+waits+for+my+review&issues=read&pull_requests=read). This link fills in the name and the permissions.
2. Under **Resource owner**, pick yourself, or the organisation whose issues you want to see.
3. Under **Repository access**, pick **All repositories**, or only the ones you want to see here.
4. Under **Permissions**, check that **Issues** and **Pull requests** are set to **Read-only**. It needs nothing else.
5. Click **Generate token** and copy the token.
6. In Katlendar, **Settings › Calendars › GitHub**, open **Use a token instead**. Paste the token and click **Connect**.

The token is kept in your desktop's keyring, and only once GitHub has accepted it. Anyone with it can read those issues, so don't share it.

### When GitHub asks you to connect again

A token expires after the time you picked when you made it. Sign in, or paste a new token, in the same place: it replaces the old one, and your tasks keep their due dates and blocks. Don't sign out first, because that removes the tasks.

Changing from a token to signing in works the same way. Tasks from repositories you didn't choose for Katlendar leave the list.

## Which token to make

No single kind of token sees everything:

| Token | What it can't see |
|---|---|
| **Fine-grained** (recommended) | Anything of a second owner: it covers you or one organisation. Repositories where you are an outside collaborator. Organisations that block these tokens, or have not approved yours yet. |
| **Classic**, with the `repo` scope | Organisations that block these tokens, and those with single sign-on until you authorise the token for them. |

A classic token sees all your organisations at once, but it can also **change** everything you can change on GitHub, because GitHub has no read-only one for private repositories. Katlendar doesn't use that, but whoever gets hold of the token could. Make one only if you need several owners in one list.

When something is missing from the list, Katlendar or the token usually can't see it. GitHub doesn't say so.

## What comes in

- The title.
- The labels, as [tags](tags). A label of several words is joined with hyphens: `good first issue` becomes `good-first-issue`.
- The tag `review`, while a pull request waits for your review.
- A link back to GitHub, in the notes.
- The due date, if the issue or pull request is in a milestone with one. See [below](#milestones).

The text of the issue and its comments stay on GitHub.

## What stays yours

The due date, duration, priority, notes, your own tags and the blocks you plan are only in Katlendar, and syncing leaves them alone. The [planner](planner) plans these tasks like any other. If you rename a task, your title stays until the title changes on GitHub.

### Milestones

An issue in a milestone with a date is due that day. When the milestone's date moves, or the issue goes to another milestone, the due date follows.

Once you set, change or remove the due date in Katlendar, it is yours: the milestone no longer changes it. Tasks that already had a due date keep it, unless they only got it from being scheduled. A milestone that was closed on GitHub gives no date.

## When a task is done

- **Closed or merged on GitHub:** the task is ticked here. If the issue is opened again, so is the task.
- **You sent your review**, whether you approved, commented or asked for changes: the task is ticked. If you are asked again, the same task opens again, with its due date and notes.
- **Ticked here:** the task is done here only. The issue stays open on GitHub.
- **No longer assigned to you, or your review is no longer asked for:** the task leaves the list. Blocks still ahead go with it, and blocks that have begun stay on your calendar as ordinary events. The same happens when the issue is deleted, or when the token can no longer see it.
- **Moved to another repository**, or the repository renamed: it stays the same task, with a new link.

A task from GitHub can't be moved to another list. It can't be deleted while its issue is open or your review is wanted, because it would come back. Tick it off instead.

## Changes to your own pull requests

When a reviewer asks for changes in a pull request you opened, it comes into the **GitHub** list. The task is ticked once you have asked them for a new review, or they approved, or their review was dismissed. With several reviewers, that goes for each one who asked for changes. If changes are wanted again, the same task opens again. It also does when a reviewer answers your new request with only a comment, because it is your turn then.

A pull request that is also assigned to you stays open in the list until it is merged or closed.

## Reviews

Pull requests where you are asked for a review by name have the tag `review`, which tells them from your own work. A request to a team you are in doesn't come in.

A pull request that is also assigned to you is one task, without the tag, and stays open until it is merged or closed.

GitHub's search finds these requests, and it can be a little behind. A new request may come in one sync later.

## Limits

- Requests for a review by one of your teams don't come in, only those that name you.
- Projects are not read, so a date set there doesn't become a due date.
- GitHub Enterprise servers with an address of their own can't be connected.

## Sign out

**Sign out and remove**, under [Manage integrations](accounts#manage-integrations), takes the GitHub list out of Katlendar, with what you planned for its tasks, and deletes the sign-in or token from your keyring. This doesn't cancel it on GitHub. There you uninstall Katlendar under [Installed GitHub Apps](https://github.com/settings/installations) and take back the sign-in under [Authorized GitHub Apps](https://github.com/settings/apps/authorizations), or delete the [token](https://github.com/settings/tokens).

> [!note] Katlendar is not created by, affiliated with, or supported by GitHub.
