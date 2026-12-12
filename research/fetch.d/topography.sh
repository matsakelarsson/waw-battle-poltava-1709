#!/bin/sh
# --- Topography (notes/topography.md): the ground of 8 July 1709 (27 June
# Julian) round Poltava: the town and fortress, the Vorskla, the Russian camp
# near Yakovtsi, the redoubts, the woods and ravines, the villages, Pushkarivka.
# Wikipedia articles on the places and monuments (uk, ru, en, sv), period texts
# and studies (Internet Archive OCR and other open texts), period plans
# (Wikimedia Commons), OpenStreetMap extracts from Overpass
# (queries/osm-*.overpassql), the elevation tile GLO-30 N49 E034 into
# .terrain-cache/, and the GEDTM30 bare-earth extract (dem.mjs fetch-dtm,
# a few seconds of range requests).
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads downloads/maps
UA="battle-map-research/1.0"
topo_src() { # topo_src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 3 --retry-delay 20 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
}
# HTML to plain text beside it (same name, .txt), for grep and quoting.
topo_text() { # topo_text <file.html>
  [ -s "downloads/${1%.html}.txt" ] && [ -z "$REFETCH" ] && return 0
  python3 -I -c '
import sys, html, re
t = open(sys.argv[1], encoding="utf-8", errors="replace").read()
t = re.sub(r"(?s)<(script|style).*?</\1>", "", t)
t = re.sub(r"<br\s*/?>|</p>|</div>|</h\d>|</li>|</tr>", "\n", t)
t = html.unescape(re.sub(r"<[^>]+>", "", t))
open(sys.argv[2], "w").write(re.sub(r"\n\s*\n+", "\n\n", t))' "downloads/$1" "downloads/${1%.html}.txt"
}
# A Wikipedia article's wikitext (redirects followed), as topo-wp-<lang>-<file>.wikitext.
topo_wp() { # topo_wp <lang> <file> <title>
  f="downloads/topo-wp-$1-$2.wikitext"
  if [ -s "$f" ] && [ -z "$REFETCH" ]; then return 0; fi
  sleep 3   # Wikipedia answers 429 to quick runs of requests
  curl -fsSG --retry 4 --retry-delay 60 -A "$UA" "https://$1.wikipedia.org/w/api.php" \
    --data-urlencode action=query --data-urlencode prop=revisions --data-urlencode rvprop=content \
    --data-urlencode rvslots=main --data-urlencode redirects=1 --data-urlencode format=json \
    --data-urlencode formatversion=2 --data-urlencode "titles=$3" -o "$f.json" || { echo "fetch failed: $1 $3" >&2; exit 1; }
  python3 -I -c '
import json, sys
p = json.load(open(sys.argv[1]))["query"]["pages"][0]
if "revisions" not in p: sys.exit("no such article: " + p["title"])
open(sys.argv[2], "w").write(p["revisions"][0]["slots"]["main"]["content"])' "$f.json" "$f" || exit 1
  rm -f "$f.json"; echo "$f"
}
# An Overpass query from queries/ into downloads/ (same name, .json).
topo_osm() { # topo_osm <name>
  if [ -s "downloads/$1.json" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsS --retry 3 --retry-delay 30 -m 300 -A "$UA" --data-urlencode "data@queries/$1.overpassql" \
    https://overpass-api.de/api/interpreter -o "downloads/$1.json" || { echo "fetch failed: overpass $1" >&2; exit 1; }
  head -c 200 "downloads/$1.json" | grep -q '"elements"' || { echo "overpass gave no data: $1" >&2; rm -f "downloads/$1.json"; exit 1; }
  echo "downloads/$1.json"
}


# Studies (PDF, text beside it): Trehubov, Dmytrenko, Kuzmenko, Vildman (2020),
# "Exploration and restoration of parts of Poltava's town fortifications ...
# and elements of field fortifications used in the Battle of Poltava",
# Wiadomosci Konserwatorskie 61:91-100 (the 1909 redoubt obelisks, the rebuilt
# redoubt, the fortress plans of 1722 and 1730).
topo_src topo-trehubov-2020.pdf "https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-d2abebc7-6f43-42e0-b147-8915e74ede4a/c/TrehubovK_ExplorationRestoration.pdf"
[ -s downloads/topo-trehubov-2020.txt ] && [ -z "$REFETCH" ] || pdftotext -layout downloads/topo-trehubov-2020.pdf downloads/topo-trehubov-2020.txt

# Period plans from Wikimedia Commons (public domain), into downloads/maps/,
# scaled by Special:FilePath to the width given (fits/*.json name the image).
#  ru-1819-1/2   Buturlin's "План сражению при Полтаве" (St Petersburg 1819), BnF GE C-10882
#  husson-1709   "Plan de la fameuse bataille ... Poltawa" (P. Husson, The Hague, 1709), BnF
#  defer-1714    N. de Fer, "La journée de Poltawa" (Paris 1714)
#  ka-french     plan with French notes, Krigsarkivet Stockholm (Commons copy, 1559 px)
#  ru-early18    "План битвы под Полтавой", first quarter of the 18th century
#  pavlovsky-1895 I. F. Pavlovsky's plan (1895)
#  ru-1911       Russian plan reproduced 1911
topo_map() { # topo_map <file> <width> <Commons file name>
  topo_src "maps/$1" "https://commons.wikimedia.org/wiki/Special:FilePath/$(python3 -I -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1]))' "$3")?width=$2"
}
topo_map ru-1819-1.jpg 4000 "Planʺ sraženiû pri Poltave meždu Rossijskoû Armieû podʺ predvoditelʹstvomʺ Ego Veličestva Carâ Petra I, i Švedskoû Armieû podʺ načalʹstvomʺ Korolâ Karla XII - btv1b53102934m (1 of 2).jpg"
topo_map ru-1819-2.jpg 4000 "Planʺ sraženiû pri Poltave meždu Rossijskoû Armieû podʺ predvoditelʹstvomʺ Ego Veličestva Carâ Petra I, i Švedskoû Armieû podʺ načalʹstvomʺ Korolâ Karla XII - btv1b53102934m (2 of 2).jpg"
topo_map husson-1709.jpg 4000 "Plan de la fameuse bataille donnée aux environs de Poltawa en Ucraine entre l'armée de sa majesté csarienne Pierre I, empereur de la grande Russie et celle de S.M. le roy de Suède Charles XII, le 27 juin-8... - btv1b530395669.jpg"
topo_map defer-1714.jpg 3000 "La journée de Poltawa en Ukraine, le 8-e juillet 1709.jpg"
topo_map ka-french.jpg 1559 "Karte Schlacht bei Poltawa 1709.jpg"
topo_map ru-early18.jpg 4043 "План битвы под Полтавой.jpg"
topo_map pavlovsky-1895.jpg 1868 "План Полтавской битвы 1709 года.jpg"
topo_map ru-1911.jpg 1491 "Russian map of the battle of Poltava 1709.jpg"

# OpenStreetMap (ODbL) through Overpass; the queries are in queries/.
for q in osm-named osm-field osm-water osm-landcover osm-roads osm-modern; do topo_osm $q; done

# Elevation: the GLO-30 tile (into .terrain-cache/, where tools/terrain.mjs
# looks) and the GEDTM30 bare-earth window (downloads/topo-dtm.{json,bin}).
GLO=Copernicus_DSM_COG_10_N49_00_E034_00_DEM
if [ ! -s "../.terrain-cache/$GLO.tif" ] || [ -n "$REFETCH" ]; then
  mkdir -p ../.terrain-cache
  curl -fsSL --retry 3 -A "$UA" -o "../.terrain-cache/$GLO.tif" "https://copernicus-dem-30m.s3.amazonaws.com/$GLO/$GLO.tif" || { echo "fetch failed: $GLO" >&2; exit 1; }
  echo "../.terrain-cache/$GLO.tif"
fi
if [ ! -s downloads/topo-dtm.bin ] || [ -n "$REFETCH" ]; then node dem.mjs fetch-dtm; fi

# Wikipedia: the places, monuments and works in the frame (uk, ru, en, sv). The
# main battle articles are fetched by fetch.d/chronology.sh (wp*-*.wikitext).
for spec in \
  "uk|reserve|Державний історико-культурний заповідник «Поле Полтавської битви»" \
  "uk|fortress|Полтавська фортеця" \
  "uk|Yakivtsi|Яківці (Полтава)" \
  "uk|Shvedska_Mohyla|Шведська Могила" \
  "uk|monument-swedes-from-swedes|Пам'ятник шведам від шведів" \
  "uk|Sampson_church|Сампсоніївська церква" \
  "uk|Zhuky|Жуки (Полтавська міська територіальна громада)" \
  "uk|Takhtaulove|Тахтаулове" \
  "uk|Vorskla|Ворскла" \
  "uk|Roos|Карл Густав Рос" \
  "uk|White_Arbour|Біла альтанка" \
  "uk|Monument_of_Glory|Монумент Слави (Полтава)" \
  "uk|Kelin_monument|Пам'ятник коменданту фортеці Олексію Келіну" \
  "uk|monastery|Полтавський Хрестовоздвиженський монастир" \
  "uk|Poltava|Полтава" \
  "ru|Siege_of_Poltava|Осада Полтавы" \
  "en|Siege_of_Poltava|Siege of Poltava (1709)" \
  "en|Poltava_Air_Base|Poltava Air Base" \
  "en|Vorskla|Vorskla River" \
  "sv|Belagringen_av_Poltava|Belägringen av Poltava" ; do
  lang=${spec%%|*}; rest=${spec#*|}; file=${rest%%|*}; title=${rest#*|}
  topo_wp "$lang" "$file" "$title"
done
