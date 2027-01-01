---
title: Notifications
description: How Katlendar reminds you of events and tasks, how to snooze or tick off from a reminder, and how to choose what reminds.
---

Katlendar reminds you before an event starts, before the time you planned for a task, and on the day a task is due. Your system shows the reminder like any other notification, so it also follows your system's **Do not disturb**.

![A reminder of a planned task on KDE Plasma, with the buttons Open, Snooze and Complete](/guide/img/notification.webp)

> [!note] Reminders come while Katlendar runs. Closing the window is fine, as long as its [icon is in the tray](window-tour#the-tray-icon). After you quit Katlendar or restart the computer, open it again, or turn on [Start at login](settings-general#start-at-login).

## What you can do from a reminder

- **Open**, or a click on the notification, shows the event or task in Katlendar.
- **Snooze** reminds you again a little later. See [Snooze length](#snooze-length).
- **Complete** ticks the task off. {Ctrl+Z} in Katlendar takes that back.

Some Linux desktops show no buttons on notifications. There, a click still opens Katlendar.

When an event is moved or deleted, or a task is done, its reminder goes away by itself.

## Settings

Open **Settings › Notifications**. **Show notifications** turns all of them on or off.

![Settings › Notifications](/guide/img/settings-notifications.webp)

### Show names

**Off**, a reminder says that an event starts or a task is due, but not which one. Use it when others can see your screen. Whether notifications show on a lock screen at all is a setting of your system.

### Time for day reminders

When reminders of whole days come: all-day events, and tasks that are due or overdue. Usually 08:00.

### Snooze length

How long the **Snooze** button puts a reminder off, from 5 minutes to an hour. A snoozed reminder still comes if you close and open Katlendar in between.

### Test notification

**Send** shows a made-up reminder, so you can see how they look. If your system won't show it, the reason appears below the button. See [When no reminder comes](#when-no-reminder-comes).

## Events

**Before an event starts** is how long before: from **At the start** to **2 days before**, or **None**. **All-day events** remind on the day or the day before.

### Reminders set on events

An event can have reminders of its own, set in Google Calendar, Outlook, Proton Calendar, Nextcloud or another calendar app. **On**, those are used in place of the time you chose here. An event without one uses your own time.

Katlendar only reads them. It never changes or removes them, and what you set here is not sent to any calendar. Reminders by email stay with the service that sends them.

> [!tip] Reminded twice? Your phone, or the calendar's own app, may remind you too. Switch off one of them.

## Tasks

**Before a task's planned time** is for tasks you put on the calendar.

### Due tasks

Reminds on the day a task is due.

### Overdue tasks

Reminds once, on the day after a task was due.

## Calendars and task lists

Each calendar and each task list has a switch, and its own time if you want one. **As set above** follows the settings for all of them.

- A calendar hidden from the view does not remind.
- A task on the calendar reminds only if both its list and the calendar it stands on are switched on.

## Reminders you missed

If the computer was asleep or Katlendar was closed, you get only the reminders that still matter: events that are not over yet, and what is due today. If there are more than three, they come as one.

## When no reminder comes

- Is Katlendar running? Look for its icon in the tray.
- Is **Do not disturb** on in your system? Then reminders wait in the list of notifications.
- **Windows:** allow Katlendar in **Settings › System › Notifications**.
- **macOS:** the first time, macOS asks whether Katlendar may send notifications. To allow it later, go to **System Settings › Notifications**.
- **Linux:** your desktop needs something that shows notifications. GNOME and KDE have it built in. On Hyprland, Sway and the like it is a program of its own, such as mako or dunst.
