#!/bin/sh
# --- The run-up, the day and the hour (notes/chronology.md,
# notes/time-of-day.md): Adlerfeld's Military History of Charles XII (English
# 1740, vol. 3, with the "exact account of the Battle of Pultowa");
# Gyllenkrok's relations (Historiska handlingar, ed. 1913); Mankell, Från
# Pultava till Bender (1868); the Russian jubilee volumes of 1895 and 1909
# (which reprint Peter's Journal, the official relation and the letters);
# Artamonov, Poltavskaia bitva (2020); the Russian army's day-book before
# Poltava (Ukrainian Historical Journal); Wikipedia in English, Swedish,
# Russian and Ukrainian (plain text and wikitext).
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
}
IA=https://archive.org/download
ia() { # ia <file> <identifier> [<text file name in the item>]: Internet Archive OCR
  src "$1" "$IA/$2/${3:-$2_djvu.txt}"
}

# Adlerfeld (the king's chamberlain, killed at Poltava; the journal continued
# by another hand), The Military History of Charles XII (London 1740), vol. 3:
# the siege, the battle and an "exact account of the Battle of Pultowa".
# (The same file and name as fetch.d/forces.sh.)
ia adlerfeld-1740-v3.txt bim_eighteenth-century_the-military-history-of-_adlerfeld-gustavus_1740_3
# Axel Gyllenkrok (quartermaster-general), relations from Charles XII's wars,
# ed. 1913 (Swedish; the Poltava campaign and the battle).
ia gyllenkrok-relationer-1913.txt gyllenkrok-relationer-fran-karl-xiis-krig "Gyllenkrok%20Relationer%20fran%20Karl%20XIIs%20krig%20_djvu.txt"
# Julius Mankell, Från Pultava till Bender (1868).
ia mankell-1868-pultava-bender.txt julius-mankell-fran-pultava-till-bender "Julius%20Mankell%20-%20Fr%C3%A5n%20Pultava%20till%20Bender_djvu.txt"
# Russian jubilee volumes: Poltavskaia bitva i ee pamiatniki (1895);
# Poltavskaia bitva 27 iiunia 1709-1909 (1909, documents); Poltavskaia bitva
# (1909, popular).
ia poltavskaia-bitva-1895.txt poltavskajabitvaieepamjatniki45
ia poltavskaia-bitva-1909-jubilee.txt poltavskajabitva170927ijunja190911
ia poltavskaia-bitva-1909.txt poltavskajabitva18
# V. A. Artamonov, Poltavskaia bitva. General'naia bataliia Severnoi voiny
# 1700-1709 (Moscow 2020), the fullest modern Russian account.
ia artamonov-2020.txt artamonov.-poltavskaja-bitva.-1700-1709-2020 "Artamonov.%20Poltavskaja%20bitva.%201700%E2%80%931709%2C%202020_djvu.txt"

# Wikipedia: plain text through the API, and the wikitext for the references.
# (The same files and names as fetch.d/forces.sh.)
wp() { # wp <lang> <file stem> <title, URL-encoded>
  src "wp$1-$2.json" "https://$1.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$3"
  src "wp$1-$2.wikitext" "https://$1.wikipedia.org/w/index.php?title=$3&action=raw"
}
wp en Battle_of_Poltava Battle_of_Poltava
wp sv Slaget_vid_Poltava Slaget_vid_Poltava
wp ru Poltavskaya_bitva "%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%81%D0%BA%D0%B0%D1%8F_%D0%B1%D0%B8%D1%82%D0%B2%D0%B0"
wp uk Poltavska_bytva "%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%81%D1%8C%D0%BA%D0%B0_%D0%B1%D0%B8%D1%82%D0%B2%D0%B0"
wp sv Kapitulationen_vid_Perevolotjna "Kapitulationen_vid_Perevolotjna"

# Karolinska krigares dagböcker (ed. Quennerstedt), Project Runeberg OCR text
# (one long file per volume): vol. 2 (1903) Lt Joachim Lyth's diary, and in its
# appendix the relations of Roos, Tisensten, Öller and Ramsvärd (the redoubts,
# the main battle, Perevolochna); vol. 8 (1913) Nils Gyllenstierna's account of
# the campaign and the battle, with Mörner, Marderfelt, Cederhielm and others.
src karolikrig-2.txt "https://runeberg.org/download.pl?mode=ocrtext&work=karolikrig/2"
src karolikrig-8.txt "https://runeberg.org/download.pl?mode=ocrtext&work=karolikrig/8"

# "Dnevnik voennykh deistvii russkoi armii pod Poltavoi" (the Russian army's
# day-book, June 1709 Julian, with hours), ed. V. V. Panashenko, Ukrains'kyi
# istorychnyi zhurnal 1991 no. 3, pp. 89-95; the same text as the
# "Menshikov archive" pages of the 1909 jubilee volume. Plain text beside it.
src dnevnik-1709-uiz-1991-3.pdf "https://nasu-periodicals.org.ua/index.php/uhj/article/download/20666/19682/38471"
if [ ! -s downloads/dnevnik-1709-uiz-1991-3.txt ] || [ -n "$REFETCH" ]; then
  pdftotext -layout downloads/dnevnik-1709-uiz-1991-3.pdf downloads/dnevnik-1709-uiz-1991-3.txt
  echo downloads/dnevnik-1709-uiz-1991-3.txt
fi
