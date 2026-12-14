# The Battle of Poltava, 8 July 1709

The night and the day, from the Swedish infantry gathering at dusk on 7 July
to the beaten army leaving its baggage southward the next evening: part of
[World at War](https://matsakelarsson.github.io/world-at-war/#/war/great-northern-war/5),
where it opens from the Great Northern War's step "Disaster at Poltava".

**Site:** https://matsakelarsson.github.io/waw-battle-poltava-1709/
(`#/t/09:00+1/follow/charles` is the king's litter smashed as the army breaks).

- 60 units. Swedish: the eighteen battalions in their four night columns, then
  in Lewenhaupt's attack on the camp's corner, Roos's six battalions cut off
  at the redoubts, and the final line of ten; the horse of both wings; the
  siege works, Vallacks, the baggage and Mazepa's Cossacks. Russian: the six
  transverse and four forward redoubts with their garrisons, Yakovtsy, the
  camp and its reserve, the two lines of the infantry, the guns, Menshikov's,
  Bauer's, Heinske's and Volkonsky's dragoons, Rentzel's and Golovin's
  battalions, the fortress garrison and Skoropadsky's Cossacks.
- 40 people to follow: Charles XII, Rehnskiöld, Lewenhaupt, Piper, Roos,
  Creutz, Hamilton, Max of Württemberg, Sparre, Lagercrona, Stackelberg,
  Siegroth, Schlippenbach, Torstensson, Appelgren, Gyllenkrok, Mazepa and
  others; Peter I, Menshikov, Sheremetev, Repnin, Golitsyn, Hallart, Bauer,
  Rönne, Bruce, Rentzel, Kelin, Skoropadsky and others.
- 23 moments: dusk before Poltava, the night march, the halt and the alarm,
  sunrise, horse against horse, through the redoubts, the camp's corner,
  the wait, Roos cut off, the Russians coming out, ten battalions against
  forty-two, the Guard going in, by nine o'clock, Rehnskiöld and Piper taken,
  the Guards' redoubt, Roos's surrender, the field, the baggage, and south.

The clock is local mean time (sunrise 04:01, sunset 20:07). The Swedish
accounts count hours as clocks do; Peter's Journal and the Russian day-book
count ordinal hours ("in the fifth hour" is 04:00–05:00), and the two frames
fall up to an hour and a half apart. The map follows the reading in
`research/notes/time-of-day.md` § 5. Where the sources disagree (when the main
battle began, how many redoubts fell, how long the fight lasted, when Roos
gave up) the text says so.

## Sources

- Swedish: the diaries and relations in *Karolinska krigares dagböcker*
  (Lyth, Roos, Tisensten, Öller, Ramsvärd, Nils Gyllenstierna), Gyllenkrok,
  and Adlerfeld's account of 1740
- Russian: Peter's Journal, the official relation and the letters (the 1909
  jubilee volume), the army's day-book, and Artamonov (2020)
- Buturlin's plan of 1819, Trehubov et al. (2020) on the redoubts, Tacitus.nu
  and the Wikipedias (sv, ru, en)
- GEDTM30 v1.2 and OpenStreetMap

What each source says, marked attested, modern or inferred, is in
`research/notes/`.

## The ground

The map runs about 10 km by 13.5 km, from Tachtaulovo and the Russian camp
at Yakovtsy in the north to Poltava, the siege works and the baggage at
Pushkarivka in the south, with the Vorskla's floodplain to the east.

**Relief.** From GEDTM30 v1.2, a global bare-earth model at 30 m (OpenLandMap,
CC BY 4.0), smoothed over 60 m. The railways and embankments, main roads,
dams, ponds and reservoirs, quarries, the airfield and the levelled and built
ground of today's Poltava are left out and filled in from the ground round
them. Contours are every 5 m, the relief drawn at twice its height.

**The field.** The six transverse redoubts stand at the markers set up for
the bicentenary in 1909, and the woods are placed to agree with them:
Buturlin's plan of 1819, fitted to the churches and villages that remain,
gives the Yakovtsi and Budyshchi woods and the corridor between them. The
Budyshchi wood is gone today, and today's woods on the plateau are left out.

**Estimates.** These are drawn by estimate, and each says so on the map: the
woods (to within about 250 m); the floodplain, the wet stream hollows and the
wooded slopes and ravines, from the relief; the villages and their orchards;
the fields of grain; the old roads, from today's street names; the camp's
rampart and batteries; the four forward redoubts and the Guards' redoubt by
the Vorskla; the siege works; Poltava's walls; and the units' positions
between the moments the sources tell, which each unit's note marks.

How each was made: `research/README.md`.

## Working on it

`battle.yaml` is made by `node tools/research/assemble.mjs` from
`research/battle.in.yaml` and the scripts beside it; edit those, not
`battle.yaml`. Then `node tools/terrain.mjs` (when the relief changes) and
`npm run build`. `npm run tracks` lists what the build does not check
(findings the battle means are in `research/check-allow.txt`). The rest is in `BATTLES.md`.

## Licence

GPL-3.0, as World at War, with the attribution terms in NOTICE.md.
