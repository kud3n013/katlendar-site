---
title: Blocks
description: Everything on the calendar is a block: a task session, an event or a frame. How to make, move and change them.
---

## Task, event or frame

Whatever you put on the calendar is one of three kinds of **block**. When you draw a new one, the window that opens asks which kind it is.

![The new block window, with Task, Event and Frame at the top](/guide/img/blocks.webp)

| Kind | What it is | Where it lives |
|---|---|---|
| **Task** | Time booked to work on a task. The task stays in your list until you tick it off. | A [task list](tasks#task-lists) |
| **Event** | An appointment: a meeting, a dentist visit, a trip. | One of your [calendars](calendars) |
| **Frame** | Time kept free, usually every week, for a kind of work. The planner fills it with matching tasks. | One of your calendars, but it is never sent to a server |

The difference between a task and an event matters: an event happens at its time whether you are ready or not, while a task is work you have to do and can move. Katlendar can [plan tasks for you](planner); it never moves your events.

> [!tip] One task can have several **sessions**: two hours on Monday and an hour on Wednesday for the same report. Each session is a block of its own; the task tracks how much time is still needed.

## Make a block

- **Draw it.** Press and drag on an empty part of the calendar, or click it once for a block of the [default length](settings-general#default-block-length). Then pick **Task**, **Event** or **Frame**, give it a name and **Save**. If you have typed something, closing the small window asks **Discard unsaved changes?** first.
- **With the keyboard.** {C} makes an event, {B} a frame and {Ctrl+T} a task (see [Quick add](quick-add)).
- **From the task panel.** Drag a task onto the calendar to give it a session. It gets a block as long as the task's duration, or [Default block length](settings-general#default-block-length) if it has none. Dragging a task that is already planned moves its session instead, at the length it has; the message has **Undo**.

A new event goes into your [default calendar](calendars#default-calendar), a new task into your [default task list](tasks#default-task-list).

## Move and resize

Drag a block to move it, also to another day; drag its top or bottom edge to change its length. {Esc} while you drag puts it back.

Dragging the task from the panel moves its session too: the next one still to come, or the one that is on now if there is no other. A session that is over stays where it was, and so does one the [focus timer](focus-timer) is running for; the task then gets a new session. For a second session, copy the one it has ({Ctrl+C}), then right-click where you want the other and choose **Paste here**.

Drag a task session onto the task panel to unschedule it: the task stays in your list, and the message has **Undo**. An event let go there stays where it was.

Blocks snap to 15 minutes. Change that with [Time dragging resolution](settings-general#time-dragging-resolution), or press {[} and {]} to change how finely the grid is drawn.

{Ctrl+Z} undoes the last change. What a sync brought in since stays. If the same detail was changed on the server since, the server's version stays too.

## Details at a click

Click a block once to see its details in a small card beside it: its name, when it is, and where, its calendar (or for a task session its list, due date, priority and tags), and its notes. The buttons at the top **Edit** it, **Duplicate** an event into a new one, and **Delete** it; for a task session they **Unschedule session** or delete the task. Click elsewhere or press {Esc} to close the card.

Double-click a block to go straight to its editor.

## The block menu

Right-click a block to see what you can do with it. For a task session:

![The menu of a task session, with the Planner section](/guide/img/block-menu.webp)

- **Colour dots** recolour the block.
- **Edit…** opens the editor (or double-click the block, or press {E}).
- **Copy task session** copies it ({Ctrl+C}); right-click an empty spot and choose **Paste here**.
- **Replan session** opens a menu of its own, with the next three.
- **Reschedule this session** ({Shift+R}) moves it to the next free time.
- **Complete & schedule more time** ({Shift+F}) ticks off this session and books a follow-up.
- **Split & reschedule remaining time** ({Shift+S}) ends the session now and books the rest later.
- **Flexible task** allows the planner to move it to make room for more important work. See [Flexible tasks](planner#flexible-tasks).
- **Unschedule session** takes it off the calendar; the task stays in your list. A due date the task only got from being put on the calendar goes with its last session; one you set yourself [stays](settings-general#automatically-assign-due-dates).
- **Delete task** deletes the task and takes its sessions off the calendar.

For an event, the menu offers the colour, **Edit…**, **Copy event**, [**Skip event**](events#skip-one-time) and **Delete event**; for a repeating event, **Delete this and following** and **Delete all events** too. An event from a [read-only calendar](subscriptions) can only be copied or skipped; **Side notes…** lets you keep notes of your own on it, which stay on your computer.

## The editors

Double-click a block to edit it.

A new start time keeps the length. For an event or a task session, an end before the start is on the next day: 22:00 to 01:00 is three hours. A frame ends by midnight.

An editor shows one thing at a time. If it has unsaved changes when you open another task, event or frame in it, it asks **Discard unsaved changes?** first. **Discard** or **Save** then opens the new one; **Keep editing** stays where you are. Closing an editor with unsaved changes asks the same.

### Task session editor

![The task editor, with Earliest start highlighted](/guide/img/task-editor.webp)

Besides the time, a task has a **Due** date (type it, pick it with the calendar button, or click **Today** or **Tomorrow**), **Priority**, **Duration** (how long the whole task takes), **List**, **Colour**, **Tags**, **Location**, **Repeat** and **Notes**. Two fields are only for the planner:

- **Earliest start**: the planner leaves the task alone until this day. See [Earliest start](tasks#earliest-start).
- **Flexible**: see [Flexible tasks](planner#flexible-tasks).

Under the fields, a line such as *Scheduled 45m · still needed 0m* shows how much of the task's duration has a session.

### Event editor

![The event editor, with the Buffer row highlighted](/guide/img/event-editor.webp)

An event has a **Calendar**, **Colour**, **Location**, **Repeat** and **Notes**. **Buffer** keeps time free before and after it; see [Buffer time](planner#buffer-time).

### Frame editor

See [Frames](frames#make-a-frame).
