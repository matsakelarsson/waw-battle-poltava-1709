[out:json][timeout:180];
// Everything with a historic, memorial, earthwork, barrier or ditch tag on the battlefield and in the old town
// (49.575-49.68 N, 34.50-34.60 E), and the battlefield reserve itself, with geometry.
(
  nwr["historic"](49.575,34.50,49.68,34.60);
  way["man_made"~"embankment|dyke"](49.575,34.50,49.68,34.60);
  way["barrier"~"ditch|city_wall|retaining_wall"](49.575,34.50,49.68,34.60);
  way["waterway"="ditch"](49.60,34.50,49.68,34.60);
  relation(13239303);
  relation(3068664);
  way(123270875);
  way(124087844);
);
out geom;
