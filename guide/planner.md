---
title: Plan my tasks
description: How Katlendar fits your open tasks into free time, and the settings that steer it.
---

**Plan my tasks** looks at your open tasks and gives each one time on the calendar, around your events. Click the shuffle button at the bottom of the task panel, or run it from the [command bar](command-bar). To plan just one list, open that list's menu and choose **Plan this list**.

![Settings › Planner](/guide/img/settings-planner.webp)

## How it decides

1. It takes every open task that has no session yet and has a due date (or no due date, if [allowed](#schedule-tasks-with-no-due-date)).
2. It skips tasks whose [earliest start](tasks#earliest-start) has not come.
3. It hands out [frame](frames) time first, in the order set by [Frame time goes first to](frames#frame-time-goes-first-to).
4. The rest goes into free working time (weekdays 08:00 to 18:00), the task due soonest first.
5. It looks three days ahead (two weeks for a task's own frames). A task that does not fit stays in your list.

Then Katlendar says how many sessions it planned or moved, and how many tasks did not fit. If one comes after its due date, the message names it and says when it is planned, and **Show** takes you to it. The due date decides the order. It does not keep a task from being planned later when the days before it are full.

Timed events from every calendar count as busy. Frames never do.

The planner never moves events, and never moves task sessions you placed yourself, except [flexible ones](#flexible-tasks).

## Split long tasks

**On**, it lets a task of two hours or more be cut into several sessions, none shorter than 30 minutes. **Off** keeps each task in one piece, so a long task waits for a gap long enough for all of it.

## Schedule tasks with no due date

**On**, it plans tasks without a due date too, after those that have one. **Off** leaves them in your list.

## Flexible tasks

A task marked **Flexible** may be moved by the planner. Each time you plan, its sessions that have not started yet are placed again among the rest, so a new urgent task can take their slot. A session moves when an earlier time is free, when its own [frame](frames) has room, or when something else is at its time now. For example, *Write the report* is on Tuesday at 10:00 and a meeting lands there: the next plan moves it to another free time.

No planned time is lost:

- A session keeps its length and its calendar event, also in a calendar you share.
- If its time was taken and the next three days are full, it goes up to a week ahead.
- If there is no room there either, it stays where it is, and Katlendar counts the task as one that did not fit.
- Sessions that repeat stay where they are.

Mark a task flexible in its editor, or from the **Planner** section of its block menu. Leave tasks you have promised to do at a set time unflexible.

## Buffer time

Buffers keep time free before and after the events of a calendar, for travel, traffic or a breather. Turn them on per calendar and pick how long **Before** and **After**. A single event can have its own buffer in its editor, under **Buffer**.

Buffers are drawn beside their events. They are not sent to any server.

## Tasks in buffers

- **Keep tasks out**: the planner never puts a task into buffer time.
- **Allow tasks**: buffers are only drawn; tasks may go there.

## Undo a plan

Press {Ctrl+Z} right after planning to take back every session it made or moved.
