---
title: Tasks
description: Tasks, task lists, due dates and priorities, and how a task differs from its time on the calendar.
---

A **task** is something you have to do. It lives in the task panel until you tick it off. To work on it, you give it one or more **sessions**: blocks of time on the calendar. See [Blocks](blocks#task-event-or-frame).

## Add a task

- {Ctrl+T} opens the [new task bar](quick-add): type the task and its details in one line.
- Draw a block on the calendar and pick **Task**.
- In the task panel, open a list's menu to add a task to that list.

## What a task has

| Field | What it is for |
|---|---|
| **Due** | The day it must be done by: type it, pick it with the calendar button, or click **Today** or **Tomorrow**. The task panel groups tasks by it, and the [planner](planner) plans the soonest first. |
| **Priority** | High, medium, low or none. Shown as `!High` on the task. |
| **Duration** | How long the whole task takes. The planner books this much time. |
| **List** | The [task list](#task-lists) it belongs to. |
| **Tags** | Words such as `#admin` for grouping across lists. See [Tags](tags). |
| **Location** | A place; see [Places](places). |
| **Repeat** | A task that comes back: once you tick it off, its due date moves on and it opens again. |
| **Notes** | Anything else, written in Markdown. Its checklist is the task's [subtasks](#subtasks). |
| **Earliest start** | See [below](#earliest-start). |
| **Flexible** | See [Flexible tasks](planner#flexible-tasks). |

Click anywhere on a task's row in the panel to see its details beside it: its list, due date, length, when it is planned, priority, tags and notes. Click its three dots, or right-click it and choose **Edit…**, to open it. Opening another task while one has unsaved changes [asks first](blocks#the-editors). Tick its box to complete it.

Double-click a task's name to rename it right there: type the new name and press {Enter}, or {Esc} to keep the old one. Clicking elsewhere keeps what you typed.

## Order your tasks

Drag a task by its name up or down its list: it lifts out of its place and a space opens where it will land. Let go there and the list keeps that order. Let it go among another list's tasks to move it to that list, at that place; let it go on the list's name to just move it there. Drag it onto the calendar instead to book a session, or to move the one it has.

Your order shows while the panel's options menu sorts by **My order**, the way it opens. Sorted by due date or importance, the lists follow those instead and dragging only moves tasks between lists and onto the calendar.

## Earliest start

The planner leaves a task alone until this day. Use it for work you cannot start yet: *Write the summary* once the meeting on Thursday is over, or *Renew passport* no sooner than a month before it expires.

The task still shows in your list, and you can still put it on the calendar yourself.

## Notes

A task's notes, and an event's, are Markdown. In the editor, the details card and the task panel they show formatted: `**bold**`, `*italic*`, `~~struck~~`, code between backticks, headings (`# Title`), lists, quotes (`> …`), code blocks and links. Click the notes in the editor to change the text; click anywhere else and they show formatted again.

While you type, pressing {Enter} at the end of a list item starts the next one, and {Enter} on an empty item ends the list. {Shift+Enter} starts a plain new line.

### Subtasks

Each line of a task's notes written as a checklist item is a **subtask**:

```
- [ ] Count the hours
  - [x] November
  - [ ] December
- [x] Fill in the template
```

A `[ ]` at the start of a line works too, as do `*`, `+` and numbered items. The box needs some words after it. A sign in the box, such as the `[/]` some Obsidian notes use, stays until you tick or untick that line; `[-]`, cancelled, counts as done.

A line indented by two or more spaces, or by a tab, is under the one above it. Subtasks can have subtasks of their own, as deep as you like.

- In the editor, click **+ Add subtask** under the notes to start a new one, or type the line yourself. In the task panel, right-click the task and choose **Add subtask**.
- To add one under another, right-click that one and choose **Add one under this**. {Enter} then goes on with the next, {Tab} puts the one you are typing a level deeper, {Shift+Tab} a level back, and {Esc} stops.
- Tick a subtask's box in the editor, in the details card, or in the task panel: the `1/3` chip under a task unfolds its subtasks there.
- The arrow before a subtask folds what is under it. The count behind its words, such as `2/5`, says how many of all those under it are done.
- Drag a subtask up or down, in any of those places, to put it in another order. Drag it to the side to change its level: the others move apart to show where it will land. All that is under it goes along. **Indent** and **Outdent** in its right-click menu do the same.
- Double-click a subtask's words in the task panel to change them, as you rename a task, or choose **Rename** in its right-click menu. **Delete** there also deletes what is under it.
- Ticking a subtask ticks only that one, not those under it.
- A repeating task's next time starts with its subtasks unticked.

Subtasks are kept as plain text in the notes, so every service the task syncs with keeps them, and ticking one changes only its `[ ]` to `[x]`. A subtask has no due date or length of its own: make a step that needs one a task.

## Due dates and the calendar

- An open task with a due date gets a flag even if it has no session; the flag is red once the task is overdue. Look in the all-day row in Day and Week, or beside **Due** in Agenda. In Month, click the flag to open the day and see the tasks due. Turn that off with [Due dates on the calendar](settings-general#due-dates-on-the-calendar).
- Drag that flag to another day to change the due date, or into the day's hours to book a session, or to move the one it has.
- When you put a session after the due date, Katlendar can move the due date for you; see [Move task due date](settings-general#move-task-due-date).

## Task lists

Lists group tasks by area: *Work*, *Home*, *Errands*. **Inbox** is always there and catches tasks with no list.

![Settings › Task lists](/guide/img/settings-lists.webp)

Under **Settings › Task lists** you can:

- Click a list's icon to change its colour and icon; the list's colour can paint its tasks' blocks (see [Colours](tags#colours)).
- Rename it by editing its name.
- Add a list: type a name and click **+ Add list**.
- Remove a list: point at it and click **Remove**, or use **Remove** in the list's menu in the task panel. Its tasks are kept and go to your [default task list](#default-task-list), or to the Inbox if you removed the default one. A note says how many went where, and offers **Undo**.

A list from a synced account (a [CalDAV](caldav) server, [Todoist](todoist) or [ClickUp](clickup)) or an [Obsidian](obsidian) vault syncs both ways. The [GitHub](github) list is only read. To leave out the tasks a CalDAV calendar holds, untick **tasks too** beside it under **Settings › Calendars**. Todoist, ClickUp and GitHub bring in all their lists, until you sign out.

If a list is deleted on its server, it goes away here too. Tasks you changed or added that were not sent yet are kept in your Inbox, with their blocks.

### Default task list

A new task goes to this list unless you pick another.

## Plan one list

Open a list's menu in the task panel and choose **Plan this list** to plan only its tasks. See [Plan my tasks](planner).
