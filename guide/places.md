---
title: Places and maps
description: Give events and tasks a place, see it on a map, and open it in your map app.
---

Type an event's or task's place in its **Location** field. The pin button beside the field opens **Find a place**, which suggests places as you type. Pick one there, or click its map, and a small map shows under the place. The last button opens the place in your map app.

![Settings › Maps](/guide/img/settings-maps.webp)

## Open places in

The map that the button beside a place opens it on: **Google Maps**, **Apple Maps**, **OpenStreetMap** or your system's map app. A place found with Google always opens on Google Maps.

## Find places with

Where **Find a place** looks:

- **OpenStreetMap**: free, no account needed, with a map to put the pin on. Searches go to a [Photon server](#photon-server).
- **Google Maps**: needs a [Google API key](#google-api-key) of your own. Google's terms allow no map beside its places in many countries, so they show as a list, and no map stands under a place found there.

**Maps for each calendar** lets a calendar use other maps than these. Calendars of a Google account start out with Google Maps.

> [!note] **Find a place** starts by searching for the words already in the Location field. Searching sends those words and what you type to the search service, and to a Photon server also the part of the world the map shows. Your calendar servers get a place's words, and its position when it was found with OpenStreetMap.

## Photon server

Places from OpenStreetMap are looked up on a Photon server. Leave it empty for komoot's public one, or give the address of your own.

## Google API key

Shown when Google Maps finds your places. Make a key in the [Google Cloud console](https://console.cloud.google.com/apis/credentials) with the **Places API (New)** turned on. The key is kept in your keyring, and Google bills its use to that project.
