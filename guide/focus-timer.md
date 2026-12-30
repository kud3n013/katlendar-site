---
title: Focus timer
description: A timer that starts when the time planned for a task comes, with work and short breaks in turns.
---

When the time you planned for a task comes, its focus timer starts: 25 minutes of work, a break of 5, and so on until the block on the calendar ends. It is on from the start, and starts without asking.

![The focus timer at the top of the calendar](/guide/img/focus-timer.webp)

It stands at the top of the calendar while it runs: the task, a ring, the minutes left in this round, and when the planned time ends. In a narrow window it has a row of its own, and a very narrow one leaves out the end. Katlendar never comes to the front for it, and it makes no sound.

## While it runs

- **Tick the box** when the task is done. The timer ends with it. Ticked by mistake? **Undo**, and it goes on where it was.
- **Pause** and **Continue** hold it and go on. The block on the calendar stays as long as it is, so a paused timer still ends when the block does.
- **Skip the break** goes back to work at once.
- The **⋯** menu stops the timer, keeps it from starting for this task, or turns it off altogether.

The timer goes on while the window is closed to the [tray](window-tour#the-tray-icon). The icon's menu shows it too, and can pause, skip and stop it. It also goes on while the computer sleeps or Katlendar is closed: open it again, and it is where it would have been.

## When the time is over

If the task is still open when its block ends, the timer says **Time's up**. Tick the task off, or choose **Book more time** to plan another session in free time. Nothing is planned unless you ask.

The time you worked is added up for each task. The task's card shows it, such as *32m worked of 45m planned*. Breaks and pauses don't count. It stays on this computer and is not sent to your accounts.

## Start it yourself

Right-click a task or its block and choose **Focus timer › Start the timer**. With no time planned now, it runs until you stop it, for 8 hours at most. You can also run **Start, pause or continue the focus timer** from the [command bar](command-bar), or give it a key in **Settings › Shortcuts**.

## Good to know

- Only tasks have a timer, events don't.
- A block no longer than one round is all work, with no break.
- Open Katlendar in the middle of a block, and the timer counts from then.
- When two tasks overlap, the timer that runs stays until its block ends. When both start together, the one with the higher priority gets it.
- Change the block's length and the timer ends with it, sooner or later. Move its start and the rounds count from the new start, unless you started the timer yourself after that. Move the block away from now and the timer ends.

## Settings

**Settings › Focus timer** has these.

### Use the focus timer

**Off**, no timer runs and nothing shows it.

### Start by itself

**Off**, no timer starts by the plan; you [start it yourself](#start-it-yourself). To leave out one task only, untick **Start by itself for this task** in the task's **Focus timer** menu.

### Work for

How long you work before a break, 25 minutes unless you change it. A change counts from the next round on.

### Break for

How long a break is, 5 minutes unless you change it.

### Focus timer notifications

Your system shows a notification when work begins, when a break begins and when the planned time is over. Its buttons stop the timer, skip the break, complete the task or book more time.

## From agents and scripts

AI agents can read and control the timer, `katlendar-cli focus` does the same in a terminal, and the local HTTP API can read it. See [AI agents and scripts](mcp#the-focus-timer).
