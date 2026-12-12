#!/bin/sh
# --- Forces and people (notes/forces.md, notes/people.md): Adlerfelt's
# Military History of Charles XII, English 1740, vol. 3, with the "exact
# account of the Battle of Pultowa" (Internet Archive OCR); Tacitus.nu's
# Poltava pages (Swedish and Russian orders of battle, strengths, the Roos
# detachment, the redoubts); Wikipedia en/sv/ru/uk on the battle and the
# people (plain text through the API, and wikitext for the references).
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads
UA="battle-map-research/1.0"
src() { # src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 5 --retry-delay 30 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
  FETCHED=1
}
# HTML to plain text beside it (same name, .txt), for grep and quoting.
src_text() { # src_text <file.html>
  [ -s "downloads/${1%.html}.txt" ] && [ -z "$REFETCH" ] && return 0
  python3 -I -c '
import sys, html, re
raw = open(sys.argv[1], "rb").read()
try: t = raw.decode("utf-8")
except UnicodeDecodeError: t = raw.decode("cp1252", errors="replace")
t = re.sub(r"(?s)<(script|style).*?</\1>", "", t)
t = re.sub(r"<br\s*/?>|</p>|</div>|</h\d>|</li>|</tr>", "\n", t)
t = re.sub(r"</td>|</th>", " | ", t)
t = html.unescape(re.sub(r"<[^>]+>", "", t))
open(sys.argv[2], "w").write(re.sub(r"\n\s*\n+", "\n\n", t))' "downloads/$1" "downloads/${1%.html}.txt"
  echo "downloads/${1%.html}.txt"
}
ia() { # ia <file> <identifier>: an Internet Archive item's OCR text
  src "$1" "https://archive.org/download/$2/$2_djvu.txt"
}
wp() { # wp <lang> <file stem> <title, URL-encoded>: plain text and wikitext
  FETCHED=
  src "wp$1-$2.json" "https://$1.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$3"
  src "wp$1-$2.wikitext" "https://$1.wikipedia.org/w/index.php?title=$3&action=raw"
  [ -z "$FETCHED" ] || sleep 25 # Wikipedia limits the request rate
}

# Adlerfelt, The Military History of Charles XII (London 1740), vol. 3:
# the campaign of 1708-09 and the added account of Poltava.
ia adlerfeld-1740-v3.txt bim_eighteenth-century_the-military-history-of-_adlerfeld-gustavus_1740_3

# Tacitus.nu (Örjan Martinsson), Great Northern War: Poltava pages.
for p in Poltava background swedes swe-strength russians russians2 rus-strength oob Roos redoubt-battle plans; do
  src "tacitus-poltava-$p.html" "https://www.tacitus.nu/gnw/battles/Poltava/$p.htm"
  src_text "tacitus-poltava-$p.html"
done

# Wikipedia: the battle.
wp en Battle_of_Poltava Battle_of_Poltava
wp sv Slaget_vid_Poltava Slaget_vid_Poltava
wp ru Poltavskaya_bitva "%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%81%D0%BA%D0%B0%D1%8F_%D0%B1%D0%B8%D1%82%D0%B2%D0%B0"
wp uk Poltavska_bytva "%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%81%D1%8C%D0%BA%D0%B0_%D0%B1%D0%B8%D1%82%D0%B2%D0%B0"
wp en Surrender_at_Perevolochna Surrender_at_Perevolochna
wp sv Kapitulationen_vid_Perevolotjna "Kapitulationen_vid_Perevolotjna"

# Wikipedia: Swedish tactics of the time (frontages).
wp en Battalion "Battalion"
wp en Caroleans Caroleans
wp sv Karoliner Karoliner

# Wikipedia: the people, under the titles the battle articles link to.
# Swedes on sv (fuller), the rest on en; Russians also on ru below.
for p in "Karl_XII" "Carl_Gustaf_Rehnski%C3%B6ld" "Adam_Ludwig_Lewenhaupt" "Carl_Gustaf_Roos" "Carl_Gustaf_Creutz" "Hugo_Johan_Hamilton_(1668%E2%80%931748)" "Axel_Sparre" "Anders_Lagercrona" "Gustaf_Henrik_von_Siegroth" "Berndt_Otto_Stackelberg_den_%C3%A4ldre" "Wolmar_Anton_von_Schlippenbach" "Carl_Piper_(1647%E2%80%931716)" "Axel_Gyllenkrok_(1664%E2%80%931730)" "Carl_Magnus_Posse" "Maximilian_Emanuel_av_W%C3%BCrttemberg-Winnental" "Anders_Torstenson_(%C3%B6verste)" "Gustaf_Adlerfelt" "Gideon_Fock" "Johan_August_Meijerfeldt_den_%C3%A4ldre" "Carl_Kruse_(milit%C3%A4r)" "Johan_Giertta" "Georg_Johan_Wrangel" "Gustaf_Horn_(1670%E2%80%931728)" "J%C3%B6ran_Nordberg" "Carl_Ulfsparre" "Anders_Appelgren" "Nils_Gyllenstierna_(1670%E2%80%931731)" "Gustaf_Adam_Taube" "Carl_Gustaf_D%C3%BCcker" "Erik_Sparre_(milit%C3%A4r)" "Anders_Gideon_Gyldenklou" "Carl_Gustaf_H%C3%A5rdh_(1674%E2%80%931744)" "Josias_Cederhielm" "G%C3%B6ran_Silfverhielm" "Stiernh%C3%B6%C3%B6k"; do
  f=$(printf '%s' "$p" | python3 -I -c 'import sys,urllib.parse,re; print(re.sub(r"[^A-Za-z0-9_-]","",urllib.parse.unquote(sys.stdin.read()).encode("ascii","ignore").decode()))')
  wp sv "$f" "$p"
done
for p in "Charles_XII_of_Sweden" "Carl_Gustav_Rehnski%C3%B6ld" "Adam_Ludwig_Lewenhaupt" "Carl_Gustaf_Roos" "Carl_Gustaf_Creutz" "Wolmar_Anton_von_Schlippenbach" "Carl_Piper" "Ivan_Mazepa" "Kost_Hordiienko" "Peter_the_Great" "Alexander_Danilovich_Menshikov" "Boris_Sheremetev" "Anikita_Repnin" "Jacob_Bruce" "Rudolph_Felix_Bauer" "Carl_Ewald_von_R%C3%B6nne" "Ivan_Skoropadsky" "Semen_Paliy" "Stanis%C5%82aw_Poniatowski_(1676%E2%80%931762)"; do
  f=$(printf '%s' "$p" | python3 -I -c 'import sys,urllib.parse,re; print(re.sub(r"[^A-Za-z0-9_-]","",urllib.parse.unquote(sys.stdin.read()).encode("ascii","ignore").decode()))')
  wp en "$f" "$p"
done
# ru: Russian commanders, under the titles ru Poltavskaya_bitva links to.
wp ru Menshikov "%D0%9C%D0%B5%D0%BD%D1%88%D0%B8%D0%BA%D0%BE%D0%B2,_%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80_%D0%94%D0%B0%D0%BD%D0%B8%D0%BB%D0%BE%D0%B2%D0%B8%D1%87" # Меншиков, Александр Данилович
wp ru Sheremetev "%D0%A8%D0%B5%D1%80%D0%B5%D0%BC%D0%B5%D1%82%D0%B5%D0%B2,_%D0%91%D0%BE%D1%80%D0%B8%D1%81_%D0%9F%D0%B5%D1%82%D1%80%D0%BE%D0%B2%D0%B8%D1%87" # Шереметев, Борис Петрович
wp ru Repnin "%D0%A0%D0%B5%D0%BF%D0%BD%D0%B8%D0%BD,_%D0%90%D0%BD%D0%B8%D0%BA%D0%B8%D1%82%D0%B0_%D0%98%D0%B2%D0%B0%D0%BD%D0%BE%D0%B2%D0%B8%D1%87" # Репнин, Аникита Иванович
wp ru Bruce "%D0%91%D1%80%D1%8E%D1%81,_%D0%AF%D0%BA%D0%BE%D0%B2_%D0%92%D0%B8%D0%BB%D0%B8%D0%BC%D0%BE%D0%B2%D0%B8%D1%87" # Брюс, Яков Вилимович
wp ru Baur "%D0%91%D0%B0%D1%83%D1%80,_%D0%A0%D0%BE%D0%B4%D0%B8%D0%BE%D0%BD_%D0%A5%D1%80%D0%B8%D1%81%D1%82%D0%B8%D0%B0%D0%BD%D0%BE%D0%B2%D0%B8%D1%87" # Баур, Родион Христианович
wp ru Renne "%D0%A0%D0%B5%D0%BD%D0%BD%D0%B5,_%D0%9A%D0%B0%D1%80%D0%BB_%D0%AD%D0%B2%D0%B0%D0%BB%D1%8C%D0%B4" # Ренне, Карл Эвальд
wp ru Golitsyn_MM "%D0%93%D0%BE%D0%BB%D0%B8%D1%86%D1%8B%D0%BD,_%D0%9C%D0%B8%D1%85%D0%B0%D0%B8%D0%BB_%D0%9C%D0%B8%D1%85%D0%B0%D0%B9%D0%BB%D0%BE%D0%B2%D0%B8%D1%87" # Голицын, Михаил Михайлович
wp ru Allart "%D0%90%D0%BB%D0%BB%D0%B0%D1%80%D1%82,_%D0%9B%D1%8E%D0%B4%D0%B2%D0%B8%D0%B3_%D0%9D%D0%B8%D0%BA%D0%BE%D0%BB%D0%B0%D0%B9" # Алларт, Людвиг Николай
wp ru Rentsel "%D0%A0%D0%B5%D0%BD%D1%86%D0%B5%D0%BB%D1%8C,_%D0%A1%D0%B0%D0%BC%D1%83%D0%B8%D0%BB" # Ренцель, Самуил
wp ru Geinskin "%D0%93%D0%B5%D0%B9%D0%BD%D1%81%D0%BA%D0%B8%D0%BD,_%D0%98%D0%BE%D0%B3%D0%B0%D0%BD%D0%BD" # Гейнскин, Иоганн
wp ru Aigustov "%D0%90%D0%B9%D0%B3%D1%83%D1%81%D1%82%D0%BE%D0%B2,_%D0%A1%D0%B0%D0%B2%D0%B2%D0%B0_%D0%92%D0%B0%D1%81%D0%B8%D0%BB%D1%8C%D0%B5%D0%B2%D0%B8%D1%87" # Айгустов, Савва Васильевич
wp ru Kelin "%D0%9A%D0%B5%D0%BB%D0%B8%D0%BD,_%D0%98%D0%B2%D0%B0%D0%BD_%D0%A1%D1%82%D0%B5%D0%BF%D0%B0%D0%BD%D0%BE%D0%B2%D0%B8%D1%87" # Келин, Иван Степанович
wp ru Skoropadsky "%D0%A1%D0%BA%D0%BE%D1%80%D0%BE%D0%BF%D0%B0%D0%B4%D1%81%D0%BA%D0%B8%D0%B9,_%D0%98%D0%B2%D0%B0%D0%BD_%D0%98%D0%BB%D1%8C%D0%B8%D1%87" # Скоропадский, Иван Ильич
wp ru Volkonsky_GS "%D0%92%D0%BE%D0%BB%D0%BA%D0%BE%D0%BD%D1%81%D0%BA%D0%B8%D0%B9,_%D0%93%D1%80%D0%B8%D0%B3%D0%BE%D1%80%D0%B8%D0%B9_%D0%A1%D0%B5%D0%BC%D1%91%D0%BD%D0%BE%D0%B2%D0%B8%D1%87_%281721%29" # Волконский, Григорий Семёнович (1721)
wp ru Weisbach "%D0%92%D0%B5%D0%B9%D1%81%D0%B1%D0%B0%D1%85,_%D0%98%D0%BE%D0%B3%D0%B0%D0%BD%D0%BD_%D0%91%D0%B5%D1%80%D0%BD%D0%B3%D0%B0%D1%80%D0%B4" # Вейсбах, Иоганн Бернгард
wp ru Felengeim "%D0%A4%D0%B5%D0%BB%D0%B5%D0%BD%D0%B3%D0%B5%D0%B9%D0%BC,_%D0%98%D0%B2%D0%B0%D0%BD_%D0%A1%D0%B0%D0%BC%D1%83%D0%B8%D0%BB%D0%BE%D0%B2%D0%B8%D1%87_%D1%84%D0%BE%D0%BD" # Феленгейм, Иван Самуилович фон
wp ru Golovin_AA "%D0%93%D0%BE%D0%BB%D0%BE%D0%B2%D0%B8%D0%BD,_%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B5%D0%B9_%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B5%D0%B5%D0%B2%D0%B8%D1%87" # Головин, Алексей Алексеевич
