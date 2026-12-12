# Forces: the battle of Poltava, 27 June 1709 (Julian) = 28 June (Swedish) = 8 July (Gregorian)

Notes for `battle.yaml` (units, strengths, frontages, losses). Each claim is marked:

- **[attested: source, page]**: written by a participant or a contemporary (1709 to about 1740):
  Peter's Journal, the Russian "Обстоятельная реляция", Gyllenkrok, Lewenhaupt, Creutz, Weihe,
  the anonymous "Relation of the battle of Pultowa" printed with Adlerfelt (1740).
- **[modern: who, work, page]**: a later study, including Wikipedia (which here mostly retells
  Englund, Moltusov, Konovaltjuk & Lyth, Krotov, Wennerholm and the Swedish General Staff).
- **[inferred]**: my own reckoning from the figures cited beside it.

**Calendars.** The Russian texts use the Julian calendar (the battle "27 июня"); the Swedish ones
use the Swedish calendar (28 June); Wikipedia en and the map use the Gregorian (8 July). The night
march began on the evening of 27 June Swedish = 26 June Julian = 7 July Gregorian. Hours are local
sun time as the sources give them.

Files are in `research/downloads/`. Quotations are from the files named. Page numbers are the
printed pages shown in the OCR; where there is none, the note gives a line number in the file.
Russian, Swedish and Ukrainian quotations are followed by my translation. In quotations
from the OCR of the 1909 collection the OCR's "Ъ" for "ѣ" and "1" or "!" for "і" are written as the
letters meant; nothing else is changed.

## 1. Texts used, and how far to trust them

- **Peter's Journal** (*Журнал или поденная записка Петра Великого*, St Petersburg 1770,
  pp. 209–241), reprinted in the 1909 jubilee collection *Полтавская битва* (Общество ревнителей
  военных знаний; `poltavskaia-bitva-1909-jubilee.txt`, the Journal from about line 1555, fetched
  by the chronology block). Official, Julian dates. Gives the redoubt fight, Rentzel against Roos,
  the camp reserve, Volkonsky's six regiments, the 9,234 Swedish dead, the hat and the saddle.
- **The "Обстоятельная реляция"** (the official relation sent out after the battle), with its
  "роспись" of prisoners and trophies and the continuation on Perevolochna, in Golikov's reprint
  inside the same 1909 collection (about lines 4856–5230). Its tables of the Perevolochna
  prisoners are badly garbled in the OCR; only the clean figures are used.
- **Gyllenkrok's relations** (Axel Gyllenkrook, *Relationer från Karl XII:s krig*, ed. Sjöberg
  1913; `gyllenkrok-relationer-1913.txt`, fetched by the chronology block). Written in Moscow
  captivity, 1711. He drew up the four infantry columns himself; he is sour about Rehnskiöld.
  Swedish calendar.
- **The anonymous "Relation of the battle of Pultowa"** printed as an appendix to Adlerfelt,
  *The Military History of Charles XII* (London 1740), vol. 3, pp. 196 ff. (`adlerfeld-1740-v3.txt`).
  The author says he was a prisoner in Muscovy in 1713. OCR has the long s; quotations below are
  normalised to "s".
- **Lewenhaupt, Creutz, Weihe, Siltmann**: I could not fetch their texts. They are quoted here
  only as Artamonov (2020) gives them, in Russian translation, and marked "via Artamonov".
- **Artamonov, *Полтавская битва. Генеральная баталия Северной войны 1700–1709*** (Moscow 2020;
  `artamonov-2020.txt`, fetched by the chronology block). The fullest modern Russian study open to
  me; he uses Krotov's archive figures. He is critical of Swedish writers who make the Swedish
  infantry small. Page = the running head in the OCR.
- **Tacitus.nu** (Örjan Martinsson), Poltava pages (`tacitus-poltava-*.html`, with `.txt` and
  `.flat` beside them). A careful digest of Wennerholm (*Emporterade troféer*, 2000), the General
  Staff (*Karl XII på slagfältet*, 1919), Weihe's diary, Englund, Konstam, Dorrell, Moltusov and
  Krutov, with the captured-colour evidence for who stood where.
- **Swedish Wikipedia, *Slaget vid Poltava*** (`wpsv-Slaget_vid_Poltava.*`). A long, detailed
  article built on Englund, Konovaltjuk & Lyth, Moltusov and the General Staff. It names the
  battalion commanders and gives the Russian detachments man by man.
- **Russian Wikipedia, *Полтавская битва*** (`wpru-Poltavskaya_bitva.*`), with Pavlovsky's 1908
  order of battle quoted in its wikitext; **English and Ukrainian Wikipedia** (`wpen-*`, `wpuk-*`).
- **Not open to me**: Englund, *Poltava* (1988); Konovaltjuk & Lyth, *Poltava 1709* (2009);
  Moltusov, *Poltava 1709 – Vändpunkten* (2009); *Karl XII på slagfältet* (1918–19); Wennerholm;
  Krotov; Bespalov; Lewenhaupt's and Creutz's relations in the original. Each is cited only as
  the works above report it.

## 2. Numbers on each side

### 2.1 The Swedish army

| Source | Whole army near Poltava | In the attack | Notes |
|---|---|---|---|
| General Staff 1919 | 24,700 regulars, 22,450 fit; ~6,000 irregulars | 8,170 foot in 18 bn, 7,800 horse in 109 sq, 4 guns | via sv Wikipedia; Englund follows it |
| Wennerholm 2000 | 22,740 privates (fit 20,600 or so), +10 % NCOs | foot ≈ 8,800 privates fit | via Tacitus `swe-strength` |
| Relation (Adlerfelt app.) | "no more than twenty thousand men, including the wounded and the sick" | "at the utmost ... no more than ten or twelve thousand men" | [attested: Adlerfelt 1740 III, pp. 222, 226] |
| Peter's Journal / Relation | (inflated) | (inflated) | Tacitus `plans`: the official plan "greatly exaggerates the number of Swedish regiments" |
| Artamonov 2020 | ~28,000 with non-combatants | ~22,000 regulars (14,000 foot, ~8,000 horse) and ~1,000 Vlachs | [modern: Artamonov, p. 385] |
| ru Wikipedia | up to 37,000 incl. up to 10,000 Cossacks | ~8,000 foot (18 bn), 7,800 horse (109 sq), ~1,000 Vlachs | [modern: ru Wikipedia] |
| en Wikipedia infobox | 31,392 (Krotov) | 16,500 (8,700 foot, 7,800 horse), 4 guns | [modern: en Wikipedia, after Moltusov p. 93 and Krotov pp. 297–300] |

The General Staff's detail, in sv Wikipedia: infantry 11,270 with 1,070 NCOs, 9,300 effective;
cavalry 6,840 troopers and 6,240 dragoons, 13,080 in all, 11,900 effective; 1,850–2,000 officers.
For the attack, "8 170 fotsoldater fördelade mellan 18 bataljoner och 7 800 ryttare och dragoner
fördelade mellan 109 skvadroner" (8,170 foot soldiers in 18 battalions and 7,800 troopers and
dragoons in 109 squadrons), with about 1,210–1,260 officers [modern: sv Wikipedia, Slagordning].

Artamonov's case for a larger Swedish infantry: the English envoy Jefferyes wrote on 9 July (n.s.)
of a Swedish army of 21–22,000 in the battle; Siltmann, who rode with the king, put the Swedes
ready for the attack at 24,000; Whitworth reports Rehnskiöld telling Peter 30,000, of which 19,000
regulars [modern: Artamonov, p. 384, citing these]. He reckons 9,234 killed + 2,973 captured +
14,267 surrendered at Perevolochna + ~1,300 who crossed with the king ≈ 28,000, and from that about
22,000 regulars in the attack [modern: Artamonov, pp. 384–385]. Against this, Lewenhaupt (via
Artamonov) and Weihe put the infantry of the final attack at "не превышало 4 000" (did not exceed
4,000) [attested: Lewenhaupt, via Artamonov p. 409].

**Settled on (for the map):** the General Staff's 18 battalions with **8,170** foot and 109 squadrons
with **7,800** horse in the attack, plus ~30 gunners with 4 guns. This is the figure every Swedish
and most English and Russian works use, and it fits Gyllenkrok's column count. Artamonov's larger
infantry should be noted in the site text as a minority view. [inferred]

### 2.2 The Russian army

| Source | Whole army | In the main battle | Guns |
|---|---|---|---|
| Moltusov (via en/sv Wikipedia) | 52,100 regulars (33,500 foot, 18,600 horse) + 23,000 irregulars | 24,500 foot, 14,600 dragoons | |
| Krotov (via en Wikipedia) | 75,000–80,000 | 42,660 (incl. 3,000 Kalmyks) | 102 (86 in the battle); Krotov also 302 (via ru Wikipedia) |
| ru Wikipedia | 50,000–80,000 | 32,000 foot; cavalry ~21,000 or 24,500 | Englund: 102 |
| General Staff 1919 (via Tacitus) | 61 bn; 23.5 dragoon regiments of ~425 = 10,000 | | 72 |
| Tacitus summary | 50,000–55,000 effective regulars, excl. Poltava garrison of 4,000 | 42 bn + 17.5 dragoon regiments = 28,500–31,500 | |
| Artamonov 2020 | | two lines: 22,037 foot and 12,168 dragoons (7,709 right, 4,459 left) | 68 regimental guns in the line |
| Relation (Adlerfelt app.) | "eighty thousand regular troops, twenty thousand Cossacks, and as many Calmucks" | | "120 pieces of ordnance" in the entrenchment |
| Lewenhaupt (via Artamonov) | | 22,000 foot in two lines, 10,000 more in the retrenchment | 132 |

[modern: Moltusov p. 93 via en Wikipedia; Krotov pp. 271, 273 via en Wikipedia; Tacitus
`rus-strength`; Artamonov p. 406] [attested: Adlerfelt 1740 III, pp. 222, 230; Lewenhaupt via
Artamonov p. 409]

The official relation itself says only one Russian line fought: "изъ нашей пѣхоты токмо одна
линия, въ которой съ десять тысячь обрѣталось, съ неприятелемъ въ бою была, а другая до того бою не
дошла" (of our infantry only one line, in which there were some ten thousand, was in action with the
enemy; the other never came into the fight) [attested: Обстоятельная реляция, 1909 collection,
line 4983].

**Settled on:** infantry in the camp about 27,000–29,500 in 59–60 battalions; 42 battalions
(~18,000–22,000) in the two lines of the main battle; redoubts 4,730 in 12–13 battalions; dragoons
about 9,000–12,000 at the redoubts and in the main battle; ~70 guns in the main battle line. [inferred]

## 3. The Swedish order of battle for the attack

### 3.1 Command

- **Charles XII**, wounded in the foot on 17 June (Julian), carried on a litter between two horses;
  he gave the command to **Field Marshal Rehnskiöld** [modern: sv Wikipedia; ru Wikipedia].
- **General Lewenhaupt** commanded the infantry; he says most officers knew him only by name
  [modern: Artamonov, p. 384, after Lewenhaupt].
- **The cavalry**: under Rehnskiöld; Creutz led the right wing, Hamilton the left; Schlippenbach
  was to lead the cavalry but rode off to reconnoitre and was taken, so Creutz in practice led it
  for the rest of the day [modern: sv Wikipedia, Uppmarschen]. ru Wikipedia gives Schlippenbach a
  vanguard of 12 squadrons [modern: ru Wikipedia].
- Weihe: "на правом крыле во главе королевской Лейб-гвардии был генерал-майор Стакельберг, на
  левом — во главе Вестманландского полка был генерал-майор Спарре" (on the right wing at the head
  of the King's Life Guard was Major General Stackelberg; on the left, at the head of the
  Västmanland regiment, Major General Sparre), and the infantry "в две линии" (in two lines)
  [attested: Weihe, via Artamonov p. 389]. Weihe's two lines and Stackelberg-with-the-Guards differ
  from the column lists below.

### 3.2 The four infantry columns

Gyllenkrok drew up the columns on the afternoon of Sunday 27 June (Swedish): "i första columnen
på höger 4 batalioner, andra columnen och 4 batalioner, 3 columnen åth vänster 5 batalioner, fjerde
... sees af afritningen" (in the first column on the right 4 battalions, the second column also 4,
the third column to the left 5, the fourth ... see the drawing) [attested: Gyllenkrok, relation of
1711, pp. 111–112]. Rehnskiöld told him to march them off by the left ("Vänster af"), the cavalry
in six columns by the right [attested: Gyllenkrok, p. 111].

Two lists agree on the battalions but not on who led the right-hand column:

| Column (left to right) | Leader (sv Wikipedia, Artamonov) | Leader (Tacitus) | Battalions | Men (General Staff / Weihe) |
|---|---|---|---|---|
| 1st from left | Maj. Gen. **Axel Sparre** | Sparre ("fourth column") | Västmanland 2 (Col. Erik Sparre), Närke-Värmland 2, Jönköping 1 (Col. Georg von Buschwaldt) | 1,100 + 1,200 + 300 = 2,600 |
| 2nd | Maj. Gen. **Berndt Otto Stackelberg** | Stackelberg ("third") | Västerbotten 2 (Col. Gideon Fock), Östergötland 1 (Col. Anders Appelgren), Uppland 2 (Col. Gustaf Stiernhöök) | 600 + 380 + 690 = 1,670 (Tacitus: 1,900) |
| 3rd | Maj. Gen. **Carl Gustaf Roos** | Roos ("second") | Dalarna 2 (Col. Gustaf Henrik von Siegroth), Life Guard 2nd and 3rd bn | 1,100 + ~900 = ~2,000 (Tacitus: 2,300) |
| 4th, right | Maj. Gen. **Anders Lagercrona** | Col. **Carl Magnus Posse** ("first") | Kalmar 1 (Col. Gustaf Ranck), Skaraborg 1 (Col. Carl Gustaf Ulfsparre), Life Guard grenadier bn and 1st bn | 500 + 500 + ~900 = ~1,900 (Tacitus: 2,100) |

The Life Guard had 1,800 men under Col. Carl Magnus Posse in all four battalions [modern: sv
Wikipedia, Huvudstyrkan; Artamonov p. 384 (Sparre 5, Stackelberg 5, Roos 4, Lagercrona 4);
Tacitus `redoubt-battle`]. Lewenhaupt's planned line, left to right, is given by Tacitus as:
Västmanland, Närke-Värmland, Västerbotten, Östergötland, Uppland, Dalarna, Life Guard, Jönköping,
Kalmar, Skaraborg [modern: Tacitus `oob`, after Wennerholm]. (Tacitus prints the list right to left;
in the order of its table: Skaraborg, Kalmar, Jönköping, Livgardet, Dalregementet, Uppland,
Östergötland, Västerbotten, Närke-Värmland, Västmanland.)

**The 18 battalions and their strength** (privates; add ~10 % for NCOs; officers apart):

| Regiment | Bn | Wennerholm (fit) | General Staff | Weihe |
|---|---|---|---|---|
| Life Guard (Livgardet), incl. three "3-männing" regiments in its ranks | 4 | 2,250 | 1,800 | 1,800 |
| Uppland | 2 | 600 | 690 | 470 |
| Östergötland | 1 | 380 | 380 | 380 |
| Jönköping (with Österbotten men) | 1 | 450 | 300 | 300 |
| Kalmar | 1 | 500 | 500 | 500 |
| Skaraborg | 1 | 400–440 | 500 | 300 |
| Närke-Värmland (with Nyland and Åbo 3-männing men) | 2 | 1,050 | 1,200 | 1,200 |
| Västmanland | 2 | 1,120 | 1,100 | 1,100 |
| Dalarna (Dalregementet, with Hälsinge men) | 2 | 1,100 | 1,100 | 1,100 |
| Västerbotten | 2 | 900 | 600 | 600 |
| **Sum** | **18** | **8,770** | **8,170** | **7,750** |

[modern: Tacitus `swe-strength` (Wennerholm, General Staff, Weihe); sv Wikipedia] The composite
battalions (3-männings in the Guard, Hälsinge in Dalarna, Österbotten in Jönköping, Nyland and Åbo
men in Närke-Värmland) are shown by the colours the Russians took [modern: Tacitus `oob`, `Roos`,
`redoubt-battle`].

### 3.3 The six cavalry columns

Order from Creutz's list, written in captivity at Peter's request [attested: Creutz, via Artamonov
p. 385, where Peter "дал мне лист бумаги и предложил, чтобы я расписал все конные полки ... и какие
генерал-майоры и полковники командовали шестью колоннами" (gave me a sheet of paper and asked me
to write down all the horse regiments ... and which major generals and colonels led the six
columns)]. Tacitus follows Creutz:

| Column | Leader | Regiments (squadrons) | Strength (Wennerholm fit / General Staff) |
|---|---|---|---|
| 1 (right) | Maj. Gen. **Carl Gustaf Creutz** | Livregementet till häst (12), Drabant Corps (1), Life Dragoons (4) | 900 / 1,000; 100; ? |
| 2 | Col. **Gustaf Horn** | Norra Skånska (8), Småland (8) | 600 / 600; 510 |
| 3 | Col. **Gustaf Adam Taube** | Hielm's dragoons (8), Taube's dragoons (8), Södra Skånska (4) | ?; ?; ~270 (half of 540) |
| 4 | Col. **Carl Gustaf Dücker** | Gyllenstierna's dragoons (8), Dücker's dragoons (8) | ? (Weihe: Gyllenstierna 300); ? |
| 5 | Col. **Anders Torstensson** | Nyland (8), Uppland 3-männing (8) | 525; 420 |
| 6 (left) | Maj. Gen. **Hugo Johan Hamilton** | Skånska Stånds-dragoons (8, Prince Maximilian of Württemberg), Åbo & Björneborg (8), Östgöta (8, Hamilton's own) | 500 (GS); 470 / 800; 600 / 800 |
| **Sum** | | **109 squadrons** | **7,800** (General Staff) |

[modern: Tacitus `redoubt-battle`, `swe-strength`, `swedes`] Columns 1–3 formed the right wing
under Creutz, 4–6 the left under Hamilton [modern: sv Wikipedia]. sv Wikipedia gives some
regiments 10 squadrons (Nyland, Gyllenstierna, Dücker; Skånska Stånds and Hielm "8 eller 10") and
puts the Uppland Stånds-dragoons (Wennerstedt) in the left wing; Tacitus has the Uppland
Stånds-dragoons at the baggage, and Gyllenkrok found "öfverste Wennerstedt" at the baggage during
the rout [attested: Gyllenkrok, p. 122]. I follow Tacitus. Average squadron ≈ 7,800 ÷ 109 ≈ **72
riders** [inferred].

Weihe: Creutz "во главе лейб-драгун" (at the head of the Life Dragoons) on the right, Hamilton
"во главе Сконских драгун" (at the head of the Scanian dragoons) on the left, and the king with
"драбантами и 24 гвардейцами" (the drabants and 24 guardsmen) at the Life Guard [attested: Weihe,
via Artamonov p. 390].

### 3.4 Artillery in the attack

- Four regimental guns, with four ammunition carts and about 30 gunners under Capt. Hans
  Clerckberg; sv Wikipedia calls them 3-pounders [modern: sv Wikipedia], Tacitus (after Englund)
  4-pounders [modern: Tacitus `swe-strength`]. They fired the double Swedish watchword at about
  04:00 as the signal to advance [modern: sv Wikipedia].
- The Russians list "4 пушки; понеже болѣе у неприятеля при баталии не было, а оставлены были въ
  обозѣ" (4 cannon, since the enemy had no more at the battle; the rest were left in the baggage)
  [attested: роспись of the Обстоятельная реляция, 1909 collection, line 5090].

### 3.5 Left behind: the siege works, the posts and the baggage at Pushkarivka

| Where | Who | Strength |
|---|---|---|
| Siege works at Poltava (Col. Johan Cronman over both) | Södermanland 1 bn (Col. Gabriel von Weidenhaijn, killed), Kronoberg 1 bn (Col. Johan Cronman); 4 sq Life Dragoons; the siege guns; a 30-rider post in the suburb | 1,300 in all (sv Wiki); Wennerholm 500 + 500 inf., Weihe 300 + 300; Life Dragoons 200 |
| Nizhni Mlyny | Life Guard detachment (Capt. Gabriel Johan Lagerhjelm) | 200 |
| Novye Sanzhary | Meijerfeldt's dragoons; from 26 June the rear artillery train | 1,000 (Artamonov: 1,200) |
| Biliki | Lt Col. Thomas Funck, mostly Dücker's dragoons | 300 |
| Kobeliaki and Sokolki | Lt Col. Göran Silfverhielm, mostly Södra Skånska | 500 |
| Baggage at Pushkarivka (25 sq) | Swedish Adelsfana 4 sq (Anders Ramsvärd), Livonian Adelsfana 1, Karelska 4 (Col. Carl Kruse), Uppland Stånds-dragoons 4 (Wennerstedt), Schlippenbach's dragoons 4 (Lt Col. von Kaulbars), Schreiterfelt's 4, Albedyhl's 4 | 2,064 (Tacitus) |
| Baggage: artillery | Col. Rudolf von Bünau: 16 × 3-pdr, 5 × 6-pdr, 2 × 16-pdr howitzers, 5 × 6-pdr mortars | 28 guns, ~150 men |
| Baggage: infantry | detachments from the regiments, at least 70 from Uppland | ≥ 300 |
| Baggage: the sick | mostly sick and wounded | 2,200 (sv Wiki); 2,000 (Artamonov) |
| Diversion toward Yakovtsy | the Vallack (Vlach) regiment, Col. Sandul Koltza (taken) | ~1,000 |

[modern: sv Wikipedia, Övriga posteringar; Tacitus `swe-strength`, `swedes`; Artamonov p. 377]
Gyllenkrok confirms the 300 foot at the guns: "fick jag 300 man infanterie friskt folck tillsammans,
dem jag stälte hoos artollerie" (I got 300 fit infantry together, whom I posted with the artillery),
and Major Strömschiöld of the Life Dragoons coming in from the watch at Poltava [attested:
Gyllenkrok, p. 122].

### 3.6 Mazepa's Cossacks and the Zaporozhians

- Ordered to stay in the camp at Pushkarivka [modern: sv Wikipedia ("Mazepas och Gordejenkos
  trupper beordrades att stanna kvar i sitt härläger vid Pusjkarjovka")].
- Strength: "около 4 тыс." Zaporozhians and "около 1 тыс." hired Cossacks (serdiuks), left in the
  baggage [modern: Artamonov, p. 383]; 3,000–7,000 [modern: en Wikipedia, note]; Englund about
  3,000, the General Staff's sources up to 10,000 [modern: Tacitus `swe-strength`]; ru Wikipedia
  "до 10 тысяч реестровых и низовых запорожских казаков" (up to 10,000 registered and Zaporozhian
  Cossacks).
- "Некоторое количество запорожцев все же добровольно пристало к левой колонне шведской конницы"
  (some Zaporozhians did of their own will join the left column of the Swedish horse)
  [modern: Artamonov, p. 388].
- Leaders: Mazepa (at the baggage, 8 km from the field [modern: Artamonov, p. 388]); Kost
  Hordiienko (Gordeenko), koshovyi otaman of the Zaporozhians [modern: sv Wikipedia].

## 4. The Russian army

### 4.1 Command

- **Peter I** in overall command; **Field Marshal Sheremetev** nominally over the infantry;
  **Menshikov** over the cavalry, with **Lt Gen. Carl Ewald von Rönne** (wounded at the redoubts)
  and **Lt Gen. Rudolph Felix Bauer (Baur)**; **Lt Gen. Jacob Bruce** over the artillery
  [modern: ru Wikipedia; sv Wikipedia].
- Infantry divisions in the main battle: **Lt Gen. Mikhail Golitsyn** (guards, right), **Gen.
  Anikita Repnin** (centre), **Gen. Ludwig Nikolaus von Hallart (Allart)** (left)
  [modern: sv Wikipedia; Artamonov p. 405]. Note: "Allart" and "Hallart" are the same man.
- Artamonov: "царь, распоряжавшийся всей армией, принял командование правым, а Меншиков левым
  крылом. Пехота на левом фланге подчинялась Л.Н. Алларту, на правом — М.М. Голицыну. А.И. Репнин
  отвечал за центр пехоты. Драгунами на левом крыле командовал И.К. Хайнске, на правом — Р.Х. Боур"
  (the tsar, directing the whole army, took command of the right wing, Menshikov of the left. The
  infantry on the left flank was under Hallart, on the right under Golitsyn. Repnin answered for the
  centre of the infantry. The dragoons on the left wing were commanded by Heinske, on the right by
  Bauer) [modern: Artamonov, p. 405].
- Pavlovsky (1908) puts Sheremetev in charge of the right of the position, Peter of the centre,
  Menshikov of the left; brigadiers Aigustov (first line) and Fichtenheim (second line) under
  Repnin; Weisbach, Schaumburg, Boehm and Col. Prince Dolgorukov commanding parts of the line
  [modern: Pavlovsky 1908, quoted in ru Wikipedia wikitext].

### 4.2 The redoubts and their garrisons

**How many.** Six transverse redoubts were built first, and four more (the "longitudinal"
redoubts) in the night before the battle, in the gap between the Malye Budyshchi and Yakovtsy woods
[modern: Artamonov, p. 378]. Peter's Journal: the Swedes took "только двумя редутами (которые тоя
ночи зачаты были и не отдѣланы)" (only two redoubts, which had been begun that night and were not
finished) [attested: Journal, 1909 collection, line 1646]. Gyllenkrok heard the axes and saw "att
fienden arbetade på 2:ne redouter" (that the enemy was working on two redoubts) [attested:
Gyllenkrok, p. 112]; sv Wikipedia (after Englund) says he found four new redoubts. Moltusov adds two
larger redoubts at Yakovtsy south of the camp (twelve in all) [modern: Tacitus `redoubt-battle`; sv
Wikipedia].

**Size.** "Все редуты, возможно, размером 60 х 60 м или 70 х 70 м" (all the redoubts were perhaps
60 × 60 m or 70 × 70 m), set no closer than 100–150 m apart; the two nearest the Swedes smaller and
unfinished [modern: Artamonov, p. 378]. (For the topography agent.)

**Numbering.** Artamonov numbers the longitudinal redoubts from the camp outward, so the two
unfinished ones are **No. 10 and No. 9** and the one Roos could not take is **No. 8**
[modern: Artamonov, pp. 379, 391]. Swedish writers (and sv Wikipedia) count from the Swedish side:
first, second, **third** redoubt. The map should name them by its own ids and give both numbers.

**Garrisons.**

| Regiment (Krutov / Moltusov / Artamonov) | Men | Bn | Commander (sv Wikipedia) |
|---|---|---|---|
| Belgorod (Belgorodski) | 1,067 | 2 (Wennerholm 3) | Vasily Levashov |
| Yamburg (Vestov's) | 682 | 2 | Yakov Vestov |
| von Delden's | 893 | 2 | Jeremei von Delden |
| Nelidov's | 749 | 2 | Ivan Nelidov |
| Nechaev's (Moscow streltsy) | 634 | 2 | Ivan Nechaev (killed) |
| Matvei Nekliudov's | 705 | 2 | Matvei Nekliudov |
| **Sum** | **4,730** | **12** | Brigadier **Savva Aigustov** over all |

[modern: Artamonov p. 379 ("итого 4730 чел. В среднем на каждую крепостцу приходилось по 400—500
солдат" (in all 4,730 men; on average 400–500 soldiers to each little fort)); Tacitus
`redoubt-battle` (Krutov, Moltusov, Dorrell, Wennerholm); sv Wikipedia]

Other views:
- Moltusov: of the 4,730, 1,700 manned the two Yakovtsy redoubts, leaving ~3,000 in the ten
  (about 300 each; the six transverse 200 each) [modern: Tacitus; sv Wikipedia].
- Englund: Belgorod, Nechaev and Nekliudov, about 4,000 [modern: via ru Wikipedia]; Konstam both
  4,000 and (in a table) only Belgorod [modern: via Tacitus].
- Wennerholm: 7–8 battalions from three regiments [modern: via Tacitus].
- Older encyclopaedias: two battalions of Belgorod [modern: via ru Wikipedia]. This is the view
  Tacitus calls "older and incorrect".

**Guns.** 14–16 3-pounders and some heavier pieces (Englund, via ru Wikipedia); 15–20 medium guns
and 13 small mortars behind the transverse line (sv Wikipedia); 3-pounders and hand-held 6-pound
mortars in each (Artamonov p. 379). The dragoons behind them had "тринадцать 2-и 3-фунтовых пушек"
(thirteen 2- and 3-pounders) and horse-borne mortars [modern: Artamonov, p. 379].

**The Yakovtsy post** (south of the camp, by the Vorskla): Peter kept "посты в 1000 конных и
столько же пеших" (posts of 1,000 horse and as many foot) there [attested: Creutz's account of what
Peter told him, via Artamonov p. 385]. Englund: 8 squadrons (two dragoon regiments) and two
battalions; Dorrell names the dragoons Rostovski and Ustyuzhski [modern: Tacitus `russians`].

### 4.3 The cavalry at the redoubts (Menshikov)

- **Strength**: generally 17 dragoon regiments, 10,000 men with 13 guns; Krotov thinks the whole
  cavalry (21,000) fought there [modern: ru Wikipedia]. sv Wikipedia: about 10,000 dragoons, 16
  regiments, 74 squadrons in three lines; Rönne on the left, Heinske in the centre, Bauer on the
  right; a horse grenadier regiment on each flank. Tacitus: about 8,000.
- **Two lists of the regiments** (Tacitus `redoubt-battle`):
  - *Plan boevye porjadki* (poorly preserved), first line right to left: unknown horse grenadiers,
    Life Regiment, Bauer's(?), Ingermanland, Vyatka, Sibir, Arkhangelgorod, unknown, Moscow,
    unknown, unknown horse grenadiers; second line: Nizhny Novgorod, Nevsky or Kiev, Novotroitsk,
    Vladimir.
  - A Krigsarkivet list: by the forward redoubts von der Roop's horse grenadiers; first line in
    front of the rear redoubts Kiev, Arkhangelgorod, Life Regiment and Menshikov's Life Squadron,
    Yaroslavl, Sibir; second line Moscow, Byalostok (Belozersk?), Vladimir, Novgorod; third line
    Ingermanland, Vologda and four unnamed.
- **Colours taken in this phase**: "14 знаменъ и штандартовъ отъ неприятеля наша кавалерія
  получила" (our cavalry took 14 colours and standards from the enemy) [attested: Journal, line
  1651]. Von der Roop's horse grenadiers took 11 colours from Roos' battalions, Novgorod dragoons
  two from the Hälsinge men [modern: Tacitus `redoubt-battle`].
- **Losses**: about 1,000 killed and wounded in the first phase, among them Rönne, who handed over
  to Bauer [modern: sv Wikipedia]. The Journal: "Генераль Порутчикъ Ренъ въ томъ жестокомъ бою
  раненъ" (Lt Gen. Rönne was wounded in that hard fight) [attested: Journal, line 1655].

### 4.4 The detachments against Roos and toward Poltava

- **Menshikov with Rentzel and Heinske**: "Генералъ Лейтенантъ Ренцель съ пятью полками конницы и
  съ пятью батальонами пѣхоты" (Lt Gen. Rentzel with five regiments of horse and five battalions of
  foot) [attested: Journal, line 1674]. The Relation calls Roos' force a "корпусъ резервы,
  состоящій въ 3.000 человѣкахъ" (a reserve corps of 3,000 men) [attested: Обстоятельная реляция, 1909 collection,
  line 4889].
  - Heinske's dragoons, 3,813 men: Troitsk 7 sq (771), Smolensk 10 sq (992), Yamburg 6 sq (617),
    St Petersburg 7 sq (723), Kargopol 7 sq (710) [modern: sv Wikipedia, after Moltusov]. Artamonov:
    five regiments, 3,593 men [modern: Artamonov, p. 402]. Tacitus has Ranenburg dragoon squadron
    instead of St Petersburg.
  - Rentzel's infantry, 2,486 men: Tobolsk 2 bn (1,006), Koporye 1 bn (517), A. Y. Inglis's 1 bn
    (654), Fichtenheim's 1 bn (309) [modern: sv Wikipedia; Artamonov p. 402]. Tacitus: Koporye 2 bn,
    Tobolsk 2 bn, von Fichtenheim 1 bn.
  - Reinforcements at the end: Rostov 2 bn and du Bois' grenadiers 1 bn [modern: Tacitus `Roos`].
    sv Wikipedia: the redoubt where Roos surrendered was ringed by 2,000 Russian foot.
- **Golovin to the monastery**: "3 баталіона посланы съ Полковникомъ Иваномъ Головинымъ въ
  монастырь на гору для коммуникаціи съ городомъ" (3 battalions were sent with Colonel Ivan
  Golovin to the monastery on the hill to open communication with the town) [attested: Journal,
  line 1702]. Rostov regiment (Col. Aleksei Myakinin) dug in in the monastery with its new
  3-pounders [modern: sv Wikipedia].
- **The Poltava garrison** (Col. Aleksei Kelin): about 3,000 soldiers plus armed townspeople, 28
  small guns, ~100 gunners under the engineer Jean de Terson; regiments Tverskoi (Kelin's),
  Ustyuzhsk, and from 15/16 May Golovin's 900 (Fichtenheim, Nevsky/Apraksin, Perm), some companies of
  the Poltava Cossack regiment [modern: sv Wikipedia]. en Wikipedia note: 4,200 infantry, 2,000
  Cossacks, 28 guns. Four of Kelin's battalions blocked Roos and then took a Swedish star redoubt
  [modern: sv Wikipedia].

### 4.5 The main battle: infantry in two lines

**The order.** Peter decided after 07:00, at a council held on horseback, to march out; it took
about two hours [modern: sv Wikipedia]. Before that, 13 battalions north and 10 south of the camp
were drawn out in two lines on its flanks [modern: ru Wikipedia; sv Wikipedia; Journal line 1684:
"изъ ретраншамента на обѣ стороны выведена на фланги пѣхота" (infantry was led out of the
retrenchment on both sides onto the flanks)].

**Lines.** 42 battalions: 24 in the first line (~10,000 men), 18 in the second (~8,000), the
second 300 paces behind [modern: sv Wikipedia]. Artamonov: "Все 18 батальонов второй линии
ставились на удалении 200—300 шагов от 24 батальонов первой" (all 18 battalions of the second line
stood 200–300 paces behind the 24 of the first), each regiment split between the two lines
[modern: Artamonov, p. 404]. Tacitus: "Each regiment had half of its battalions in each line. If
the number of battalions in a regiment was not even then the odd battalion stood in the first line"
[modern: Tacitus `russians`].

**Divisions** (sv Wikipedia, after Moltusov / Konovaltjuk & Lyth; Tacitus after Wennerholm's
"Peter the Great's plan"):

| Division | Regiments (battalions) | Battalions |
|---|---|---|
| **Golitsyn** (guards), right | Preobrazhensky 4, Semyonovsky 3, Ingermanland 3 (sv: 4), Astrakhan 2; Tacitus adds Bieltz' grenadiers 1 | 12–13 |
| **Repnin**, centre | Grenadier regiment (Taylor/Lacy, "Repnin's grenadiers") 2, Kiev 3, Narva 3, Schlüsselburg 2, Novgorod 2, Butyrsky 2 | 14 |
| **Hallart**, left | Moscow 3, Pskov 2, Vologda 2, Kazan 2, Nizhny Novgorod 2, Sibir 2, Busch's grenadiers 2 | 15 |
| **Sum** | | **41–42** |

Pavlovsky (1908) has a different split: Golitsyn 12 bn (Preobrazhensky, Semyonovsky, Ingermanland,
Astrakhan); Repnin 16 bn, first line 2 gren., 2 Kiev, 2 Narva, 1 Schlüsselburg, 1 Novgorod,
1 Butyrsky, second line 2 Belgorod and one each of Kiev, Narva, Schlüsselburg, Novgorod, Butyrsky;
Hallart 12 bn (grenadiers, Pskov, Sibir, Nizhny Novgorod, Moscow, von Delden); 40 battalions in all
[modern: Pavlovsky 1908, in ru Wikipedia wikitext]. His Belgorod and von Delden battalions are the
redoubt regiments, which is possible if they rejoined after the redoubt fight. [inferred]

**Strength per battalion.** About 500 on average (General Staff and others; Astrakhan 920 in two
battalions) [modern: Tacitus `rus-strength`]. Dorrell's figures for whole regiments (e.g.
Preobrazhensky 2,761, Semyonovsky 2,022, Kiev 1,218, Novgorod 1,140) include those not fit
[modern: Tacitus `oob`]. 10,000 in 24 battalions gives ~420 in the first line [inferred].

**Ranks and intervals.**
- sv Wikipedia: four ranks, 10 m between battalions; the first line 200 m wider than the Swedish.
- ru Wikipedia: gaps of about 10 m, guns rolled into them; the Russian line about 2 km against the
  Swedish 1.4–1.5 km.
- Artamonov: "батальоны устанавливали в пять шеренг вместо уставных четырех. Интервалы между
  батальонами обеих линий были короткими, в них стояло по три пушки" (the battalions were drawn up
  in five ranks instead of the regulation four. The intervals between the battalions of both lines
  were short; three guns stood in each), and the Russian lines in five ranks were "длиннее шведской
  на шесть полков" (longer than the Swedish by six regiments) [modern: Artamonov, pp. 404–405].
- Lewenhaupt: the Russians stood "без интервалов в двух линиях" (without intervals, in two lines)
  [attested: Lewenhaupt, via Artamonov p. 409].

**Grenadier regiments on each flank**: "Каждый фланг пехоты был усилен гренадерским полком"
(each flank of the infantry was strengthened by a grenadier regiment) [modern: Artamonov, p. 405].
Busch's grenadiers and the Nizhny Novgorod regiment (four battalions) formed square against
Creutz [modern: sv Wikipedia; ru Wikipedia ("4 левофланговых русских батальона (Нижегородский и
Гренадерский полк бригадира де Бука) вынуждены были стать в каре" (the four left-flank battalions,
Nizhny Novgorod and Brigadier de Buc's grenadier regiment, had to form square))].

**Who broke and who held.** Under the Swedish right's attack the Kazan, Pskov, Sibir, Moscow
(Hallart's), Butyrsky and Novgorod regiments gave way; the 1st battalion of Novgorod was overrun and
more than ten guns taken; Peter brought up the 2nd battalion of Novgorod [modern: ru Wikipedia;
Artamonov pp. 413–414]. Hallart's 15 battalions lost only 81 killed and 454 wounded; Semyonovsky
59 and 102; Novgorod 69 and 53; Schlüsselburg 72 wounded [modern: Tacitus `rus-strength`, after
Wennerholm].

### 4.6 The main battle: cavalry

| Wing | Commander | Squadrons and regiments (sv Wikipedia) | Men |
|---|---|---|---|
| Right, two lines south of Pobyvanka | Lt Gen. **Bauer** (until he came, Brigadier Weisbach [modern: ru Wikipedia]) | 1st line: General Squadron 4, Sheremetev's life squadron, 3rd dragoon-grenadier regiment 3, Moscow 5, Novotroitsk 5, Arkhangelgorod 5; 2nd line: Vladimir, Vologda, Nevsky, Nizhny Novgorod, 5 each — **43 sq** | 7,709 (Krotov) |
| Left, one line | **Menshikov** (dragoons under **Heinske** per Artamonov) | Life Regiment, Yaroslavl, Kiev, Ingermanland, Vyatka, Novgorod, 5 each — **30 sq** | 4,459 (Krotov) |

[modern: sv Wikipedia; Krotov via ru Wikipedia and Artamonov p. 406] sv Wikipedia's total is
9,000–9,500 in 73 squadrons after the losses of the first phase. Peter's Journal: "шесть полковъ
нашей кавалеріи взято съ праваго крыла и позади пѣхоты обведена и поставлена на лѣвомъ крылѣ" (six
regiments of our cavalry were taken from the right wing, led round behind the infantry and placed on
the left wing) [attested: Journal, line 1707].

Tacitus (after Wennerholm and Konstam) lists the regiments differently: right (north) wing
Menshikov's Life Squadron, A. Kropotov's and von der Roop's horse grenadiers, Moscow, Vladimir, Sibir,
Nizhny Novgorod, Vyatka, Belozersk, Nevsky, Arkhangelgorod, G. Kropotov's horse grenadiers; left
(south) wing Yaroslavl, Novgorod, Vologda, Ingermanland, Kiev, Life Regiment [modern: Tacitus
`russians`, `oob`].

**Volkonsky** (Maj. Gen. Grigory Volkonsky) with six dragoon regiments (Azov, Kazan, Novotroitsk,
Ryazan, St Petersburg, Tver per Krutov), about 4,000, was with Skoropadsky's Cossacks and "всѣ на
бою генеральномъ не были" (were none of them at the general battle) [attested: Journal, line 1705;
modern: sv Wikipedia; Tacitus `russians`]. They moved from Malye Budyshchi to Tachtaulovo during the
pause [modern: sv Wikipedia].

**Squadron organisation.** A Russian dragoon regiment had ten companies paired into five squadrons;
Peter's plan shows four per regiment, Hallart's *Plan boevye porjadki* five [modern: Tacitus
`plans`]. Effective regiment strength 425 (General Staff), 550 (From), 600 (Porfiriev), up to
763–915 (Dorrell's higher reckoning) [modern: Tacitus `rus-strength`].

### 4.7 Artillery under Bruce

| Source | Guns |
|---|---|
| Englund (via ru Wikipedia) | 102 |
| Krotov (via ru Wikipedia) | 302 (all kinds) |
| Konstam (via Tacitus) | 77 in the main battle |
| General Staff (via Tacitus) | 72 |
| From (via Tacitus) | 127 excl. regimental guns; 2,000–2,500 gunners |
| sv Wikipedia | 25 light 3-pdr regimental guns in the first line; heavier guns (howitzers, mortars, guns on earth platforms) left in the camp under Col. Günther; 70 pieces in all for the main battle |
| Artamonov | 68 regimental guns, "по три в ряд в интервалах между батальонами" (three abreast in the intervals between battalions); 32 field guns covered the march out [p. 404, 410] |
| ru Wikipedia | artillery regiment of 32 guns spread among the regiments; all artillery under Lt Gen. Bruce |
| Lewenhaupt (via Artamonov p. 409) | "132 единицы" (132 pieces), as Russian generals told him |
| Relation (Adlerfelt app., p. 230) | "a dead discharge from 120 pieces of ordnance, most of them of the largest size, with which their entrenchments were guarded" |

### 4.8 The reserve left in the camp

- Peter's Journal: "въ ретраншаментѣ оставлены Генералъ Маіоръ и Полковникъ отъ артиллеріи
  Гинтеръ, да Подполковникъ Бой, при которыхъ были полки гранодерскій, Лефортовскій, Ренцелевъ,
  Троицкій, Ростовскій, Апраксинъ, да изъ протчихъ дивизій по нѣскольку сотъ" (in the retrenchment
  were left Major General and artillery Colonel Günther and Lt Col. Boy, with the grenadier,
  Lefortovo, Rentzel's, Troitsk, Rostov and Apraksin regiments, and some hundreds from each of the
  other divisions) [attested: Journal, lines 1690–1700; OCR of the regiment names partly garbled].
- ru Wikipedia: Peter led out 42 battalions and left 11 in the camp; "резерв из девяти пехотных
  батальонов (генерал-майор И. Я. Гинтер)" (a reserve of nine infantry battalions under Maj. Gen.
  Günther). sv Wikipedia: 14 battalions stayed as tactical reserve, from which Rentzel's and
  Golovin's battalions were taken. Artamonov: "Третья линия из 13 резервных батальонов (5500—6000
  чел.) была выстроена в ретраншементе" (a third line of 13 reserve battalions, 5,500–6,000 men, was
  drawn up in the retrenchment) [p. 404]. Pavlovsky: of 9 battalions left, three went with Golovin.
- Tacitus lists as left in the camp: Rostov 2, du Bois' grenadiers 1, Bieltz' grenadiers 1,
  Apraxin's 1, Troitsk 2, Rentzel's 2, Lefortovo 2 [modern: Tacitus `russians`].

**Settled on**: after Rentzel and Golovin left, about **9 battalions (≈ 4,000)** with the heavy
guns under Günther stayed in the camp. [inferred]

### 4.9 Skoropadsky's Cossacks and the other irregulars

- Hetman **Ivan Skoropadsky**'s Cossacks: 10,000–16,000 within up to 23,000 irregulars (Don and
  Yaik Cossacks, Kalmyks, Tatars, "Vlachs") [modern: ru Wikipedia]; Konstam about 1,500; the General
  Staff found no source to judge them by; Dorrell at least 5,000 with the Kalmyks [modern: Tacitus
  `rus-strength`].
- They stood far off beyond Tachtaulovo at dawn [modern: Artamonov, p. 387] and pursued after the
  battle. A Cossack envoy offered Prince Maximilian of Württemberg to come over with 2,000 Cossacks
  during the morning [modern: sv Wikipedia; ru Wikipedia].
- 3,000 Kalmyks arrived at the end of the battle [modern: en Wikipedia infobox note].
- Semen Paliy urged Skoropadsky's men to give no quarter in the pursuit [modern: Artamonov p. 417].

## 5. Ground taken

### 5.1 Measures

- Swedish aln ≈ 0.594 m; Swedish "steg" (pace) ≈ 0.6–0.75 m. Russian "шаг" (pace) ≈ 0.71 m;
  сажень ≈ 2.13 m. [inferred, standard values]
- Lewenhaupt came within "саженяхъ въ 30" (about 30 sazhens, ~65 m) of the left corner of the
  retrenchment before he was driven off by guns [attested: Journal, line 1669].

### 5.2 A Swedish battalion

- Full strength 600 in four companies of 150, normally four ranks, sometimes six ("späckad")
  [modern: en Wikipedia, Caroleans]. "Bataljonen var 180 meter bred, alternativt 135 meter bred i
  täta formationer med andra enheter, och dess djup (rotar) var normalt fyra man. En stridsuppställd
  karolinsk bataljon på fyra mans djup hade en bredd på 150 man" (the battalion was 180 m wide, or
  135 m in close formation with other units, normally four men deep; a Carolean battalion in battle
  order four deep was 150 men wide) [modern: sv Wikipedia, Karoliner]. That is **0.9–1.2 m per
  file** [inferred].
- At Poltava the ten battalions of the main battle, about 4,000 men, stood "på en tunn linje, mellan
  1 400 och 1 500 meter lång, med femtio meter breda luckor mellan bataljonerna" (in a thin line
  1,400–1,500 m long, with gaps fifty metres wide between the battalions); 300–400 men each after
  ~50 casualties each at the redoubts [modern: sv Wikipedia, after Englund]. ru Wikipedia gives
  the same 1.4–1.5 km and ~50 m. Artamonov: 12 battalions "на расстоянии до 75 шагов друг от друга"
  (up to 75 paces apart) [modern: Artamonov, p. 408]. During the fight the gaps grew to 100–150 m
  (sv, ru Wikipedia) or "100-200 шагов и более" (100–200 paces and more, Oller) [modern: Artamonov
  p. 416].
- Check: 10 × ~100 m + 9 × 50 m = 1,450 m, so ~100 m for a battalion of ~400 in four ranks, ~1.0 m
  per file [inferred].
- Artamonov says the front of each Swedish company was twice the length of a redoubt face
  [modern: Artamonov, p. 392]. With 60–70 m faces that gives a company far wider than the figures
  above; I take it as loose writing. [inferred]

**Rule used for the map**: frontage = men ÷ 4 × 1.0 m, depth **8 m** (four ranks with officers and
file-closers). A full 600-man battalion: **150 m × 8 m**; at Poltava strengths (300–600): **75–150
m**. Interval in the main battle 50 m. In column of march (the night march and the passage of the
redoubts) a battalion in column of divisions is about a quarter of its frontage wide and four times as
deep: **~35 m × ~40 m**, a column of four or five battalions about **250–300 m** long with
distances. [inferred]

### 5.3 A Russian battalion

- 400–500 men, four ranks (sv, ru Wikipedia) or five (Artamonov). With the first line about 2 km
  for 24 battalions and ~10 m gaps (ru Wikipedia), each battalion had ~74 m [inferred]: 105 files at
  four ranks (0.7 m per file) or 84 at five (0.9 m). With sv Wikipedia's "200 m wider than the
  Swedish" the first line is ~1.65 km and each battalion ~60 m [inferred].

**Rule used for the map**: a battalion of ~420–500: **70 m × 8 m** (five ranks; four ranks would be
~85 m × 7 m); intervals **10–15 m**, with three regimental guns in each; the second line **150–200 m**
behind (200–300 paces of ~0.71 m). First line of 24 battalions: 24 × 70 + 23 × 12 ≈ **1,950 m**.
[inferred]

### 5.4 Squadrons

- **Swedish**: a company of normally 125 horses in three close ranks, wedge-shaped, "knee behind
  knee" [modern: sv Wikipedia, Karoliner; en Wikipedia, Caroleans]. At Poltava ~72 riders per
  squadron [inferred above]: ~24 files × ~1.1 m ≈ **25–30 m × 10 m**, interval ~10 m. A regiment of
  8 squadrons in one line ≈ **300 m**; in two lines ≈ **150 m × 40 m**. [inferred]
- **Russian**: dragoon regiment of 425–600 in 4–5 squadrons, ~100 per squadron in three ranks: 33
  files × 1.1 m ≈ **35 m × 10 m**; a regiment of five squadrons in line ≈ **200 m**. [inferred]

### 5.5 Length of each army's line in the main battle

| | Swedish | Russian |
|---|---|---|
| ru Wikipedia | 1.4–1.5 km | ~2 km |
| sv Wikipedia | 1,400–1,500 m | first line 200 m wider than the Swedish |
| Artamonov | 12 bn up to 75 paces apart | longer than the Swedish by six regiments |
| My rule (§§ 5.2–5.3) | 1,450 m | 1,950 m (first line, infantry only), plus 30 squadrons (~1 km) left and 43 squadrons (two lines, ~0.9 km) right |

## 6. Losses

### 6.1 Swedish, on the day

| Source | Killed | Captured | Notes |
|---|---|---|---|
| Peter's Journal | "Неприятельскихъ труповъ мертвыхъ перечтено на боевомъ мѣстѣ и у редутъ 9234" (9,234 enemy dead were counted on the field and at the redoubts), besides those in the woods and fields | | [attested: Journal, line 1729] |
| Обстоятельная реляция, continuation | "погребли Шведскихъ мертвыхъ тѣлъ 8.619 человѣкъ" (buried 8,619 Swedish dead), besides those killed in the pursuit | **2,977** "всего людей" in the роспись | [attested: 1909 collection, lines 5007, 5078] |
| General Staff 1919 | 301 officers + ~6,600 NCOs and men = ~6,900 | ~2,800 | via sv Wikipedia; 9,700 = 49 % |
| Wennerholm 2000 | 8,610–9,224 | 2,874 (2,587 NCOs and men) to 2,977 (2,729) | via sv Wikipedia, Tacitus |
| Englund 1988 (via en Wikipedia) | 6,900 killed and wounded | 2,800 | |
| ru Wikipedia | 6,700–9,234 killed | | |

Officers killed: 43 cavalry, 35 dragoon and 204 infantry officers [modern: sv Wikipedia]. Colonels
killed: Torstensson (Nyland), Stiernhöök (Uppland), Siegroth (Dalarna), Ulfsparre (Skaraborg),
Weidenhaijn (Södermanland), Ranck (Kalmar), Buchwald/Buschwaldt (Jönköping): "We had not one
General killed, but six Colonels met with that fate" (he then names seven) [attested: Adlerfelt
1740 III, pp. 236–237]. Also killed: Olof Hermelin (perhaps captured), Gustaf Adlerfelt and the
secretary Hirschenstierna [attested: same, p. 237]. Georg Johan Wrangel (Närke-Värmland 2nd bn)
killed [modern: ru Wikipedia].

**By regiment** [modern: Tacitus `swe-strength`, after Wennerholm; sv Wikipedia]:
- Roos' six battalions (~2,600–3,000): only 400 left at the surrender; casualties near 100 %.
- Skaraborg: of 500, 40 left (13 officers, 27 men), or 10 men in another source; lost all colours.
- Uppland: of 700, 14 left; 62 % of its officers killed.
- Kalmar: nearly half its men in one discharge ("the regiment of Calmar, which was almost half
  destroyed by a single discharge" [attested: Adlerfelt 1740 III, p. 231]).
- Life Guard: 2,250 fought, 58 % lost; 1,196 privates surrendered at Perevolochna.
- Russian figures: the battalions of Skaraborg, Uppland and Västmanland lost 97–98 %.
- Cavalry: 31 % overall; 43 % in the cavalry regiments that fought, 70 % in the dragoons
  (Wennerholm); Östgöta and the Skånska Stånds-dragoons worst.

**Trophies**: 137 standards and colours (14 cavalry standards, 29 dragoon and 93 infantry colours,
1 Vlach standard), 4 guns, the silver kettledrums of the Life Regiment [attested: роспись,
1909 collection, lines 5078–5095]. Hallart's division alone took 22 colours, among them 6 of the Life
Guard [modern: ru Wikipedia].

### 6.2 Swedish, at Perevolochna (30 June Julian = 1 July Swedish = 11 July Gregorian)

- The Relation: "непріятели, состоящіе еще паче всѣхъ чаянія слишкомъ въ 15.000 вооруженныхъ"
  (the enemy, beyond all expectation more than 15,000 armed men) surrendered to Menshikov, who had
  "не больше девяти тысячь" (not more than nine thousand) [attested: Обстоятельная реляция,
  continuation, 1909 collection, lines 5157–5169].
- ru Wikipedia: 16,000, among them 3 generals (Lewenhaupt, Creutz, Kruse), 11 colonels, 16
  lieutenant colonels, 23 majors, 12,575 NCOs and men, and many non-combatants; 172 colours.
- Artamonov: 14,267 (16,264 with non-combatants); about 1,300 crossed the Dnieper with the king
  [modern: Artamonov, p. 384].
- sv Wikipedia: about 20,000 persons; 983 officers and 12,575 soldiers (9,152 horse, 3,286 foot,
  137 gunners); among the officers Lewenhaupt, Creutz and Kruse, 11 colonels, 16 lt colonels, 23
  majors; with the ~2,800 of Poltava about 23,000 Swedish prisoners in all, of whom fewer than one in
  four came home after 1721 [modern: sv Wikipedia, Kapitulationen vid Perevolotjna]. The surrender
  was agreed at 11:00 on 1 July (Swedish calendar) [same].
- General Staff / Wennerholm: 13,138 NCOs and privates captured; 1,000 crossed with the king;
  Wennerholm 15,725 prisoners in all [modern: Tacitus `swe-strength`].
- The anonymous Relation: the army on the Dnieper "including the sick, maimed and wounded, to
  about sixteen thousand men" [attested: Adlerfelt 1740 III, p. 236]; with the king crossed
  Södermanland (200), Funck's detachment (800), Silfverhielm's (500), the drabants and the
  Einspänners [attested: same, p. 239].

### 6.3 Russian

- Official: **1,345 killed, 3,290 wounded** [modern: sv, ru, en Wikipedia, after the official
  list; Englund]. Infantry 691 killed, 1,784 wounded; cavalry 1 lt col., 2 majors, 12 captains,
  7 lieutenants, 8 ensigns and 593 men killed; Rönne, 2 colonels ... 1,381 men wounded
  [modern: sv Wikipedia]. The Relation's own table (garbled OCR) has infantry "Урядниковъ и салдатъ
  ... 1784" wounded, "1827" with officers [attested: 1909 collection, line 1462].
- The mass grave: "Погребены бригадир Феленгейм, полковники Нечаев и Лов, подполковник Козлов,
  майоры Кропотов, Эрнст и Гельд, обер-офицеров 45, капралов и рядовых 1293, всего погребено 1345
  человек" (buried: Brigadier Fichtenheim, Colonels Nechaev and Lov, Lt Col. Kozlov, Majors
  Kropotov, Ernst and Geld, 45 officers, 1,293 corporals and privates, in all 1,345) [modern: ru
  Wikipedia, quoting the inscription].
- Other: Gordon 5,953 killed and wounded [modern: en Wikipedia]; Krotov up to 1,572 dead [modern:
  en Wikipedia note]. Wounded: Rönne, Brigadier Polonsky, 5 colonels, 11 staff and 94 junior officers
  [modern: ru Wikipedia].
- By regiment where known: Kropotov's horse grenadiers 57 killed; G. Kropotov's 94; Vologda
  dragoons 18 dead, 108 horses; Hallart's division 81 killed, 454 wounded; Semyonovsky 59/102;
  Novgorod 69/53 [modern: Tacitus `rus-strength`].

## 7. Proposed map units

Rules for frontage × depth (§ 5; all [inferred] unless a source is given):

- **Swedish battalion**: men ÷ 4 × 1.0 m wide, 8 m deep; in march column ~35 × 40 m per battalion.
- **Russian battalion**: ~70 m × 8 m for 420–500 men; intervals 10–15 m.
- **Swedish squadron**: ~28 m × 10 m; **Russian squadron** ~35 m × 10 m; interval 10 m.
- **Redoubt garrison**: the redoubt's own size, 60–70 m square (smaller for the two unfinished).
- **Guns**: 15 m per gun.

Where a unit stands in two lines, frontage is for one line. Strengths are the General Staff's for
the Swedes (privates + ~10 %), and the sources in § 4 for the Russians.

### 7.1 Swedish infantry (18 battalions as 16 units)

| id | unit | men | front × depth | column / commander | notes |
|---|---|---|---|---|---|
| se-lg-gren | Life Guard, grenadier bn | 450 | 110 × 8 | 4th (right) col.; Capt. Libert Rosenstierna | no colours; right of the final line (2nd from right, sv Wiki) |
| se-lg-1 | Life Guard, 1st bn | 450 | 110 × 8 | 4th col.; Capt. Gustaf Gadde | far right of the final line (sv Wiki); took guns |
| se-lg-2 | Life Guard, 2nd bn | 450 | 110 × 8 | 3rd col. (Roos), went over to the 4th; Capt. Hans Mannersvärd (killed) | |
| se-lg-3 | Life Guard, 3rd bn | 450 | 110 × 8 | 3rd col., then the 4th; Maj. Erik Gyllenstierna (killed) | |
| se-kalmar | Kalmar | 500 | 125 × 8 | 4th col.; Col. Gustaf Ranck (killed) | |
| se-skaraborg | Skaraborg | 500 | 125 × 8 | 4th col.; Col. Carl Gustaf Ulfsparre (killed) | destroyed; place in line disputed (§ 8) |
| se-uppland-1 | Uppland, 1st bn | 345 | 85 × 8 | 2nd col.; Col. Gustaf Stiernhöök (killed) | took a transverse redoubt with Östergötland; destroyed |
| se-uppland-2 | Uppland, 2nd bn | 345 | 85 × 8 | 2nd col.; Lt Col. Arendt von Post (killed) | destroyed |
| se-ostergotland | Östergötland | 380 | 95 × 8 | 2nd col.; Col. Anders Appelgren (wounded, captured) | broke early, left of the line |
| se-narke-1 | Närke-Värmland, 1st bn | 600 | 150 × 8 | 1st (left) col.; went with Roos | lost with Roos |
| se-narke-2 | Närke-Värmland, 2nd bn | 600 | 150 × 8 | 1st col.; Col. Georg Johan Wrangel (killed) | far left of the final line; Gyllenkrok marched with it |
| se-vastmanland-1 | Västmanland, 1st bn | 550 | 140 × 8 | 1st col.; Gen. Sparre with it; Lt Col. Carl Anders Sinclair | sent after Roos with Hielm's dragoons; late; ~30 surrendered to Repnin |
| se-vastmanland-2 | Västmanland, 2nd bn | 550 | 140 × 8 | 1st col.; Col. Erik Sparre | as above |
| se-jonkoping | Jönköping (with Österbotten) | 300 | 75 × 8 | 1st col.; Col. Georg von Buschwaldt (killed), then Capt. Mörner | with Roos |
| se-dalarna | Dalarna, 2 bn (merged into one after the redoubt) | 1,100 | 2 × 140 × 8, later 1 × 120 × 8 | 3rd col.; Col. Siegroth (mortally wounded) | took redoubts 1 and 2; with Roos |
| se-vasterbotten | Västerbotten, 2 bn (merged into one) | 600 | 2 × 75 × 8, later 1 × 80 × 8 | 2nd col.; Col. Gideon Fock (wounded, captured) | took redoubt 1; with Roos |

Roos' force after reorganisation: four battalions (Dalarna, Västerbotten, Jönköping, Närke-Värmland
1st), ~1,500, in an open square; 400 at the surrender [modern: sv Wikipedia; Tacitus `Roos`]. The
map can track the four units above into the Yakovtsy wood and the Guard redoubt.

### 7.2 Swedish guns and the king's group

| id | unit | men | front × depth | notes |
|---|---|---|---|---|
| se-guns | 4 regimental guns, 4 carts (Capt. Hans Clerckberg) | 30 | 60 × 15 | with the infantry; all four taken |
| se-king | the king's litter: 24 guardsmen and 15 drabants (Lt Johan Giertta); court and chancery | ~60 | 20 × 20 | carried with the Guard; litter shot to pieces at the end; follow as a person-group |

### 7.3 Swedish cavalry (109 squadrons as 12 units)

| id | unit | sq | men | front × depth (one line / two lines) | column, commander |
|---|---|---|---|---|---|
| se-livreg | Livregementet till häst + Drabant Corps | 13 | 1,000 | 360 × 10 / 180 × 40 | 1st; Creutz |
| se-livdrag | Life Dragoons (Philip Örnestedt) | 4 | 280 | 150 × 10 | 1st; Creutz |
| se-norra-skanska | Norra Skånska (Gustaf Horn, captured) | 8 | 600 | 300 × 10 / 150 × 40 | 2nd; Horn |
| se-smaland | Småland (Johan Valentin von Daldorff) | 8 | 510 | 300 × 10 / 150 × 40 | 2nd; Horn |
| se-hielm | Hielm's dragoons (Nils Hielm) | 8 | 560 | 300 × 10 / 150 × 40 | 3rd; Taube; sent after Roos with Västmanland |
| se-taube-ssk | Taube's dragoons (Gustaf Adam Taube, captured) + Södra Skånska 4 sq (Carl Gustaf Örnestedt) | 12 | 830 | 440 × 10 / 220 × 40 | 3rd; Taube |
| se-gyllenstierna | Gyllenstierna's dragoons (Nils Gyllenstierna, captured) | 8 | 300–560 | 300 × 10 / 150 × 40 | 4th; Dücker |
| se-ducker | Dücker's dragoons (Carl Gustaf Dücker) | 8 | 560 | 300 × 10 / 150 × 40 | 4th; Dücker |
| se-nyland | Nyland (Col. Anders Torstensson, killed) | 8 | 525 | 300 × 10 / 150 × 40 | 5th; Torstensson; two squadrons destroyed charging the guards |
| se-uppland-3m | Uppland 3-männing cavalry | 8 | 420 | 300 × 10 / 150 × 40 | 5th |
| se-skanska-stands | Skånska Stånds-dragoons (Prince Maximilian Emanuel of Württemberg, captured) | 8 | 500 | 300 × 10 / 150 × 40 | 6th; Hamilton |
| se-abo-ostgota | Åbo & Björneborg (Gustaf Eneskjöld) + Östgöta (Hamilton's own) | 16 | 1,070–1,600 | 600 × 10 / 300 × 40 | 6th; Hamilton (captured) |

Strength of dragoon regiments without a source figure: 70 per squadron [inferred].

### 7.4 Swedish forces away from the attack

| id | unit | men | front × depth | notes |
|---|---|---|---|---|
| se-sodermanland | Södermanland bn, siege works (Col. Weidenhaijn, killed) | 300–500 | 100 × 8 | trench fight with Kelin's sortie; a 40-man star redoubt surrendered |
| se-kronoberg | Kronoberg bn + 4 sq Life Dragoons, siege works (Col. Cronman) | 500–700 | 100 × 8 | held the trenches, withdrew in the afternoon to Pushkarivka |
| se-vallacks | Vallack regiment (Col. Sandul Koltza) | 1,000 | 300 × 30 | diversion along the Vorskla toward Yakovtsy before dawn; repulsed |
| se-baggage-cav | 25 sq at Pushkarivka (Adelsfanor, Karelska, 4 dragoon regiments) | 2,060 | 900 × 10 (or a ring round the wagon-laager) | received the fugitives; ~30 guns in battery kept the Russians off in the afternoon |
| se-baggage-art | 28 guns (Bünau), 300 foot, wagon-laager, ~2,000 sick | 2,450 | laager ~400 × 300 | fixed |
| ua-mazepa | Mazepa's serdiuks and Hetmanate Cossacks | ~1,000 | loose, 300 × 50 | at Pushkarivka |
| ua-zaporozhians | Zaporozhians (Kost Hordiienko) | ~3,000–4,000 | loose, 500 × 50 | at Pushkarivka; some rode with the left cavalry column |

### 7.5 Russian redoubt garrisons and the Yakovtsy post

The topography agent places the redoubts; these are their garrisons. Strengths are Krutov's
regimental totals spread over the redoubts at ~470 each (4,730 ÷ 10); Moltusov's split (300 each,
1,700 at Yakovtsy) is the alternative. [inferred]

| id | unit | men | front × depth | notes |
|---|---|---|---|---|
| ru-redoubt-L1 | longitudinal redoubt nearest the Swedes (Artamonov No. 10), unfinished | 200–300 | 45 × 45 | taken at once by Västerbotten and Dalarna; garrison killed → destroyed |
| ru-redoubt-L2 | 2nd longitudinal (No. 9), unfinished | 200–300 | 45 × 45 | taken by Dalarna; garrison killed → destroyed |
| ru-redoubt-L3 | 3rd longitudinal (No. 8), Roos' "third redoubt", "the great redoubt" | 500–700 | 65 × 65 | held against three assaults; firing until ~11:00 |
| ru-redoubt-L4 | 4th longitudinal (No. 7) | 400–500 | 65 × 65 | held |
| ru-redoubts-T12 | transverse redoubts 1–2 (west, near Malye Budyshchi) | 800–900 | 2 × 65 × 65 | the westernmost taken by Västmanland (Sparre) |
| ru-redoubts-T34 | transverse redoubts 3–4 (middle) | 800–900 | 2 × 65 × 65 | one taken by Östergötland and Uppland (sv Wiki) |
| ru-redoubts-T56 | transverse redoubts 5–6 (east, toward the camp) | 800–900 | 2 × 65 × 65 | held; Rehnskiöld captured near the redoubt by the Budyshchi wood at the end |
| ru-yakovtsy | Yakovtsy post: 2 redoubts, ~2 bn, Rostov and Ustyuzhsk dragoons (8 sq) | 1,000–1,700 + 700 horse | 300 × 100 | repulsed the Vallacks before dawn |

Brigadier Savva Aigustov over all the redoubts [modern: Artamonov p. 379; sv, ru Wikipedia].

### 7.6 Russian cavalry

| id | unit | sq | men | front × depth | commander, notes |
|---|---|---|---|---|---|
| ru-cav-r1a | right wing 1st line, north half: General Squadron, Sheremetev's life sq, 3rd dragoon-grenadiers, Moscow | 13 | 2,300 | 460 × 10 | Bauer; at the redoubts in the morning (Bauer's right group), then south of Pobyvanka |
| ru-cav-r1b | right wing 1st line, south half: Novotroitsk, Arkhangelgorod | 10 | 1,800 | 350 × 10 | Bauer; Arkhangelgorod dragoons took Rehnskiöld |
| ru-cav-r2 | right wing 2nd line: Vladimir, Vologda, Nevsky, Nizhny Novgorod | 20 | 3,600 | 700 × 10 | Bauer; ~150 m behind the 1st line |
| ru-cav-l-a | left wing: Life Regiment, Menshikov's Life Squadron, Yaroslavl | 10–11 | 1,500 | 360 × 10 | Menshikov; Rönne at the redoubts until wounded |
| ru-cav-l-b | left wing: Kiev, Ingermanland | 10 | 1,500 | 350 × 10 | Menshikov / Heinske |
| ru-cav-l-c | left wing: Vyatka, Novgorod | 10 | 1,450 | 350 × 10 | Menshikov / Heinske; took the Hälsinge colours at the redoubts |
| ru-cav-heinske | Heinske's detachment against Roos: Troitsk, Smolensk, Yamburg, St Petersburg, Kargopol | 37 | 3,800 | 1,000 × 10 in line; in column ~100 × 400 | Maj. Gen. Heinske, with Menshikov; then cleared round Poltava (4 regiments) |
| ru-cav-volkonsky | Volkonsky's six regiments with Skoropadsky | 24–30 | 4,000 | 1,000 × 10 | not in the general battle; pursuit |

The men per group are Krotov's 7,709 (right) and 4,459 (left) for the main battle, spread over the
squadrons [inferred]; before the main battle the same squadrons were ~1,000 stronger (losses at the
redoubts) and stood in three lines behind the transverse redoubts (sv Wikipedia).

### 7.7 Russian infantry, main battle (42 battalions as 15 units)

| id | unit | bn | men | front × depth | division, notes |
|---|---|---|---|---|---|
| ru-preob-1 | Preobrazhensky, 1st line | 2 | 1,000 | 150 × 8 | Golitsyn; held with lowered pikes and fire; formed square vs Nyland |
| ru-semen-1 | Semyonovsky, 1st line | 2 | 1,000 | 150 × 8 | Golitsyn; 59 killed, 102 wounded for the regiment |
| ru-ingerm-astr-1 | Ingermanland 2 + Astrakhan 1, 1st line | 3 | 1,400 | 230 × 8 | Golitsyn; pushed back the Swedish left |
| ru-golitsyn-2 | Preobrazhensky 2, Semyonovsky 1, Ingermanland 1, Astrakhan 1, 2nd line | 5 | 2,300 | 390 × 8 | Golitsyn |
| ru-repnin1-a | Repnin's grenadiers 1 + Kiev 2, 1st line | 3 | 1,300 | 230 × 8 | Repnin; Kiev took more Swedish colours than any regiment (Uppland, Östergötland, Guard) |
| ru-repnin1-b | Narva 2 + Schlüsselburg 1, 1st line | 3 | 1,300 | 230 × 8 | Repnin; Narva took 5 Guard colours |
| ru-novgorod-1 | Novgorod, 1st bn | 1 | 550 | 75 × 8 | Repnin; overrun by the Guard, two guns lost |
| ru-butyrsky-1 | Butyrsky, 1st bn | 1 | 450 | 70 × 8 | Repnin; gave way |
| ru-repnin2-a | Repnin's grenadiers 1, Kiev 1, Narva 1, 2nd line | 3 | 1,200 | 230 × 8 | Repnin |
| ru-novgorod-2 | Novgorod, 2nd bn | 1 | 550 | 75 × 8 | Repnin; led forward by Peter into the gap |
| ru-repnin2-b | Schlüsselburg 1, Butyrsky 1, 2nd line | 2 | 800 | 150 × 8 | Repnin |
| ru-hallart1-a | Moscow 2 + Sibir 1, 1st line | 3 | 1,300 | 230 × 8 | Hallart; gave way, then closed in |
| ru-hallart1-b | Pskov 1 + Kazan 1 + Vologda 1, 1st line | 3 | 1,250 | 230 × 8 | Hallart; Pskov took 5 Skaraborg colours |
| ru-hallart1-c | Nizhny Novgorod 1 + Busch's grenadiers 1, 1st line | 2 | 900 | 150 × 8 (square ~50 × 50) | Hallart; formed square against Creutz |
| ru-hallart2 | Moscow 1, Sibir 1, Pskov 1, Kazan 1, Vologda 1, Nizhny 1, Busch 1, 2nd line | 7 | 3,000 | 560 × 8 | Hallart |

First line: 7 + 8 + 8 = 23 battalions here (24 with Bieltz' grenadier battalion, which Tacitus puts
in Golitsyn's division and others in the camp). Men per battalion ~420–500 [inferred].

### 7.8 Russian guns, detachments, reserve, garrison, irregulars

| id | unit | men | front × depth | notes |
|---|---|---|---|---|
| ru-art-line | regimental guns in the intervals (Bruce) | 68–70 guns, ~700 | spread along the line | three per interval (Artamonov); the map may draw them as 3 groups (right, centre, left) of ~23 guns |
| ru-art-camp | heavy guns on the retrenchment (Col. Günther) | 30–60 guns | on the camp's west front | fired on Lewenhaupt's approach to the south corner and on Creutz' pursuit |
| ru-camp-reserve | reserve in the retrenchment (Günther, Lt Col. Boy) | ~9 bn, ~4,000 | 500 × 8 | Lefortovo, Troitsk, Rentzel's, Apraksin's, grenadiers |
| ru-rentzel | Rentzel's detachment: Tobolsk 2, Koporye 1, Inglis 1, Fichtenheim 1 | 2,490 | 360 × 8 | through the Yakovtsy wood against Roos; Guard redoubt; took his surrender |
| ru-golovin | Golovin: Rostov 2 bn + 1 bn (du Bois' grenadiers?) | ~1,300 | 230 × 8 | to the monastery; then to the Guard redoubt with Rentzel |
| ru-kelin | Poltava garrison sortie: 4 bn (Kelin) | ~1,500 | 300 × 8 | blocked Roos; took a Swedish star redoubt; trench fight with Cronman |
| ua-skoropadsky | Skoropadsky's Cossacks (with Paliy) | 5,000–10,000 | loose, 1,500 × 50 | beyond Tachtaulovo; pursuit |
| ru-kalmyks | Kalmyks | 3,000 | loose | arrive at the end; pursuit |

### 7.9 Counts, and how to cut them

Swedish side 16 + 2 + 12 + 7 = **37** units; Russian side 8 + 8 + 15 + 8 = **39**; **76** in all.
To get under 60 [inferred]:
- merge `se-lg-2`+`se-lg-3` and `se-uppland-1`+`se-uppland-2` (−2);
- drop `ru-kalmyks`, `se-vallacks`, `ua-mazepa` (keep `ua-zaporozhians` as "Mazepa's Cossacks")
  (−3);
- merge `ru-repnin2-a`+`ru-repnin2-b` and the three left-wing cavalry groups into two (−2);
- merge the three transverse-redoubt pairs into one unit "transverse redoubts" (−2);
- merge `se-baggage-cav` and `se-baggage-art` (−1);
- merge `ru-cav-r1a`+`ru-cav-r1b` (−1);
- merge `se-norra-skanska`+`se-smaland`, `se-gyllenstierna`+`se-ducker` (−2);
- leave out `ru-art-camp` as a unit and draw the camp guns with the retrenchment (−1).
That gives **62**.

## 8. Choices the map has to make

1. **Size of the Swedish infantry.** General Staff 8,170 in 18 battalions (with ~4,000 in the final
   ten) against Artamonov's 14,000 / "not less than 9,000" in 12 battalions. *Recommend* the
   General Staff, with the other view in a moment's text.
2. **Leader of the right-hand infantry column**: Lagercrona (sv Wikipedia, Artamonov) or Posse
   (Tacitus); Weihe even puts Stackelberg at the head of the Guard. *Recommend* Lagercrona as
   column leader, Posse as colonel of the Guard inside it.
3. **Order of the final Swedish line.** sv Wikipedia (after Englund), right to left: Guard 1st,
   Guard grenadiers, Skaraborg, Kalmar, Guard 2nd, Guard 3rd, Uppland ×2, Östergötland, Närke-Värmland
   2nd. ru Wikipedia the same. Tacitus (after Wennerholm's colour study, and his own step further):
   Skaraborg on the far right, then Guard grenadiers, Guard 1st, Kalmar, Guard 2nd, Guard 3rd,
   Uppland ×2, with Östergötland, Närke-Värmland 2nd and Västmanland ×2 behind as a de facto second
   line. Lewenhaupt himself: "слева два гвардейских батальона ... а также Уппландский, Кальмарский и
   Вестготский полки, которые я поставил вместе в одну линию" (on my left two Guard battalions ...
   and the Uppland, Kalmar and Västergötland [Skaraborg] regiments, which I put together in one
   line) [attested: Lewenhaupt, via Artamonov p. 412]. *Recommend* the Englund order (most
   sources), noting Wennerholm's case for Skaraborg on the right.
4. **Ten or twelve battalions in the final attack.** Lewenhaupt (via Artamonov) says 12 (all not
   with Roos); most moderns say 10, with Västmanland's two still away looking for Roos. *Recommend*
   10 in the line and Västmanland arriving late on the left, as Tacitus has it.
5. **Russian battalion depth**: four ranks (sv, ru Wikipedia) or five (Artamonov). *Recommend* five
   ranks, 70 m, because it gives a first line of ~2 km, matching ru Wikipedia's length; say so in a
   note.
6. **Redoubt garrisons**: 4,730 in six regiments (Krutov, Moltusov, Artamonov) against the older
   two Belgorod battalions. *Recommend* 4,730, with 300–700 per redoubt.
7. **Redoubt numbering**: Artamonov's Nos. 10–7 for the longitudinal line versus the Swedish
   "first, second, third". *Recommend* ids by position and both names in the label text.
8. **Russian cavalry by regiment**: sv Wikipedia's wing lists versus Tacitus/Wennerholm's. They
   disagree on which regiments were on which wing. *Recommend* sv Wikipedia's squadron counts
   (43 right, 30 left) and Krotov's strengths, without naming regiments in the unit labels beyond
   the groups.
9. **How many guns**: draw ~70 regimental guns in the line (three per interval), and the camp guns
   with the retrenchment. Note the spread 72–302.
10. **Mazepa's Cossacks**: did not fight; keep them at Pushkarivka as one unit, with a note that some
    Zaporozhians rode with Hamilton's column.
