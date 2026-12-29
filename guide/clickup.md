---
title: ClickUp
description: Bring your ClickUp lists in as task lists that sync both ways.
---

Each ClickUp List comes in as a [task list](tasks#task-lists) named *Space / List*, and stays in step both ways: tasks you add, change, finish or delete here are sent to ClickUp. Lists inside folders come in too. ClickUp holds tasks, not events, so nothing is added to the calendar, and time-tracking entries are not shown.

## Connect

1. In ClickUp, open your [API token settings](https://app.clickup.com/settings/apps). Make a personal API token there and copy it. It starts with `pk_`. ClickUp's button is called **Generate** or **Create token**.
2. In Katlendar, **Settings › Calendars**, at the top, click **ClickUp**.
3. Paste the token and click **Connect**.

Every List the token can reach comes in, except archived ones. A List you may only view or comment on is read-only here.

The token is kept in your desktop's keyring, and only once ClickUp has accepted it. Anyone with it can read and change your tasks, so don't share it. You can connect one ClickUp account at a time.

Once connected, the [planner](planner) plans ClickUp tasks like any other.

## What syncs

These sync both ways:

- The task's name and description. The description is Markdown.
- The due day.
- The priority: ClickUp's Urgent, High, Normal and Low become Katlendar's priorities.
- The time estimate, which becomes the task's duration for planning.
- Tags.
- Done. A task whose status is in ClickUp's Done or Closed group is ticked here. Ticking a task moves it to its List's closed status, such as *Complete*. A List with no closed status can't take the tick. Unticking moves it back to the List's first open status.

When a task changed on both sides, ClickUp's version is kept, and the change you made here is saved as a copy in your Inbox. A change that was not sent yet when its List was deleted or archived in ClickUp is kept in your Inbox too.

## What stays in ClickUp

- **Due times.** Katlendar syncs the due day, not the time. If you don't change the day, the time in ClickUp is kept.
- **Repeats.** ClickUp's repeat settings are not read or written. A repeat you set in Katlendar stays on this computer.
- **Other fields.** Custom fields, assignees, sprint points, checklists, dependencies and attachments are left as they are in ClickUp, but not shown here.
- **Subtasks** in ClickUp come in as tasks of their own, shown under their parent in its list. Which task a subtask belongs to can only be changed in ClickUp.

## Limits

- A task deleted in ClickUp can take up to a day to go away here. ClickUp doesn't report deletions, so Katlendar reads every List in full about once a day.
- ClickUp allows most plans 100 requests a minute. The more Lists you have, the slower they sync.

## Sign out

**Sign out and remove**, under [Manage integrations](accounts#manage-integrations), takes the ClickUp lists out of Katlendar and deletes the token from your keyring. This doesn't cancel the token in ClickUp. You manage your tokens in ClickUp's own settings.

> [!note] Katlendar is not created by, affiliated with, or supported by ClickUp.
