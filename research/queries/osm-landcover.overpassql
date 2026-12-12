[out:json][timeout:240];
// Woods, scrub, grassland, meadows, farmland and orchards in the frame (49.54,34.42,49.72,34.66).
(
  way["natural"~"wood|scrub|grassland|heath"](49.54,34.42,49.72,34.66);
  relation["natural"~"wood|scrub|grassland|heath"](49.54,34.42,49.72,34.66);
  way["landuse"~"forest|meadow|farmland|orchard|grass|allotments|vineyard|farmyard"](49.54,34.42,49.72,34.66);
  relation["landuse"~"forest|meadow|farmland|orchard|grass"](49.54,34.42,49.72,34.66);
);
out geom;
