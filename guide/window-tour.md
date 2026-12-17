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

Each task shows its due date, length, priority and tags as small chips. A task that already has time on the calendar says **scheduled**.

The tags along the top filter the panel: click `#admin` to see only those tasks. The sliders button beside the title chooses which groups are shown.

{Ctrl+S} folds the panel away and brings it back. Its side of the window is set under [Task panel position](appearance#task-panel-position).

## The tool bar

Along the bottom of the task panel:

| Button | What it does |
|---|---|
| **+** | Makes a new task list |
| Shuffle | [Plan my tasks](planner): fits open tasks into free time |
| Magnifier | [Search](command-bar#search) your events and tasks ({Ctrl+F}) |
| Prompt | The [command bar](command-bar) ({Ctrl+K}) |
| ? | The list of [keyboard shortcuts](shortcuts) |
| Book | Opens this guide |
| Cog | [Settings](settings-general) ({Ctrl+,}) |

![The guide button sits beside the settings cog](/guide/img/guide-button.webp)

## The calendar

At the top: the refresh button (syncs your [accounts](accounts)), the arrows to move a week back or forward, and the button to jump to today ({T}). The menu on the right switches between the [views](views).

On the calendar you see three kinds of [block](blocks):

- **Events**, such as *Team sync*, filled with their calendar's colour.
- **Task sessions**, such as *Review the budget*, with a round tick box.
- **Frames**, such as *Deep work* and *Quick wins*: pale bands of time kept for a kind of work.

Tasks that are due but not yet scheduled appear in the all-day row with a flag.

## The tray icon

While Katlendar runs, its icon sits in the system tray. Click it to show the window, or to hide it when it shows. Its menu has:

- **Open Katlendar**
- **New event** and **New task**, the same as {C} and {Ctrl+T}
- **Quit**, which closes Katlendar for good

Closing the window hides it to the tray; [Close to tray](settings-general#close-to-tray) turns that off. On GNOME the icon needs the *AppIndicator and KStatusNotifierItem Support* extension; without a tray, closing the window quits.

Opening Katlendar again while it runs, from the app menu or a shortcut, takes over from the copy that runs: that copy saves and quits, and a fresh window opens. If something is being edited there (an editor, a task being typed), it stays and comes to the front instead, with a note to finish there first.

## Dark mode

Press {\} to switch between light and dark, or choose under [Theme](appearance#theme).

![The same window in dark mode](/guide/img/window-dark.webp)
