---
title: Install Katlendar
description: Download Katlendar for Windows, macOS or Linux and start it for the first time.
---

Katlendar runs on Windows 10 and 11, macOS (Apple silicon and Intel) and 64-bit Linux. It is free and open source.

> [!note] Katlendar is in beta. Back up your data file now and then (see [Privacy and your data](privacy#where-your-data-is-kept)), and [report anything that goes wrong](https://github.com/kud3n013/katlendar/issues).

## Windows

1. Open the [download page](/download) and get the **.zip** for Windows.
2. Unzip it into a folder of your choice, for example `Documents\Katlendar`.
3. Double-click **katlendar.exe** in it.

Windows may warn that the app comes from an unknown publisher. Click **More info**, then **Run anyway**.

## macOS

1. Get the **.dmg** from the [download page](/download).
2. Open it and drag **Katlendar** into **Applications**.
3. Double-click Katlendar in Applications. The first time, macOS blocks it, because the app is not notarised by Apple yet. Close that message.
4. Open **System Settings**, click **Privacy & Security**, scroll down to **Security** and click **Open Anyway**. The button is there for about an hour after you tried to open the app.
5. macOS asks once more. Confirm it, with your login password if it wants that. After that Katlendar starts like any other app.

Apple describes these steps in [Safely open apps on your Mac](https://support.apple.com/en-us/102445).

## Linux

On Debian, Ubuntu, Mint and their relatives:

1. Get the **.deb** from the [download page](/download).
2. Open it with your software centre, or run `sudo apt install ./katlendar_*.deb` in the folder you saved it to.

On Arch, CachyOS and any other distribution, get the **.tar.gz** from the [download page](/download), unpack it and run `katlendar`. If you installed Katlendar with pacman, see [Arch Linux](#arch-linux).

> [!tip] Account passwords are kept in your desktop's keyring (GNOME Keyring or KWallet on Linux). On a desktop with no keyring running, you can let Katlendar keep them in a file instead: tick **Keep passwords in a file when no keyring is running** under Settings › Calendars.

## Arch Linux

Katlendar's pacman repository no longer gets new versions. It stays on 0.1.0-beta.13, so use the **.tar.gz** instead, as described under [Linux](#linux).

If you installed Katlendar with pacman, switch over like this:

1. Remove the package. Your calendars and tasks stay where they are (see [Where your data is kept](privacy#where-your-data-is-kept)):

```bash
sudo pacman -R katlendar
```

2. If `/etc/pacman.conf` has a `[katlendar]` section, delete it.
3. Get the **.tar.gz** from the [download page](/download), unpack it and run `katlendar`.

## Updates

Katlendar tells you when a newer version is out. It asks for the list of releases when it starts and twice a day, and sends nothing about you. You can turn this off with [Check for updates](privacy#check-for-updates).

Installed with pacman? That copy gets no more updates. [Switch to the .tar.gz](#arch-linux).

## Next

[Take a tour of the window](window-tour).
