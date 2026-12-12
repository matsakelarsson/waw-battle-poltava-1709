[out:json][timeout:240];
// Named streets and tracks in the frame (49.54,34.42,49.72,34.66): candidates for the roads of 1709.
(
  way["highway"]["name"](49.54,34.42,49.72,34.66);
  way["highway"="track"](49.54,34.42,49.72,34.66);
);
out geom;
