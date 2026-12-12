[out:json][timeout:240];
// Modern works to leave out of the relief in the frame (49.54,34.42,49.72,34.66): railways, main roads,
// embankments and cuttings, quarries, landfills, the airfield, built-up land, industry, sports grounds.
(
  way["railway"~"rail|abandoned|disused|light_rail|tram"](49.54,34.42,49.72,34.66);
  way["highway"~"motorway|trunk|primary|secondary|tertiary"](49.54,34.42,49.72,34.66);
  way["man_made"~"embankment|dyke|spoil_heap"](49.54,34.42,49.72,34.66);
  way["embankment"="yes"](49.54,34.42,49.72,34.66);
  way["cutting"="yes"](49.54,34.42,49.72,34.66);
  way["landuse"~"quarry|landfill|industrial|railway|military|residential|garages|construction|brownfield|cemetery"](49.54,34.42,49.72,34.66);
  relation["landuse"~"quarry|landfill|industrial|railway|military|residential"](49.54,34.42,49.72,34.66);
  way["aeroway"](49.54,34.42,49.72,34.66);
  relation["aeroway"](49.54,34.42,49.72,34.66);
  way["military"](49.54,34.42,49.72,34.66);
  way["leisure"~"stadium|pitch|sports_centre|golf_course|park"](49.54,34.42,49.72,34.66);
);
out geom;
