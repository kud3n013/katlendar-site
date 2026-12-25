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

On Arch, CachyOS and their relatives, [add Katlendar's repository](#arch-linux). On any other distribution, get the **.tar.gz**, unpack it and run `katlendar`.

> [!tip] Account passwords are kept in your desktop's keyring (GNOME Keyring or KWallet on Linux). On a desktop with no keyring running, you can let Katlendar keep them in a file instead: tick **Keep passwords in a file when no keyring is running** under Settings › Calendars.

## Arch Linux

Katlendar has its own pacman repository for 64-bit Intel and AMD computers. Set it up once, and Katlendar then updates with the rest of your system.

1. Download the key the packages are signed with and show it:

```bash
curl -sSfLo katlendar.asc https://katlendar.date/arch/katlendar.asc
gpg --show-keys katlendar.asc
```

2. Check that the fingerprint is `CFB7 9154 3B4B 2D28 21E9 127A C012 A947 6C17 0A37`, then tell pacman to trust the key:

```bash
sudo pacman-key --add katlendar.asc
sudo pacman-key --lsign-key CFB791543B4B2D2821E9127AC012A9476C170A37
```

3. Add this to the end of `/etc/pacman.conf`:

```ini
[katlendar]
SigLevel = Required
Server = https://katlendar.date/arch/$arch
```

4. Install it:

```bash
sudo pacman -Syu katlendar
```

While Katlendar is in beta the repository holds the newest beta. From version 0.1.0 on it holds only finished releases.

## Updates

Katlendar tells you when a newer version is out. It asks for the list of releases when it starts and twice a day, and sends nothing about you. You can turn this off with [Check for updates](privacy#check-for-updates).

Installed with pacman? Update with `sudo pacman -Syu`, as for everything else. A new version reaches the repository shortly after it is released.

## Next

[Take a tour of the window](window-tour).
