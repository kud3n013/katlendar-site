---
title: Obsidian
description: Bring the tasks in your Obsidian notes in as a task list that syncs both ways.
---

Katlendar can read the tasks in an Obsidian vault, or in one folder of it, and show them as a [task list](tasks#task-lists). It stays in step both ways: tasks you add, change, finish or delete here are written into your notes. It works on the files on your computer, so there is no account and nothing is sent anywhere. Obsidian doesn't have to be running.

## Connect

1. In **Settings › Calendars**, at the top, click **Obsidian**.
2. Choose the folder of your vault, or one folder in it. To get several task lists from one vault, connect several of its folders one by one. A folder inside one you connected already is refused, so that no task comes in twice.
3. Choose [what is a task](#what-is-a-task), and click **Connect**.

Connecting only reads your notes. Nothing is written until you change a task here.

## What is a task

You choose this when you connect. To change it later, open **What is a task** under the vault in [Manage integrations](accounts#manage-integrations). At least one of the first two settings stays on.

### Notes as tasks

A note with the task tag, in its text or its properties, is one task. The note's title is the task's name, its text is the task's notes, and its checkboxes are the [subtasks](tasks#subtasks). A tag on a checkbox line doesn't make the whole note a task.

### Checkboxes as tasks

A `- [ ]` line in any note is a task. What is indented under it is its notes and subtasks, at any depth.

- **With the task tag**: only lines such as `- [ ] #task Call the plumber`.
- **All**: every checkbox.
- **None**: no lines, only notes.

Checkboxes in code blocks and comments are left out.

### Task tag

The tag that makes a note or a checkbox a task: `task`, unless you change it. Tags inside it count too, such as `#task/home`.

### Note for new tasks

Tasks you add to this list in Katlendar are written as lines at the end of this note, which is made when there is none. With **Checkboxes as tasks** set to **None**, each new task gets a note of its own instead.

## What syncs

| | On a line | In a note's properties |
|---|---|---|
| Name | the text | `title`, or the file's name |
| Done | `- [x]` | `status` |
| Due day | `📅 2027-01-15` | `due` |
| Earliest start | `🛫`, or `⏳` when there is none | `scheduled` |
| Priority | `🔺 ⏫ 🔼 🔽 ⏬` | `priority` |
| Tags | `#tag` | `tags` |
| Length | | `timeEstimate`, in minutes |

These are the marks of the Tasks plugin and the property names of the TaskNotes plugin. You need neither plugin. Marks in the other form, `[due:: 2027-01-15]`, are read too, and stay in the form they have.

Ticking a repeating line (`🔁 every week`) adds the line for the next time above it, as the Tasks plugin does. This works for rules such as *every day*, *every 2 weeks* and *every month when done*. For any other rule, and for a note with a `recurrence` property, Katlendar takes the tick back and says so: tick it in Obsidian.

The times you plan for a task stay in Katlendar and are not written to the note.

## Open in Obsidian

A task's card and its right-click menu have **Open in Obsidian**, which opens the note the task is in.

## How your notes are kept safe

- Only the task's own lines or properties are changed. Everything else in the note stays as it is, down to the last character.
- Katlendar never deletes or renames a note. Deleting a task that is a line removes the line and what is indented under it. Deleting a task that is a note only takes the task tag off it.
- A note that was changed in the last two seconds is left alone until it is quiet, so Katlendar doesn't write while Obsidian does.
- Before Katlendar first changes a note each day, it keeps a copy of it for at least 30 days. The copies are in the `vault-backups` folder beside `data.json` ([where that is](privacy#where-your-data-is-kept)), sorted by day. To go back, copy the note from there into your vault.
- When another program saves a note in the same moment as Katlendar, the other program's text stays, and a copy of it goes into `vault-backups` too, with a code after the note's name. On Windows, and on drives where this isn't possible, such as NTFS drives, a save in that very moment can in rare cases be lost.

When a task changed on both sides, the changes come together where they can: a new name from here and a new date from there both stay. When the same thing changed on both sides, the note's version is kept, and the change you made here is saved as a copy in your Inbox.

## Limits

- Changes made in Obsidian show up within a minute, or as soon as you come back to Katlendar's window. {R} looks at once.
- When a task is gone from the notes, Katlendar looks twice before it lets go of it, so this can take a minute longer.
- When the folder is missing, on a disk that isn't plugged in for example, its tasks stay here until it is back.
- Links to files and folders outside the vault are not followed. Hidden folders, and the copies sync programs make of a note in conflict, are not read.
- Read-only notes are read, but not changed.
- A note has no exact place for everything. *Highest* comes in as High, and *lowest* as Low. The note keeps its own word until you change the priority here.

## Disconnect

**Disconnect and remove**, under [Manage integrations](accounts#manage-integrations), takes the task list out of Katlendar. Your notes stay as they are, and so do the copies in `vault-backups`, which you can delete yourself.

> [!note] Katlendar is not created by, affiliated with, or supported by Obsidian, or the makers of the Tasks and TaskNotes plugins.
