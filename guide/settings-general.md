---
title: General settings
description: Every row of Settings › General, and what it changes.
---

Open **Settings** with the cog at the bottom of the task panel, or {Ctrl+,}. Each row has an (i): hover it for a short note, click it to come here.

![Settings › General](/guide/img/settings-general.webp)

## Tasks and due dates

### Move task due date

What happens when you put a task's session after its due date: **Always** move the due date to that day, **Ask every time**, or **Never**. When Katlendar asks, the countdown pauses while the pointer is over the question or one of its buttons has keyboard focus.

### Automatically assign due dates

When on, a task with no due date that you put on the calendar gets that day as its due date.

When you unschedule the task's last session, that due date goes too, and **Undo** brings back both. A due date you set yourself stays. When Katlendar can't tell who set it and it is the day of the session, it asks whether to remove it. Repeating and finished tasks keep theirs.

### Default block length

How long a task's block is when the task has no duration of its own, and a new block you make with one click: 15 minutes up to 2 hours. A task with a duration always gets that much.

## The calendar

### Time format

24 hours (14:30) or 12 hours (2:30 PM).

### First day of the week

The day a week starts on in the week, two-week and month [views](views), in the small month you pick dates from, and in the days of a [frame](frames). The number beside the days, such as W52, is that of the ISO week most of the week's days are in.

### Initial calendar view

The view Katlendar opens in. **Last used** opens the one you had when you quit.

### Time grid start

The first hour drawn in the day and week views. Events before it still show at the top of the grid.

### Time grid end

The last hour drawn.

### Time display resolution

How finely hours are divided: 5, 15 or 30 minutes, or 1 hour. {[} and {]} change it from the keyboard.

### Time dragging resolution

The step a block snaps to when you draw, move or resize it: 5, 15 or 30 minutes.

### Limit events per day

How many events a day shows in the month view before "+ more".

### Undo grace period

How long the note with an **Undo** button stays at the bottom of the window after you change something. **Disabled** shows the note without the button. See also [Undo a plan](planner#undo-a-plan).

### Show weekends

Hide Saturday and Sunday from the day-by-day views.

### Dim past events

Draw blocks that have ended fainter.

### Show completed tasks

Keep the sessions of ticked-off tasks on the calendar, struck through.

### Show scheduled tasks in the list

Keep tasks that already have a session in their lists in the task panel, marked *scheduled*. On unless you turn it off; off, a task leaves its list once it is on the calendar, and the panel lists only what still needs time. The same switch is in the panel's options menu as **Show scheduled tasks**.

### Due dates on the calendar

Show open tasks on their due dates in every calendar view. In Month, a flag counts the tasks due that day when there is room. See [Tasks](tasks#due-dates-and-the-calendar).

## The window

### Close to tray

Closing the window keeps Katlendar running behind its [tray icon](window-tour#the-tray-icon). [Reminders](notifications) keep coming. Quit from the icon's menu. **No** makes closing the window quit, as does a desktop with no tray.

### Start at login

Katlendar starts when you log in to your computer and waits behind its [tray icon](window-tour#the-tray-icon), so [reminders](notifications) come without opening it first. Where there is no tray, its window opens after half a minute. Off unless you turn it on.

If you have more than one copy, the one you opened last is the one that starts. You can also switch it off in your system's own settings.

This works by itself on GNOME, KDE Plasma and other full desktops, and on Hyprland (0.57 or later, or with UWSM) and niri. Plain Sway and older Hyprland start nothing by themselves: there, the setting shows a command to add to what your window manager runs at the start.
