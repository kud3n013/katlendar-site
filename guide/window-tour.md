---
title: Tour of the window
description: What each part of the Katlendar window does.
---

![The Katlendar window: the task panel on the left, the calendar on the right](/guide/img/window.webp)

The window has two halves: the **task panel** with your to-do list, and the **calendar**.

## The task panel

Your open tasks, grouped two ways:

- **By due date** at the top: **Overdue**, **Due today**, **Due tomorrow** and **Due soon**.
- **By list** below: **Inbox** and the [task lists](tasks#task-lists) you make, such as **Work**.

Each task shows its due date, length, priority and tags as small chips. A task that already has time on the calendar shows when, such as **Today, 13:00**.

The tags along the top filter the panel: click `#admin` to see only those tasks. The sliders button beside the title chooses which groups are shown and how tasks are sorted; the button beside it folds or unfolds every list.

{Ctrl+S} folds the panel away and brings it back. In the folded panel, hover over a list or click its icon to keep it open. With the keyboard, use {Tab} to reach a list, {Enter} or {Space} to open it and {Esc} to return to its icon. In a task row, {Tab} reveals the edit and delete buttons. {Left} and {Right} make the panel narrower or wider when its edge has the focus. In a narrow window the panel folds by itself when the days would get too narrow to read, and comes back when there is room. Its side of the window is set under [Task panel position](appearance#task-panel-position).

## The tool bar

Along the bottom of the task panel:

| Button | What it does |
|---|---|
| **+** | Makes a new task list |
| Shuffle | [Plan my tasks](planner): fits open tasks into free time |
| Magnifier | [Search](command-bar#search) your events and tasks, and run [commands](command-bar) ({Ctrl+F} or {Ctrl+K}) |
| ? | Help: this guide, the [keyboard shortcuts](shortcuts) and [Send feedback](privacy#send-feedback) |
| Cog | [Settings](settings-general) ({Ctrl+,}) |

An undo button joins them while there is something to take back ({Ctrl+Z}).

![The help button and its menu, beside the settings cog](/guide/img/help-menu.webp)

## The calendar

At the top: **Today** ({T}), between the arrows that move a week back or forward, and the dates you are looking at; click them to go to another date. On the right, the layers button shows and hides [calendars](calendars#the-calendars-menu) and refreshes them from your [accounts](accounts), and the menu beside it switches between the [views](views).

On the calendar you see three kinds of [block](blocks):

- **Events**, such as *Team sync*, filled with their calendar's colour.
- **Task sessions**, such as *Review the budget*, with a tick box.
- **Frames**, such as *Deep work* and *Quick wins*: pale bands of time kept for a kind of work.

Open tasks also appear in the all-day row of the day they are due, with a flag.

## The tray icon

While Katlendar runs, its icon sits in the system tray. Click it to show the window, or to hide it when it shows. Its menu has:

- **Open Katlendar**
- **New event** and **New task**, the same as {C} and {Ctrl+T}
- the [focus timer](focus-timer) while it runs, with **Pause**, **Skip the break** and **Stop the timer**
- **Quit**, which closes Katlendar for good

Closing the window hides it to the tray; [Close to tray](settings-general#close-to-tray) turns that off. On GNOME the icon needs the *AppIndicator and KStatusNotifierItem Support* extension; without a tray, closing the window quits.

Opening Katlendar again while it runs, from the app menu or a shortcut, takes over from the copy that runs: that copy saves and quits, and a fresh window opens. If something is being edited there (an editor, a task being typed), it stays and comes to the front instead, with a note to finish there first.

## Dark mode

Press {\} to switch between light and dark, or choose under [Theme](appearance#theme).

![The same window in dark mode](/guide/img/window-dark.webp)
