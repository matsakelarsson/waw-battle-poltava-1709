# Research for the Battle of Poltava (1709)

`downloads/` is git-ignored. Rebuild it with:

```sh
sh research/fetch.sh            # fetch what is missing
REFETCH=1 sh research/fetch.sh  # fetch everything again
node research/osm-features.mjs > research/notes/osm-features.geojson
```

`fetch.sh` runs each block in `fetch.d/*.sh` in turn. They send the
User-Agent `battle-map-research/1.0` and stop at the first failed request; the
header of each block lists what it fetches. Wikipedia answered 429 (too many
requests) at the end of `forces.sh` and `topography.sh` on 12–13 December
2026; a new run skips what is already there and fetches the rest.

## Notes

| File | What it holds |
|---|---|
| `notes/chronology.md` | The calendars (Julian, Swedish, Gregorian); the sources and how they are cited; the run-up (A, May–7 July); the night and the day step by step (B1–B26, from the evening orders to the march south); where the sources disagree (D1–D13). Every claim marked attested, modern or inferred, with the Swedish, Russian or English and a translation. |
| `notes/time-of-day.md` | What clock each side's sources keep (the Russian ordinal hours), every clock time found, the modern clocks compared, sun and twilight at Poltava (sunrise 04:01, sunset 20:07 local mean time on 8 July), and the clock the map uses (§ 5). |
| `notes/forces.md` | The texts and how far to trust them; numbers on each side; the Swedish order of battle for the attack and the Russian army; ground taken; losses; the split into map units (§ 7) and the choices the map makes (§ 8). |
| `notes/people.md` | Each person to follow, Swedish and Russian: role, place, time and fate, and what is uncertain. |
| `notes/topography.md` | The elevation models compared; the features with coordinates (the 1909 redoubt markers, churches, villages, streams, ravines, the camp, the town); the period plans; the modern works to leave out of the relief (§ 4, with OSM ids); the ground cover of 1709; the proposals; every estimate; what could not be fetched. |
| `notes/osm-features.geojson` | Today's places, churches, streams, water, wetlands, ground cover, old street names and modern works, each with its OSM id (`osm-features.mjs`). |

## Scripts

| File | What it does |
|---|---|
| `dem.mjs` | Samples today's ground from Copernicus GLO-30 or (`--dtm`) the GEDTM30 v1.2 bare-earth window that `fetch-dtm` writes to `downloads/topo-dtm.{json,bin}`: `at`, `top`, `low`, `line`, `compare`. Exports the frame and the metres per degree. |
| `osm-features.mjs` | Writes `notes/osm-features.geojson` from the OpenStreetMap answers (`queries/*.overpassql`). |
| `fit.mjs`, `fits/` | Fits a period plan's pixels to lon/lat on control points; `fits/ru-1819-1.json` is Buturlin's plan of 1819, from which the woods come. |
| `grid.mjs` | A raster over the frame and the way back to polygons (from the Hastings battle). |
| `geometry.mjs` | The ground and features: the Vorskla and its floodplain (below 88 m), the Yakovtsi and Budyshchi woods (moved with the redoubts), the wooded ravines and bluff slopes, the wet stream hollows, orchards and grain, the villages, Poltava and its walls, the old roads (from street names), the churches, the Russian camp and its batteries, the Swedish siege works and baggage, the Guards' redoubt, the six transverse and four forward redoubts, and the modern works left out of the relief. |
| `units.mjs` | The units and people, in metres east and north of the third transverse redoubt; times are on 8 July, or `pHH:MM` on 7 July; the clock is `time-of-day.md` § 5. |
| `battle.in.yaml`, `assemble.mjs` | `battle.yaml` is made, not written by hand: `battle.in.yaml` holds everything but the generated parts (`@@EXCLUDES@@`, `@@AREAS@@`, `@@FEATURES@@`, `@@UNITS@@`, `@@PEOPLE@@`), and `node research/assemble.mjs` fills them in. |
| `check.mjs` | What the build does not check: opposing units close with neither engaged, friendly blocks over each other, fast moves, events far from their person, units in the river, and units formed at a point yet elsewhere at the next. It lists nothing at present. |

## What could not be fetched

- Lewenhaupt's account (1757), Weihe, Siltmann, Hallart, G. A. Piper and
  Krman: cited only through Artamonov, and marked so.
- Mandzy (2012) on the Russian main line: the repository answered 403.
  Konovaltjuk & Lyth, *Poltava 1709*; Moltusov; Mandzy, Knarrström & Nilsson
  (2017); Englund (1988): not open online, used only through the citations
  in sv Wikipedia.
- Puholovok on the Poltava fortress (chtyvo.org.ua) and a core.ac.uk PDF:
  both 403.
- Some Wikipedia place articles: refused with 429 (above).
