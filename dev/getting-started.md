---
title: Getting started
description: Install the toolchain, build and run Katlendar, and keep your test data apart from your real calendar.
---

## Toolchain

Install Rust with [rustup](https://rustup.rs) and use the stable channel. egui 0.37 needs **rustc 1.95 or newer**. All four packages use the 2021 edition.

On Linux nothing else is needed to build or test. egui draws with OpenGL (glow) and talks to X11 or Wayland at run time. The keyring talks to the Secret Service over D-Bus, through the `zbus` crate, so no C libraries are linked.

On Windows the keyring uses the Credential Manager. On macOS it uses the Keychain.

## Build and run

```bash
cargo run
```

```bash
cargo build --release
```

Debug builds use `opt-level = 1`, so the app is quick enough to use while you work. Release builds are stripped and use thin LTO.

A debug build calls itself `katlendar-debug` to the window system, so it doesn't share an app ID with an installed copy.

## Command line

| Option | What it does |
|---|---|
| `--screenshot <file.png>` | draws the app with sample data, saves a picture and quits (see [Testing](testing#screenshots)) |
| `--check-feed <link>` | reads a calendar feed and prints what it found |
| `--check-caldav <server> <user>` | lists a CalDAV account's calendars; the password comes from `KATLENDAR_PASS` |
| `--check-update` | runs the update check once and prints the answer |
| `--version`, `-V` | prints the version |
| `--help`, `-h` | prints the most used options |

These belong to the app itself. The command line for the calendar and tasks is a program of its own, `katlendar-cli` (see [Architecture](architecture#command-line-mcp-server-and-http-api)).

## Where data lives

| | Linux | Windows | macOS |
|---|---|---|---|
| data | `~/.local/share/katlendar/data.json` | `%APPDATA%\katlendar\data.json` | `~/Library/Application Support/katlendar/data.json` |
| settings | `~/.config/katlendar/config.json` | `%APPDATA%\katlendar\config.json` | `~/Library/Application Support/katlendar/config.json` |

`XDG_DATA_HOME` and `XDG_CONFIG_HOME` are honoured on every system, not only Linux. Code that needs these places goes through `crates/katlendar-core/src/platform.rs` and `crates/katlendar-core/src/model/data.rs`.

A file named `katlendar.lock` sits beside `data.json`, and the running app holds it. Starting the app a second time asks the running copy to save and quit, and the new one takes its place. If something is being edited there, that window comes forward instead, and the new copy says that Katlendar is already open.

## The portable .home folder

Put a folder named after the program plus `.home` beside it, and Katlendar keeps everything in there instead:

| Program | Folder |
|---|---|
| `katlendar` | `katlendar.home` |
| `katlendar.exe` | `katlendar.exe.home` |

Inside it, data goes to `.local/share/katlendar` and settings to `.config/katlendar`.

This is the easiest way to keep test data away from your real calendar. Make an empty `target/debug/katlendar.home` and every `cargo run` uses it.

```bash
mkdir -p target/debug/katlendar.home
```

> [!note] Screenshots never read or write data at all, so you don't need a .home folder for them.

## Old names

The app was once called Kalendar. On first start an old `kalendar` data folder is renamed, and keyring entries under the old service name are moved. Keep that code: people still upgrade from those copies.
