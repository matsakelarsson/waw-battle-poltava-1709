# The ground of Poltava, 8 July 1709 (27 June Julian, 28 June Swedish)

What the ground was like on the day, for drawing `terrain` in `battle.yaml`:
the elevation model, the town and fortress, the Vorskla and its floodplain,
the Russian camp near Yakovtsi, the ten redoubts, the woods, the ravines and
the Pobyvanka hollow, the villages, the Swedish quarters, baggage and assembly
ground, the place of Roos's surrender, the monuments, the crossing at
Petrivka, the roads, the period plans (one fitted), the modern works to leave
out of the relief, and the ground cover. Every coordinate is `[lon, lat]`
(WGS 84). Heights are metres above sea level from GEDTM30 (section 1;
`node research/dem.mjs --dtm at lon,lat`) unless marked GLO.
**sure**, **fair** and **guess** say how far to trust a position.

Sources are marked **[attested: author, work, place; file]** (a participant
or contemporary) or **[modern: author, work, page; file]**. Dates: the
Russian sources and Artamonov use the Julian calendar (battle 27 June), the
Swedish sources the Swedish calendar (28 June), the template and this note's
own dates Gregorian (8 July) unless a source is quoted. Russian, Ukrainian and
Swedish quotations are given in the original with my translation.

The forces, people and timing are in the other notes of this folder; this
note only places things.

## Files

| File | What it is |
|---|---|
| `fetch.d/topography.sh` | Fetches everything below into `downloads/` (git-ignored), the GLO-30 tile into `.terrain-cache/`, and builds the GEDTM30 grid with `node dem.mjs fetch-dtm` if it is missing. |
| `dem.mjs` | Samples the elevation: `at`, `top` (highest cell near a point), `low`, `line` (profile), `compare` (GLO-30 minus GEDTM30); `--dtm` reads GEDTM30 instead of GLO-30; `fetch-dtm` writes the grid. Exports `FRAME`, `kx`, `ky`, `height`. |
| `downloads/topo-dtm.json` + `.bin` | **The elevation grid.** GEDTM30 v1.2 (bare earth), the native 1″ cells over lon 34.41986–34.66014, lat 49.53986–49.72014: 865 × 649 float32, little-endian, north row first, metres. No gaps. CC BY 4.0. |
| `fit.mjs`, `fits/ru-1819-1.json` | Fits a period plan to today's map on control points (similarity, affine, thin-plate spline, with leave-one-out errors); adapted from the Vienna site. `node research/fit.mjs ru-1819-1` prints the fit, `… px x,y` turns plan pixels into lon/lat. |
| `downloads/maps/*.jpg` | Period plans from Wikimedia Commons (section 3). |
| `queries/osm-*.overpassql` | OpenStreetMap queries (frame 49.54–49.72 N, 34.42–34.66 E; `osm-field` 49.575–49.68 N, 34.50–34.60 E). Answers in `downloads/osm-*.json`. |
| `osm-features.mjs` → `notes/osm-features.geojson` | Today's sites and monuments, places, churches, streams, ponds, wetlands, woods, candidate old roads and the modern works, simplified to about 5 m, each with its OSM id. Layers `site`, `place`, `church`, `stream`, `water`, `wetland`, `landcover`, `old-road`, `modern`. |
| `downloads/topo-trehubov-2020.{pdf,txt}` | Trehubov et al. 2020 on the fortress and the field works (section 2.3). |
| `downloads/topo-wp-*.wikitext` | Wikipedia articles on the places and monuments. |

Shared downloads read here, fetched by the other blocks: `artamonov-2020.txt`
(V. A. Artamonov, *Полтавская битва. Генеральная баталия Северной войны
1700–1709*, Moscow 2020; OCR, page headers "NNN | …" give the pages),
`karolikrig-2.txt` (*Karolinska krigares dagböcker* II, Lund 1903, with
C. G. Roos's *Sanfärdig relation*), `wpsv-Slaget_vid_Poltava.wikitext`,
`wpuk-Poltavska_bytva.wikitext`.

To rebuild: `sh research/fetch.sh`, then
`node research/osm-features.mjs > research/notes/osm-features.geojson`.

## 1. Elevation

### Which model

- **No open national lidar for Ukraine.** I found none: a search turned up
  only UAV studies, a restricted commercial product (East View) and papers
  that test the global models; the State Geocadastre publishes no open DTM.
  [modern: web search 12 Dec 2026]
- **FABDEM** (bare-earth GLO-30, Univ. of Bristol) is CC BY-NC-SA 4.0: not
  usable for a GPL site. Not fetched.
- **GEDTM30 v1.2** (OpenLandMap/OpenGeoHub; Ho, Hengl et al. 2025, *PeerJ*
  13:e19673; Zenodo 10.5281/zenodo.15689805, licence CC BY 4.0, checked in the
  Zenodo record's metadata) is a global **bare-earth** model at 1″ made by
  machine learning from GLO-30, AW3D30, ICESat-2 and GEDI, with canopy and
  buildings taken out. It is one Cloud-Optimised GeoTIFF; `dem.mjs fetch-dtm`
  reads the frame's window by range requests in about 3 s. **Chosen.**
- **Copernicus GLO-30** (what `tools/terrain.mjs` reads where no grid
  reaches): tile N49 E034, fetched into `.terrain-cache/`.

### How the two read the field (GLO-30 minus GEDTM30)

Sampled on every third cell of the frame (62,713 cells: 11,243 in woods, 13,902 built-up, 37,568 open), classed by
today's OSM woods and built-up land (`osm-features.geojson`):

| Class | median | mean | 10–90 % |
|---|---|---|---|
| Woods (today's) | **+8.6 m** | +8.4 | +1.7 … +15.0 |
| Built-up (Poltava's low houses, gardens) | +1.5 m | +1.6 | 0.0 … +3.3 |
| Open land | +0.8 m | +1.2 | −0.6 … +3.5 |

Points (GLO / GEDTM30):

| Point | GLO | GEDTM30 | Note |
|---|---|---|---|
| "Shvedskyi lis" wood [34.549, 49.624] | 179.1 | 165.5 | GLO reads ~20 m of canopy; GEDTM30 still keeps ~8 m above the field round it (157 m): its cleaning is not complete. **Exclude today's woods on the field.** |
| White Arbour, Podil bastion [34.5696, 49.5815] | 149.7 | 140.2 | trees on the bluff edge |
| Mass grave mound [34.55274, 49.6314] | 164.8 | 162.4 | a 1709 mound; ~5 m above the field (157–158 m), real |
| Redoubt obelisks (transverse 1, 3, 6; longitudinal 1, 4) | 158.2–160.3 | 156.3–159.3 | the 1909/1939 obelisks and the 2008–09 rebuilt redoubt are far below a 30 m cell: they do not show |
| Command post monument [34.56492, 49.6361] | 162.5 | 158.3 | trees |
| Monastery cathedral [34.57705, 49.59563] | 141.1 | 139.7 | |
| Sem'ianivka [34.5916, 49.6688] | 90.7 | 84.7 | village trees on the floodplain edge |
| Floodplain [34.59, 49.62] | 84.1 | 81.9 | |

So: GEDTM30 removes most of the canopy and the town; on open fields both
agree within ~1 m. Use the GEDTM30 grid as `elevation.grid` and still list
today's woods on the plateau, the railway cutting and the air base under
`exclude` (section 4).

### The ground in figures (GEDTM30)

- **Plateau** of the battlefield: 155–162 m, nearly flat. Along lon 34.56 from
  49.622 to 49.645 it stays between 156 and 161 m; the camp site 158–162 m.
  The redoubt field 156–160 m. It falls gently west: Pushkarivka 133 m,
  Rybtsi 152 m, Takhtaulove's valley 124–128 m at 34.51.
- **The Vorskla bluff**: from 155 m at 34.575 to 85 m at 34.582 on lat 49.64,
  **70 m in 600 m**, steepest 34.577–34.582. At the camp the bluff edge runs at
  about 34.574–34.576.
- **Floodplain**: 78–85 m (lowest 69.6 m in an oxbow at [34.6044, 49.6221]),
  2.5–5 km wide east of the bluff; the main channel today 0.5–1.5 km from the
  bluff foot.
- **The Pobyvanka hollow**: lowest 135.2 m at [34.5513, 49.6585], 15–20 m below
  the plateau, about 400 m across; it drains **west** (OSM stream ways
  777663512–29, from 34.554 to 34.442), not to the Vorskla.
- **Yakivchanskyi yar** (the valley between the plateau and the
  Monastyrska/Yakivchanska hora spur): heads at about [34.569, 49.630]
  (head 147 m against 158 m round it) and runs south to 120 m at 49.622 and
  to the floodplain near the monastery. The railway descends it (section 4).
- **The ravines north of the town** (Chamaryn, Boikiv, Babychiv yar; OSM street
  names, `old-road` layer is not them: see `osm-roads.json`): 20–40 m deep,
  between 49.594 and 49.606, draining east by the Tarapunka (OSM relation
  3059511) to the Vorskla.

## 2. Features with coordinates

### 2.1 Poltava town and fortress

- **Site.** The fortress stood "між двома ярами — Мазурівкою і Панянкою, на
  трикутному у плані мисі … (так зване Городище)" ("between two ravines,
  Mazurivka and Panianka, on a cape triangular in plan … the so-called
  Horodyshche"); steep east and south slopes, a ditch and rampart only on the
  north-west, field side; in 1709 "досить розвинену систему укріплень, близьку
  до бастіонної, у вигляді неправильного полігону, дещо витягнутого з півдня
  на північ", with five gates: Podilska, Mazurivska, Kyivska, Spaska,
  Kurylivska ("a fairly developed system close to the bastioned, an irregular
  polygon somewhat stretched south to north"). The 1640s outer line ran
  "приблизно по трасі теперішньої вулиці Європейської"; the walls were dug
  away in 1817 and boulevards laid on them; the ramparts' line is today's
  prospekt Vitaliia Hrytsaienka and part of vul. Panianka. [modern: uk
  Wikipedia, "Полтавська фортеця"; topo-wp-uk-fortress.wikitext]
- **Points** (all **fair**): Old Poltava / Ivanova hora (the Horodyshche),
  middle [34.5665, 49.5822], the Uspenskyi cathedral there [34.56714, 49.58214]
  (OSM relation 1594030); the **Podil bastion** under the White Arbour
  [34.56957, 49.58152] (OSM way 165189776, "споруджена на місці, де … був
  розташований Подільський сторожовий бастіон"); the **4th bastion** under the
  Kelin monument [34.56098, 49.5793] (OSM node 1172832088; "встановлено … на
  місці 4-го бастіону" [modern: uk Wikipedia, Kelin monument;
  topo-wp-uk-Kelin_monument.wikitext]); the Spaska church [34.56428, 49.58433]
  (OSM way 233093022), a wooden church of 1705–06; Peter's resting place
  obelisk [34.56494, 49.58444] (1849).
- **Outline**: not drawn by any open source I could fetch as geometry.
  Trehubov et al. 2020 reproduce the plans of I. Bishev (1722) and V. Kutuzov
  (1730) and say that the 1709 period maps' "low accuracy … make it impossible
  to use them to determine the exact location of the town's fortifications",
  the 1722 and 1730 plans being the usable ones [modern: Trehubov, Dmytrenko,
  Kuzmenko, Vildman, *Wiadomości Konserwatorskie* 61 (2020) 93–94;
  topo-trehubov-2020.txt]. Proposal: draw the fortress as the polygon of
  today's ring (prospekt Hrytsaienka – vul. Panianka – the bluff edge), about
  [34.5585, 49.5845], [34.5640, 49.5875], [34.5705, 49.5840], [34.5712, 49.5800],
  [34.5650, 49.5772], [34.5590, 49.5790] (**guess**, ±100 m; to be checked
  against the 1722 plan if a scan is found).
- **Swedish siege works**: the trenches were opened "30 Апреля" (Julian) and
  the attack came from the south-west (letter A on the 1819 plan); fitted, A
  lies at [34.5655, 49.5768], just south-west of the fortress (**fair**).
  Swedish works G "для прерванія сообщенія Россіян с Полтавою" ran along the
  floodplain below the monastery: fitted from [34.5788, 49.5826] to
  [34.5830, 49.5963] (**fair**) [modern: Buturlin 1819, plan key A, G;
  maps/ru-1819-2.jpg].

### 2.2 The Vorskla and its floodplain

- The river flowed south past the town in a floodplain 2.5–5 km wide below the
  70 m bluff; Poltava stood "там, где старая дорога Киев—Харьков переходила
  Ворсклу". East of the fortress "branta skogbeväxta backar ner till floden
  och ett drygt en kvadratkilometer stort fält, som översvämmades varje år"
  ("steep wooded slopes down to the river and a field of over a square
  kilometre that flooded every year") [modern: Englund 1988, 59–64, as given
  in sv Wikipedia; wpsv-Slaget_vid_Poltava.wikitext, "Valplatsens terräng"].
- At the camp "русло реки за обрывом в районе лагеря находилось на расстоянии
  в 1–1,5 км" ("the river bed below the bluff by the camp was 1–1.5 km off")
  [modern: Artamonov 2020, 398; artamonov-2020.txt]. Today's main channel
  (OSM way 176794529) is 0.5–1.5 km from the bluff foot there: consistent.
- The floodplain had alder carr and marsh: Roos, cut off near the town, saw a
  line "som ryckte alt neder till morastet i ahlskogen" ("that moved right
  down to the morass in the alder wood") [attested: Roos, *Sanfärdig
  relation*, KKD II (1903) 219 ff.; karolikrig-2.txt, ~l. 10186]. The 1819 and
  early-18th-century plans draw the floodplain as many braided arms with
  woods and meadow.
- **Today's course is not the 1709 course** in detail (meanders and oxbows
  move; the 1819 plan has the main arm closer to the bluff at Poltava). Draw
  the floodplain as one wet area with today's main channel as the river
  (**fair**), and leave out the ponds, basins and the reservoirs at Krutyi
  Bereh (OSM ways 221357075/77/79) and the road and railway embankments across
  it (section 4).
- **Floodplain area** for ground cover: all land below 88 m east of the bluff
  (GEDTM30), within the frame (**fair**).

### 2.3 The Russian fortified camp near Yakovtsi

- **When**: built on the night of 25–26 June Julian (6–7 July Gregorian), after
  the army moved "почти на 5 км ближе к неприятелю" from Semenovka; "неподалеку
  от д. Яковцы пехотные полки, артиллерия и боевой обоз оградили себя новым
  обширным ретраншементом и поперечными редутами" ("near the village of
  Yakovtsy the infantry regiments, the artillery and the train enclosed
  themselves in a new, extensive retrenchment and transverse redoubts")
  [modern: Artamonov 2020, 374–375].
- **Shape and size**: "тылом примыкало к высокому обрыву над Ворсклой …
  ретраншемент имел форму неправильного многоугольника, как показано на
  первичных схемах Алларта 1709 г., а также картографа де Фера и
  инженер-архитектора Х. Я. Шварца, а не четкой трапеции или прямоугольника,
  как потом вычерчивалось на всех «парадных» схемах … Он состоял из
  нескольких, возможно, четырех бастионов и шести реданов … На схеме,
  приложенной к «Отчету» Левенгаупта, он изображен неправильной
  полуокружностью" ("its rear on the high bluff over the Vorskla … an
  irregular polygon as on Allart's first sketches of 1709, de Fer's and
  Schwartz's, not the neat trapezium or rectangle of all the later 'parade'
  plans … several, perhaps four, bastions and six redans … on the sketch with
  Lewenhaupt's report a ragged half-circle") [modern: Artamonov 2020, 375].
  Artamonov thinks the two polygonal works south of the camp on several plans
  were never built (note 111, citing Moltusov, *Уроки военной истории*, 226).
- **The 1819 plan, fitted** (section 3): a bastioned trace open to the bluff,
  corners W [34.5634, 49.6337], NW [34.5635, 49.6415], NE on the bluff
  [34.5751, 49.6452], SE on the bluff [34.5755, 49.6363]: **about 850 m east–west
  by 800–900 m north–south**, the west front facing the field, the south front
  facing Yakovtsi (**fair** for the size, **guess** ±300 m for the position;
  the fit's error).
- **On today's ground**: the plateau there is 158–162 m and flat; the bluff
  edge runs at 34.574–34.576 (GEDTM30). The command post monument (1973) at
  [34.56492, 49.6361] (OSM node 2376236059) lies inside the fitted outline. The
  reserve's boundary (OSM relation 13239303) takes in "місце розташування
  другого укріпленого табору" [modern: uk Wikipedia, reserve article;
  topo-wp-uk-reserve.wikitext] but no open source gives its trace; the museum
  and the Russian mass grave are west of it, on the field.
- **Recommendation**: draw the camp as a five-sided work with its back on the
  bluff edge: [34.5745, 49.6362] (SE, bluff), [34.5640, 49.6340] (SW),
  [34.5625, 49.6385] (W bastion), [34.5640, 49.6430] (NW), [34.5748, 49.6455]
  (NE, bluff); front rampart ~1.5 m, ditch ~2 m (Artamonov's estimate for the
  redoubts, 392). Mark it **guess** with the fit's ±300 m and Artamonov's
  "irregular polygon".
- **The gully before the south front**: "перед южной стороной которого на
  расстоянии мушкетного выстрела была промоина глубиной до 10–12 м и шириной
  5–6 м" ("before its south side, at musket shot, a gully up to 10–12 m deep
  and 5–6 m wide") [modern: Artamonov 2020, 386]; Lewenhaupt, approaching
  "вишневому саду" near "крайнему концу ретраншемента", met "глубокую,
  прорезанную ливневыми потоками промоину глубиной в две пики и не шире длины
  пики" ("a deep gully cut by storm water, two pikes deep and no wider than a
  pike's length") [attested: Lewenhaupt, as quoted in Russian by Artamonov
  2020, 398]. On today's ground the head of the **Yakivchanskyi yar** at
  [34.569, 49.630] lies exactly there (south-east corner of the camp, 400–600 m
  off); the railway cutting now runs into it (section 4), so the gully's own
  head is buried. Draw it as a gully from [34.5620, 49.6318] east to
  [34.5695, 49.6300] and down the yar (**guess**).

### 2.4 The redoubts

- **Six transverse redoubts** "построенными поперек прогалины, пролегавшей
  между яковчанским и малобудыщенским лесками" ("across the clearing between
  the Yakovtsi and Malye Budyshchi woods") [modern: Artamonov 2020, 375];
  Moltusov puts them "на расстоянии от 300 до 350 м друг от друга" and the line
  at 2 km; Artamonov disagrees that it ran so far (376). The corridor was
  "1,5-километровая прогалина" [Artamonov, 389]; sv Wikipedia (Englund) says
  1,200–1,500 m.
- **Four forward (longitudinal) redoubts**, built in the night before the
  battle, "по середине километровой прогалины между лесками у Малых Будыщ и
  Яковцов", the two nearest the Swedes smaller and half-built; perhaps
  60×60 or 70×70 m, set corner-on to the enemy; "Вглубь дефиле они вряд ли
  уходили на расстояние больше одного километра" [Artamonov 2020, 378];
  Moltusov 1,500 m (2010) or 500–600 m (2002) [Artamonov, note 124].
  Ramparts "вряд ли превышали полтора метра … рвы … не глубже двух метров"
  [Artamonov 2020, 392]. Trehubov et al.: "a 50×50 meters square" [2020, 97].
- **The 1909 markers**: "in 1909, during preparations for a commemoration of
  the two-hundredth anniversary … under the direction of Lieutenant-Colonel
  G. Lagorio, concrete obelisks (replaced with granite in 1939) were installed
  at the probable locations of the redoubts (in their imaginary centers)"; the
  third transverse redoubt was rebuilt in 2008–09 round its obelisk ("a ditch
  was dug around the site of the existing obelisk and a shaft with a breastwork
  was dug up") [modern: Trehubov et al. 2020, 97–98; topo-trehubov-2020.txt].
  Their positions in OSM (**fair**: placed in 1909 from the plans, not dug):

| Redoubt | OSM node | [lon, lat] | GEDTM30 |
|---|---|---|---|
| Transverse 1 (right wing, west) | 1382011353 | [34.53592, 49.63013] | 156.4 |
| Transverse 2 | 1375286393 | [34.53903, 49.62936] | |
| Transverse 3 (rebuilt 2008–09) | 512609082 | [34.54223, 49.62854] | 159.3 |
| Transverse 4 | 3491639237 | [34.54542, 49.62779] | |
| Transverse 5 | 3491639236 | [34.54862, 49.62700] | |
| Transverse 6 (left wing, east) | 2346514268 | [34.55183, 49.62620] | 156.3 |
| Longitudinal 1 (next to the line) | 1375286396 | [34.54115, 49.62690] | 157.6 |
| Longitudinal 2 (OSM "third") | 1375286397 | [34.54023, 49.62515] | |
| Longitudinal 3 (OSM "second"; unfinished) | 1375286394 | [34.53924, 49.62345] | |
| Longitudinal 4 (farthest south; unfinished) | 1375286395 | [34.53822, 49.62172] | 158.6 |

  The transverse line runs ESE for 1.2 km, 240–250 m between centres; the
  longitudinal line runs SSW for 590 m, ~200 m between centres, from 180 m
  south of transverse 2–3. OSM way 41684616 ("ruins", 34.5428–34.5444,
  49.6261–49.6270, about 110 × 95 m) is probably the rebuilt earthwork, but
  it sits 200 m SE of the transverse-3 obelisk: unresolved.
- **The 1819 plan, fitted**: transverse line [34.5420, 49.6270] →
  [34.5565, 49.6253] (1.06 km), longitudinal [34.5447, 49.6185] →
  [34.5469, 49.6244], meeting the transverse line at its third redoubt; the
  plan's two unfinished redoubts (W) are the southern two. Pattern and lengths
  match the obelisks; the whole is ~500 m east and ~250 m south of them,
  within the fit's error.
- The sv Wikipedia article also has "två redutter nära Jakovtsi" manned by
  1,700 men (attacked by Koltza's Wallachians) [modern: Englund 1988, 100, via
  wpsv-Slaget_vid_Poltava.wikitext]; Artamonov says Peter "над Ворсклой у
  Яковцов днем и ночью … держал посты в 1000 конных и столько же пеших"
  (386). No position: put them on the bluff edge south of the camp near Dalni
  Yakivtsi, about [34.5735, 49.6290] and [34.5730, 49.6255] (**guess**).
- **Recommendation**: use the obelisk positions (they are what visitors see,
  and the plans agree with their pattern), as 50 m squares set corner-on.

### 2.5 The woods

- **Yakovetsky wood** (Yakovchansky lesok): from the ravines north of the
  town to Yakovtsi: "Skogen sträckte sig från Poltavas utkanter i söder till
  byn Jakovtsi med det ryska huvudlägret i norr, byarna Pavlenki och Maloje
  Pavlenki i väst och sluttningarna till floden Vorskla i öst" ("the wood
  reached from Poltava's outskirts in the south to Yakovtsi … in the north,
  Pavlenki and Malye Pavlenki in the west and the slopes to the Vorskla in the
  east"), with "ett ravinsystem fyllda av bäckar och små tjärnar" [modern:
  Englund 1988, 59–64, via sv Wikipedia]. Roos hid "в Яковчанском лесу в
  полутора километрах от русского ретраншемента" [Artamonov 2020, 395].
  Fitted from the 1819 plan: the wooded ravines from [34.543, 49.591] to
  [34.570, 49.596] in the south, north to a front [34.541, 49.609] –
  [34.543, 49.617] – [34.559, 49.622] – [34.562, 49.629] – [34.564, 49.634],
  east to the bluff [34.576, 49.636] – [34.578, 49.616] (**fair**: plan and
  text agree). Today's remnants: the dendropark woods (OSM relations 3695057,
  3695058, 3695059, 3695062, 3672330, 10154932) and "Shvedskyi lis" (relation
  3068664). Roos's wood "a" on the plan fits at [34.551, 49.614] and
  [34.558, 49.617].
- **Budyshchi wood** (Malye Budyshchi, Malobudyshchansky): west of the
  corridor; "В лесу у Малых Будыщ подрубили деревья и устроили завалы" ("in
  the wood at Malye Budyshchi trees were cut down to make abatis")
  [Artamonov 2020, 375]; after the battle "сквозь завалы подрубленных
  деревьев, плетни, хатки, заросли и топь с ручьем у Малых Будыщ" [404].
  Fitted (wood "m" of the plan, where the Swedes fled): west edge
  [34.530, 49.627] – [34.530, 49.640] – [34.535, 49.659]; east edge
  [34.544, 49.630] – [34.547, 49.633] – [34.547, 49.652] – [34.549, 49.662]:
  **about 1.3 km wide and 3.5 km long**, its south end at the west end of the
  transverse redoubts (**fair**). It is gone today (fields, a quarry, OSM way
  220919699, and housing).
- **"Stora ouvragen"**: north of the corridor "ett skogbeklätt ravinsystem
  med byarna Tachtaulov, Osmatjiki och Zjuki utanför dess norra skogsbryn"
  [modern: Englund, via sv Wikipedia]. The 1819 plan shows wood all along the
  Budyshchi stream to Osmachki; I have no better outline than "the Budyshchi
  wood continued north-west to Takhtaulove" (**guess**).
- **Orchards**: a hill north-west of Poltava "täckta av vindruvsodlingar och
  stora körsbärsträdgårdar" (vineyards and big cherry orchards) [Englund, via
  sv Wikipedia]; Lewenhaupt's "вишневый сад" near the camp's south end
  [Artamonov 398]; village houses "omgivna av gärdesgårdar och körsbärsträd".

### 2.6 Ravines and hollows

| Name | Where | Source | Trust |
|---|---|---|---|
| **Pobyvanka** balka | W–E hollow at 49.657–49.660 from 34.555 west to 34.44 (stream OSM ways 777663512–29); lowest 135 m at [34.5513, 49.6585] | "Ныне балка Побыванка почти незаметна и представляет плавное и сухое понижение местности. Через нее … идет дорога на Опошню, но и 300 лет назад слабозаболоченная впадина с ручьем не была непроходимой" ("now barely noticeable, a gentle dry dip; the road to Opishnia crosses it; 300 years ago too the slightly marshy hollow with a brook was not impassable") [Artamonov 2020, 395]; Kreutz's cavalry stopped before it; the Russian dragoons re-formed beyond it | sure |
| Budyshchi / Ivonchentsi stream | through Mali Budyshcha [34.524, 49.642] and Ivonchentsi [34.516, 49.640]; valley at 137 m crossing lat 49.645 at 34.509 | "низину с ручьем, протекавшим через деревни Малые Будыщи и Ивонченцы" [Artamonov 2020, 376] | fair |
| Takhtaulove valley | the Pobyvanka's upper course runs through Takhtaulove (Osmachki) | OSM; uk Wikipedia ("колишня назва — Осмачки") | sure |
| Yakivchanskyi yar | between plateau and spur, head [34.569, 49.630], south to the floodplain at the monastery | GEDTM30; OSM street vul. Yakivchanskyi Yar (ways 325219535, 355535848) | sure |
| Gully before the camp's south front | head of the Yakivchanskyi yar (2.3) | Artamonov 386, Lewenhaupt via Artamonov 398 | guess |
| Ravines north of the town | Chamaryn yar [34.554–34.563, 49.599–49.601], Boikiv yar [34.567, 49.594–49.598], Babychiv yar [34.541–34.544, 49.597–49.599], all wooded in 1709 | OSM street names; 1819 plan | fair |
| "Ivanchintsy ravine", "Tachtaulova ravine" | not found under these names in the sources fetched; the Budyshchi stream and the Takhtaulove valley are the candidates | — | — |

### 2.7 Villages (today's places as points; 1709 extents from the plan)

| 1709 name | Today | [lon, lat] (OSM) | Note |
|---|---|---|---|
| Poltava | Poltava (centre node 27121360) | [34.5508, 49.5897] | fortress 2.1 |
| Yakovtsi (Yakovtsy) | **Dalni (Staryi) Yakivtsi** | [34.5740, 49.6255] (way 1426440837) | "колишнє село, яке виникло в XVII ст. у північній частині Монастирської гори — Яківчанській горі"; wooden church 1702 [modern: uk Wikipedia, Yakivtsi; topo-wp-uk-Yakivtsi.wikitext]. Today's "Yakivtsi" (way 1426449924, [34.5605, 49.6230]) was built over the battlefield from the 1950s. **sure** |
| Pavlenki | Pavlenky | [34.5436, 49.6030] (node 13116747133) | Swedish infantry quarters; the march started "от Павленок на запад" [Artamonov 387]. fair |
| Malye Pavlenki | not mapped; between Pavlenki and the Yakovtsi wood | — | guess |
| Malye Budyshchi | Mali Budyshcha | [34.5238, 49.6425] (node 13116766818) | fair |
| Ivanchintsy | Ivonchentsi | [34.5162, 49.6407] (node 13116766817) | fair |
| Tachtaulova / Osmachki | Takhtaulove | [34.5275, 49.6625] (node 337550506) | church [34.52087, 49.66416] (way 1347588878). fair |
| Zhuky | Zhuky | [34.5027, 49.6702] (node 337550213) | Pokrova church [34.49681, 49.67305]. fair |
| Pushkarivka | Pushkarivka | [34.4954, 49.5801] (node 7482769919) | Swedish baggage, 2.8. fair |
| Rybtsi | Rybtsi | [34.4800, 49.6157] (node 7482833901) | cavalry camp. fair |
| Petrivka (Petrovka) | Petrivka | [34.5761, 49.6989] (node 337548856) | crossing, 2.10 |
| Semenovka | Sem'ianivka | [34.5929, 49.6666] (node 337549629) | Russian camp 19–25 June Julian |
| Krutoi Bereg | Krutyi Bereh | [34.6138, 49.6178] (node 7482173851) | Russian camp across the river during the siege; the 1819 plan puts the village nearer the river opposite the town: the name may have moved |
| Pobyvanka | Pobyvanka | [34.5623, 49.6576] (node 1927310054) | |

### 2.8 Swedish quarters, baggage, assembly

- **Infantry and headquarters**: "vid och väster om 'klosterhöjden' nordöst om
  Poltava" ("at and west of the 'monastery height' north-east of Poltava")
  [modern: Wennerholm, Wolke, Moltusov, via sv Wikipedia]; Lewenhaupt went
  back "на стоянку к монастырю" on 21 June Julian [Artamonov 373]. Monastery
  [34.57705, 49.59563]; the quarters on the plateau west of it to Pavlenky,
  about [34.545–34.575, 49.595–49.605] (**fair**).
- **Cavalry**: "с 10(21) июня стояла между деревнями Рыбцы и Пушкаревка, в 4–5
  км западнее Полтавы" [Artamonov 2020, 378]: about [34.480–34.497,
  49.580–49.616] (**fair**).
- **Baggage**: on 26 June Julian about 16:00 "весь обоз, всю артиллерию
  нестроевых и раненых и 2 тысячи больных переместили к д. Пушкаревке на пять
  километров к западу от Полтавы"; at night the king's wagons "в сторону д.
  Пушкаревки к лесу. Фургоны вагенбурга устанавливались к холмам так, чтобы
  исключить нападение с тыла" [Artamonov 2020, 377]. "Söder om Pusjkarjovka
  stod större delen av arméns tross … delvis i skydd av en stor ravin"
  [modern: Englund, via sv Wikipedia]. The ravine south of Pushkarivka is the
  Vilshana valley (OSM stream ways 246690429, 276277640; 34.48–34.50,
  49.570–49.579): wagon park about [34.488, 49.574] (**fair**).
- **Assembly / start line**: the columns went "от Павленок на запад, потом
  свернули к северу на дорогу к русскому лагерю"; "в шестистах метрах от
  «множества редутов противника» пехота остановилась"; the march was 3.5 km
  [Artamonov 2020, 387–388]. 600 m south of longitudinal redoubt 4 is about
  **[34.537, 49.6163]** (**fair**): the king's litter was set down there
  ("Качалку короля опустили на землю", 388). The 1819 plan's "T" (where the
  king "собрал армию свою") fits as a line from [34.539, 49.595] to
  [34.515, 49.603], i.e. the quarters west of Pavlenky, not the start line.
- **Charles's litter during the battle**: see chronology; on the plan the king
  goes with the guards in the 4th (right) column, "in i Jakovtsiskogen"
  [sv Wikipedia, From 2007].

### 2.9 Roos's surrender

Roos, after the redoubts and the Yakovtsi wood, went "upp åth högden, der
Kongl. Maj:ts qwarter war" (up to the height where the king's quarters had
been), then "fram åth klåstret", found the church "alla dörrar och fönster
igengiorde med tegelsten", went "fram om klåstret i backen emoth staden",
was cut off from the siege works by a line from the town gate going down
"till morastet i ahlskogen", and so "måste draga mig in uthi den stora
guardesskantzen", setting fire to "den af skantzkorgar och fachiner giorde
blänningen emellan staden och skantzen" (the blind of gabions and fascines
between the town and the redoubt); he surrendered there to Rentzel's
lieutenant-colonel, with Rentzel's guns brought "neder ifrån staden", a
little after 9 by the clock [attested: Roos, *Sanfärdig relation*, KKD II
(1903); karolikrig-2.txt ~l. 10170–10230]. Artamonov: "в большой редут
гвардии на берегу Ворсклы" [403].

So the **great guards' redoubt** stood on the slope or foot below and between
the monastery and the town, near the alder marsh, joined to the siege lines by
a blind. The 1819 plan's Swedish works G along the floodplain below the
monastery fit from [34.5788, 49.5826] to [34.5830, 49.5963]. **Proposed
position: [34.5770, 49.5880]** (**guess**, ±300 m), on the floodplain edge
below the bluff between the monastery and the Podil gate.

### 2.10 Monuments and the crossing

| Site | OSM | [lon, lat] | Note |
|---|---|---|---|
| Russian mass grave ("Shvedska Mohyla" mound) | node 512609576 | [34.55274, 49.63140] | the mound is real (~5 m); the Sampsonievska church (1856) beside it, way 124087851 |
| Monument to the Swedes from the Russians (1909) | node 512609578 | [34.54340, 49.63294] | |
| Monument "to the Swedes from the Swedes" (1909) | node 1382011346 | [34.56616, 49.66007] | "біля села Побиванка, недалеко від північної межі поля" [modern: uk Wikipedia; topo-wp-uk-monument-swedes-from-swedes.wikitext] |
| Museum (1908–09) | way 124087844 | [34.5533, 49.6304] | |
| Russian command post (1973 marker) | node 2376236059 | [34.56492, 49.63610] | |
| Crossing of the Vorskla | node 1382011327 | [34.58767, 49.67784] | "Місце переправи російської армії на правий берег Ворскли трьома бродами 20 червня 1709 року" (OSM description); the 1819 key: "N. 20го переправилась чрез Ворсклу по мосту при деревне Петровке и тремя бродами O, и заняла лагерь P" ("on the 20th crossed by the bridge at Petrovka and three fords O and took up camp P") [Buturlin 1819; maps/ru-1819-2.jpg]; 20 June Julian = 1 July Gregorian. sure |
| Chapel of St George (1909) | way 226754104 | [34.53087, 49.61109] | beside the Cossack memorial cross (node 2355095174); on the Swedish start area |

There is no separate "Swedish grave mound" with a known position: the 1909
Swedish monuments stand where the Swedes fell; the mound called "Shvedska
Mohyla" is the Russian mass grave [modern: uk Wikipedia, Yakivtsi: "біля
кургану-могили полеглих у Полтавській битві"].

### 2.11 Roads of 1709

From the 1819 plan and today's street names (OSM `old-road` layer):

| Road | Today | Source | Trust |
|---|---|---|---|
| Poltava – camp – Opishnia, over the field and through the Pobyvanka | vul. Zinkivska (OSM ways 1093720257, 1114824337, 1575314448) | Artamonov 395; the march "свернули к северу на дорогу к русскому лагерю" (387) | fair |
| Poltava – Reshetylivka (the Swedes' road of flight, "n") | vul. Reshetylivska | 1819 plan key n | fair |
| Poltava – Kremenchuk | vul. Kremenchutska | 1819 plan, "Дорога въ Кременчугъ" by T | fair |
| Poltava – monastery – Yakovtsi along the bluff | vul. Monastyrska and the road through Dalni Yakivtsi | 1819 plan | fair |
| Podil descent to the bridge over the Vorskla | Podilskyi uzviz | 1819 plan, bridge F at [34.5808, 49.5863] (fit) | fair |
| Camp – Petrivka along the bluff top | — | 1819 plan sheet 2 | guess |

## 3. Period plans

| File | Plan | Fittable? |
|---|---|---|
| `maps/ru-1819-1.jpg`, `-2.jpg` | "План сражению при Полтаве … 27 Іюня 1709 года", D. P. Buturlin, *Военная история походов россиян в XVIII столетии* part 1 (St Petersburg 1819), BnF GE C-10882; a **topographic** plan (ravines in hachures, woods, villages, braided floodplain) with the works and moves, key on sheet 2. North to the right. | **Yes: fitted** (below) |
| `maps/husson-1709.jpg` | "Plan de la fameuse bataille … Poltawa", P. Husson, The Hague 1709 | schematic; not fitted |
| `maps/defer-1714.jpg` | N. de Fer, "La journée de Poltawa", Paris 1714 (one of Artamonov's "first" plans with the irregular camp) | schematic; not fitted |
| `maps/ru-early18.jpg` | "Полтавская баталия", manuscript, first quarter of the 18th century | stylised (rectangular camp, T of redoubts); not fitted |
| `maps/ka-french.jpg` | plan with French notes, Krigsarkivet (Commons copy, 1559 px only) | too small to read |
| `maps/pavlovsky-1895.jpg` | I. F. Pavlovsky's plan, 1895 (scale in versts) | late and generalised; useful for names (Осмачки, Патлаевка, Семеновка) |
| `maps/ru-1911.jpg` | Russian plan reproduced 1911 | not examined in detail |

Not found as open scans: Allart's plan (*Журнал Общества ревнителей военных
знаний* 1909, кн. 3, прил. 5), the Pokhodnaya kantselyariya drawing (RGADA),
Lewenhaupt's sketch, Krigsarkivet's own scans, the Schubert three-verst
sheet (19th c.; scans exist on map portals of unclear licence), the
Swedish General Staff's plans in *Karl XII på slagfältet* (1918–19), and
the 1722/1730 fortress plans.

### The fit of the 1819 plan (`fits/ru-1819-1.json`)

Control points (plan pixels in the 3840 × 3885 copy):

| Point | px | today | ref |
|---|---|---|---|
| Krestovozdvyzhenskyi monastery, cathedral (built 1689–1709) | 1355, 1862 | [34.57705, 49.59563] | OSM way 338170933 |
| Poltava old fortress, middle | 955, 1600 | [34.5665, 49.5822] | between the Uspenskyi cathedral and the Podil bastion |
| Yakovtsy church | 2302, 1883 | [34.57399, 49.62549] | Dalni Yakivtsi, middle |
| Malye Budyshchi church | 3083, 625 | [34.5239, 49.6422] | Mali Budyshcha, middle |
| Semenovka, middle | 3420, 2380 | [34.5916, 49.6688] | Sem'ianivka, middle |
| Osmachki, south end at the sheet edge | 3480, 720 | [34.5300, 49.6585] | Takhtaulove where the Pobyvanka valley crosses |
| (left out) Krutoi Bereg church | 1630, 2525 | [34.6140, 49.6181] | today's Krutyi Bereh is 1.2 km farther from the monastery than the plan's village |

Residuals (m, east / north; loo = leave-one-out error):

| Point | affine | | loo | thin-plate loo |
|---|---|---|---|---|
| Monastery | −79 | 43 | 144 | 128 |
| Fortress | 18 | −153 | 346 | 235 |
| Yakovtsy | 66 | 209 | 282 | 84 |
| Malye Budyshchi | 112 | 133 | 349 | 306 |
| Semenovka | 5 | −88 | 524 | 335 |
| Osmachki | −122 | −145 | 389 | 334 |
| **RMS** | **160** | | **358** | **257** |

A similarity fit (true scale, turned) is much worse (RMS 616 m): the plan is
squeezed in one direction, like Allart's plan ("сильно сжат масштаб с севера
на юг" [Artamonov, note 19]). The thin-plate fit is the best (leave-one-out
257 m); **positions from it are worth ±300 m**, more near the edges.
With so few and such soft points (villages), the fit tests the plan only
roughly; the redoubt pattern landing within 500 m of the 1909 obelisks is the
best check.

Positions the fit gives (thin-plate):

| Feature (plan letter) | [lon, lat] |
|---|---|
| Camp Q, corners W, NW, NE (bluff), SE (bluff) | [34.5634, 49.6337], [34.5635, 49.6415], [34.5751, 49.6452], [34.5755, 49.6363] |
| Redoubts R, transverse, W → E | [34.5420, 49.6270], [34.5449, 49.6267], [34.5477, 49.6263], [34.5505, 49.6260], [34.5534, 49.6256], [34.5565, 49.6253] |
| Redoubts, longitudinal, S → N (first two = W, unfinished) | [34.5447, 49.6185], [34.5454, 49.6204], [34.5462, 49.6223], [34.5469, 49.6244] |
| Budyshchi wood m, corners SW, W, NW, NE, E, SE | [34.5302, 49.6266], [34.5298, 49.6405], [34.5349, 49.6595], [34.5487, 49.6622], [34.5466, 49.6335], [34.5442, 49.6295] |
| Yakovtsi wood, front towards the field | [34.5413, 49.6091], [34.5427, 49.6175], [34.5588, 49.6220], [34.5623, 49.6291], [34.5641, 49.6337] |
| Roos's wood a | [34.5513, 49.6142], [34.5584, 49.6172] |
| Swedish line Z (re-forming by the wood, after the camp's fire) | [34.5468, 49.6335] to [34.5486, 49.6518] |
| Swedish army T (before the battle) | [34.5393, 49.5947] to [34.5149, 49.6027] |
| Swedish works G along the floodplain | [34.5788, 49.5826] … [34.5830, 49.5963] |
| Swedish approaches A | [34.5655, 49.5768] |
| Bridge F | [34.5808, 49.5863] |

## 4. Modern works to leave out of the relief

All are in `notes/osm-features.geojson` (layer `modern`) with their ids.

| Work | OSM | Note |
|---|---|---|
| **Poltava–Kyiv railway** across the field (1901) | ways 587645420, 587645421, 587645422, 587645423, 587645425 (and 182911362) | In a **cutting** from [34.540, 49.623] to [34.564, 49.6325], right between the redoubts and the camp (clear in the hillshade; ~10 m deep at [34.566, 49.6316]), then down the Yakivchanskyi yar on embankments, ways 276254439, 276254441, 276254445, 297354053 (34.567–34.573, 49.602–49.618). Restore the plateau and the yar |
| Railway and road embankments across the floodplain | ways 270611214, 270611215 (34.577–34.601, 49.592–49.609), 944535889/90, 1311368507, 271103302/3, 1312650608, 276147698 | |
| **Poltava air base** | military area way 1299282740 (34.461–34.510, 49.620–49.640), runway way 122995992 (34.468–34.508 at 49.627), aprons, taxiways, hangars; also way 311887734 | West of the Budyshchi wood; levelled |
| Quarry at Mali Budyshcha | way 220919699 (34.5225–34.5294, 49.6437–49.6484) | In the 1709 wood / village |
| Landfill on the field | way 1354649657 (34.530–34.533, 49.633–49.635) | |
| Other quarries and landfills | quarries 181012341, 631656189, 631792198/9, 641724208/9, 1092618441, relation 3271528; landfills 124543433, 220649985, 220649992, 1154818852, 1306907534, 1544587859/60 | |
| Main roads | trunk/primary/secondary ways (Kyivske shose, Zinkivska, Yevropeiska, …), 618 ways | small banks and cuts |
| Ponds, basins, reservoirs and dams | 137 ponds, 9 basins, 8 reservoirs (e.g. 221357075/77/79 at Krutyi Bereh), dams 179235353, 663146627/8, 667238216 | All later than 1709 or of unknown date: draw as stream or marsh |
| Built-up land | 873 residential, 133 industrial, 112 garage ways | Poltava and the suburbs over the field (Yakivtsi, Shvedska Mohyla, Pavlenky, Pushkarivka) |
| Stadiums and sports grounds | e.g. "Vorskla" stadium way 101579025, "Lokomotyv" 144340820 | levelled |
| Today's woods on the plateau | "Shvedskyi lis" relation 3068664, ways 228980138, 342136370/71, 1264601471/2, dendropark relations 3695057–62 | GEDTM30 keeps up to ~8 m of their canopy |

## 5. Ground cover in 1709

- **The open plateau**: "Slätten som omgav det ryska lägret i väst och norr
  var relativt platt och svagt lutande, och täcktes av torr lössjord" ("the
  plain round the Russian camp to west and north was fairly flat, gently
  sloping, and covered with dry loess soil"); the corridor between the woods
  was "beväxt med en del buskar och en och annan trädgrupp" ("grown with some
  bushes and the odd group of trees") [modern: Englund 1988, 62–64/70–71, via
  sv Wikipedia]. On 26 June Julian the Cossacks were "поднимая тучи пыли с
  прожаренной земли" ("raising clouds of dust from the scorched ground")
  [Artamonov 2020, 378]. West of Poltava "были сплошь открытые места" [374].
- **Crops**: no source fetched says what stood on the fields on the day. Rye
  in the Poltava region ripens in the first half of July Gregorian (harvest
  traditionally began after St Peter's day, 29 June Julian = 10 July
  Gregorian), so unharvested rye and spring grain would have stood ripening
  **[inferred]**; but after ten weeks of siege, with both armies foraging and
  the Russians burning "säden som stog uppå marken" round the Swedish camps
  earlier in the campaign [attested: a Carolean diary, KKD VIII (1913);
  karolikrig-8.txt l. 3704–3705, of an earlier stage], the fields near the
  camps were surely trodden and grazed **[inferred]**. Proposal: open steppe
  and trampled fields near the armies; standing grain only far from the camps
  (beyond the Pobyvanka, north-west), **guess**.
- **Woods**: Yakovtsi wood and the wooded ravines north of the town; the
  Budyshchi wood with abatis on its south and east edges; the woods round
  Takhtaulove (2.5).
- **Marsh**: the Vorskla floodplain, alder carr ("ahlskogen") and meadow, with
  braided arms (2.2); the Pobyvanka "слабозаболоченная впадина с ручьем"; the
  "топь с ручьем у Малых Будыщ" (2.6).
- **Villages**: clay houses with thatch, wattle fences and cherry trees
  [Englund, via sv Wikipedia]; Takhtaulove and Zhuky "из-за изгородей садов"
  (Gyllenkrok, via Artamonov 400–401).

## 6. Proposals

### The view

**Battle view: centre [34.538, 49.628], size [10, 13.5] km** (portrait; west
34.469, east 34.607, south 49.567, north 49.689). It takes in the fortress
(49.58) and the Swedish works, the monastery, Pushkarivka and the baggage
(34.488–34.497, 49.574–49.581), Rybtsi, the redoubts, the camp and the bluff,
the Yakovtsi and Budyshchi woods, Takhtaulove and Zhuky, the Pobyvanka, the
floodplain to 34.607 and the crossing at Petrivka (49.678) with 1 km to spare.
The air base sits inside the west part (to be excluded).

**The fight**: zoom to **[34.551, 49.630], 4.0 × 3.6 km** (redoubts, camp,
Budyshchi wood edge, Pobyvanka at the north edge).

**Terrain frame**: the GEDTM30 grid as fetched, 34.420–34.660 E,
49.540–49.720 N (17.3 × 20.0 km). With the view above, `margin: [0.25, 0.23]`
keeps the relief inside the grid (the default 0.25 runs 300 m past its south
edge, where GLO-30 fills in).

### Relief

```yaml
relief:
  base_smoothing_m: 60      # keeps the ravines (200-400 m across), the bluff and the Pobyvanka (400 m, 15-20 m deep); drops the obelisks, house plots and GEDTM30's speckle
  exaggeration: 2           # 70 m bluff and 15-25 m ravines over a 13 km frame; the default 4 makes the bluff a cliff
  contour_interval_m: 5     # plateau 155-162, Pobyvanka 135-140, floodplain 78-85
  resolution_m: 15
  margin: [0.25, 0.23]
  elevation:
    grid: research/downloads/topo-dtm
    source: "GEDTM30 v1.2 (OpenLandMap, Ho, Hengl et al. 2025), bare earth 1 arc-second, CC BY 4.0"
  exclude: section 4 (the railway cutting and yar embankments, the floodplain embankments, the air base, the Mali Budyshcha quarry, the landfill on the field, ponds and dams, today's woods on the plateau, built-up land)
  landforms:
    - { kind: valley, name: "Gully before the camp's south front", line: [[34.5620, 49.6318], [34.5695, 49.6300]], depth_m: 8, source: "Artamonov 2020, 386; Lewenhaupt via Artamonov, 398", estimate: "position from today's yar head; the railway has cut it" }
```

### Ground cover areas

```yaml
ground:
  default: { kind: steppe, text: "Dry loess plain, grazed and trodden near the camps; some bushes and tree groups in the corridor" }
  areas:
    - floodplain: below 88 m east of the bluff (34.575-34.66): marsh, alder carr and wet meadow with braided arms
    - woods: Yakovtsi wood and the ravines north of the town (fitted outline, 2.5); Budyshchi wood [[34.5302,49.6266],[34.5298,49.6405],[34.5349,49.6595],[34.5487,49.6622],[34.5466,49.6335],[34.5442,49.6295]] with abatis on its south and east edges
    - marsh: the Pobyvanka hollow below 140 m; the Budyshchi stream at Mali Budyshcha
    - orchards and villages: Dalni Yakivtsi, Pavlenky, Mali Budyshcha, Ivonchentsi, Takhtaulove, Zhuky, Pushkarivka, Rybtsi, Petrivka, Sem'ianivka
    - fields (guess): the plateau beyond the Pobyvanka and west of the Budyshchi wood
```

### Features for `battle.yaml`

Fortress (2.1), Swedish works A and G and the great guards' redoubt (2.1,
2.9), monastery, camp (2.3), ten redoubts (2.4) and the two at Yakovtsi
(guess), the woods (2.5), the Pobyvanka and Budyshchi streams and the
Yakivchanskyi yar (2.6), villages (2.7), the baggage at Pushkarivka (2.8),
the roads (2.11), the Petrivka crossing (2.10), the Vorskla (today's main
channel).

## Estimates (every figure here that is not a measurement)

| Item | Value | Basis | Trust |
|---|---|---|---|
| Camp outline | ~850 × 850 m, back on the bluff, SE [34.5745, 49.6362] … NE [34.5748, 49.6455] | 1819 plan fit; Artamonov 375 | guess (±300 m) |
| Camp rampart / ditch | ~1.5 m / ~2 m | Artamonov 392 (for the redoubts) | guess |
| Redoubt positions | the 1909/1939 obelisks | Lagorio 1909 from the plans; 1819 fit within 500 m | fair |
| Redoubt size | 50 × 50 m (Trehubov) to 60–70 m (Artamonov) | | fair |
| Two redoubts at Yakovtsi | [34.5735, 49.6290], [34.5730, 49.6255] | Englund via sv Wikipedia; no position in any source | guess |
| Gully before the camp | head of the Yakivchanskyi yar, [34.5620, 49.6318] → [34.5695, 49.6300] | Artamonov, Lewenhaupt; GEDTM30 | guess |
| Budyshchi wood | 1.3 × 3.5 km, east edge 34.547 | 1819 fit | fair |
| Yakovtsi wood front | [34.541, 49.609] → [34.564, 49.634] | 1819 fit; Englund | fair |
| Swedish start line | ~[34.537, 49.616] | 600 m south of longitudinal redoubt 4 (Artamonov 387–388) | fair |
| Great guards' redoubt (Roos's surrender) | [34.5770, 49.5880] | Roos's route; 1819 works G | guess (±300 m) |
| Fortress outline | today's ring of prospekt Hrytsaienka – vul. Panianka | uk Wikipedia | guess (±100 m) |
| Swedish baggage | [34.488, 49.574] | Artamonov 377; Englund | fair |
| Swedish cavalry camp | 34.480–34.497, 49.580–49.616 | Artamonov 378 | fair |
| Floodplain | below 88 m | GEDTM30; plans | fair |
| Vorskla channel | today's main channel | | guess in detail |
| Crops | trampled near the armies; ripening grain far off | inference from the date and the siege | guess |

## Uncertainties, in short

- The camp's exact trace is not in any open source; the 1819 plan's
  bastioned trace is a later regularised drawing (Artamonov calls such plans
  "parade" plans). Position ±300 m.
- The redoubt obelisks are 1909 estimates, not excavated positions; the
  Swedish–Ukrainian metal-detector surveys (Knarrström 2007–08, Mandzy 2012,
  Mandzy, Knarrström & Nilsson 2017) would settle them but were not open.
- GEDTM30 is 30 m and model-cleaned; it keeps ~8 m of today's woods on the
  plateau, so those woods must be excluded.
- The railway cutting has removed the head of the gully before the camp.
- No crop is attested for the day.

## What could not be fetched

- A. Mandzy, "Using munitions and unit frontage: new evidence about the
  Russian main battle line at Poltava (1709)", *Fasciculi Archaeologiae
  Historicae* 25 (2012) 67–75: the repository (scholarworks.moreheadstate.edu)
  answered 403 to scripts and to the fetch tool.
- Konovaltjuk & Lyth, *Poltava 1709*; Moltusov's books; Mandzy, Knarrström &
  Nilsson 2017; Englund 1988 (used only through sv Wikipedia's citations):
  not open.
- The Poltava fortress article by Puholovok on chtyvo.org.ua: 403.
- The core.ac.uk PDF found by search (477715672): 403.
- Wikipedia ru/en/sv place articles at the end of `fetch.d/topography.sh`:
  Wikipedia answered 429 for an hour on 12–13 December 2026; the block stops
  there and fetches them on the next run.
