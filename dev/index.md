---
title: Katlendar developer manual
description: How Katlendar is built, tested and released, for whoever maintains it or works on it.
---

Katlendar is a desktop calendar and task planner, written in Rust with [egui](https://github.com/emilk/egui). This manual is for people who work on it: the maintainer and contributors. If you want to use the app, read [the guide](https://katlendar.date/guide/) instead.

The code lives in two repositories:

| Repository | What it holds |
|---|---|
| [kud3n013/katlendar](https://github.com/kud3n013/katlendar) | the app |
| [kud3n013/katlendar-site](https://github.com/kud3n013/katlendar-site) | katlendar.date, the guide, this manual, the privacy statement and the terms |

## Where to start

- [Getting started](getting-started): install Rust, build, run, and keep your own data apart.
- [Architecture](architecture): a map of the modules and how a frame of the app runs.
- [Conventions](conventions): the house rules every change follows.
- [Testing](testing): `cargo test`, the headless layout test and screenshots.
- [Releases](releases): tagging a version and what the update check sees.
- [Feedback endpoint](feedback): how the app's private feedback report is delivered.

## The short version

```bash
git clone https://github.com/kud3n013/katlendar
cd katlendar
cargo run
```

Before you open a pull request:

- `cargo test` passes.
- A picture of each changed screen looks right, and so does its sibling (see [Conventions](conventions#siblings)).
- If people see the change, the guide on the site says so.
- If the change touches what data leaves the computer, the [privacy statement and terms](website#privacy-statement-and-terms) say so.
