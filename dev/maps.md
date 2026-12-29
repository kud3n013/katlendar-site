---
title: Maps
description: Map tiles from OpenStreetMap, place search on Photon or Google, and what each one's terms ask of the app.
---

`src/maps/` gives events and tasks a place: a search that answers as you type, and a map whose pin can be put anywhere.

| File | What it holds |
|---|---|
| `mod.rs` | the shared `USER_AGENT` and the `Source` in use |
| `osm.rs` | place search on Photon, and the address at a spot |
| `google.rs` | place search through Google, for people who bring their own API key |
| `tiles.rs` | map tiles from OpenStreetMap, and the tile cache |
| `widget.rs` | a map that can be dragged and zoomed, with a pin |
| `picker.rs` | the dialog that finds a place: a map with OpenStreetMap, a list with Google |

The place itself is `Place` in `crates/katlendar-core/src/model/place.rs`: the words people read, and the spot on a map when one is known.

## OpenStreetMap

The default. It needs no key.

- **Search** goes to Photon at `https://photon.komoot.io`, or to the person's own Photon server (Settings › Maps). One question is asked at a time, on a worker thread, once typing has paused. Every answer is kept in memory, so going back to an earlier word asks nothing.
- **Tiles** come from OpenStreetMap. Each tile is fetched the first time it is shown. It is kept on disk in a `tiles` folder in the system's cache folder (`model::cache_dir`), for as long as the server's `Cache-Control` or `Expires` says, or a week when it says nothing. That is what the OSM tile policy asks. A stale tile is still shown when there is no connection. Tiles are deleted 30 days after they went stale, and when all of them take more than 256 MB, those that go stale first go too. That happens at each start, and while the app runs after every 500 tiles or a day (`tiles::tidy`). Only files named as tiles are deleted, and no link is followed.

Every request sends this user agent, which the OSM policies ask for:

```
katlendar/<version> (+https://github.com/kud3n013/katlendar)
```

## Google

Only for people who give the app a Google Maps API key of their own. Katlendar ships no key.

- Search uses Places Autocomplete (New), and nothing else of Google's.
- The key is kept in the keyring as `maps:google`. It is added to a request only as it is sent.

Google's terms ask for these, and the code keeps to them. Don't change them without reading the terms again:

- What Google knows of a place may not be shown with another map. For keys billed in the European Economic Area, it may not stand beside any map, not even Google's ([section 15.1](https://cloud.google.com/terms/maps-platform/eea/maps-service-terms)). So the picker shows a list and no map, `Place::map_spot` gives none for such a place, and `OpenIn::for_place` always opens it on Google Maps.
- A place's ID may be kept for good. It is, as `Place::google_id`, and never sent to a calendar server.
- Latitude and longitude may be kept for 30 days at most, so they are not asked for. Those that versions before 0.1.0-beta.13 kept are let go when the data is read.
- "Google Maps" stands with the places found, unchanged and untranslated, in 12 to 16 points.

## Checks against the real services

The fixtures in `crates/katlendar-core/src/sync/fixtures/` are modelled on what each service sends, not captured from real accounts. To learn what a server really keeps of a place, run the live checks (see [Testing](testing#live-checks)). The app repo's `docs/map-checks.md` holds the checklist and the results so far.
