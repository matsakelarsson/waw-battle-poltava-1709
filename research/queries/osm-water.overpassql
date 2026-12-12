[out:json][timeout:240];
// Rivers, streams, ditches, canals, water bodies, reservoirs, dams and wetlands in the frame (49.54,34.42,49.72,34.66).
(
  way["waterway"](49.54,34.42,49.72,34.66);
  relation["waterway"](49.54,34.42,49.72,34.66);
  way["natural"~"water|wetland"](49.54,34.42,49.72,34.66);
  relation["natural"~"water|wetland"](49.54,34.42,49.72,34.66);
  way["landuse"~"reservoir|basin"](49.54,34.42,49.72,34.66);
  way["water"](49.54,34.42,49.72,34.66);
  way["man_made"="dam"](49.54,34.42,49.72,34.66);
  way["waterway"="dam"](49.54,34.42,49.72,34.66);
);
out geom;
