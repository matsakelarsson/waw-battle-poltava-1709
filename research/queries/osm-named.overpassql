[out:json][timeout:180];
// Named places, peaks, churches, monuments and historic sites round Poltava (49.53-49.73 N, 34.38-34.68 E).
(
  nwr["place"](49.53,34.38,49.73,34.68);
  nwr["natural"~"peak|valley|gorge|wood|wetland"]["name"](49.53,34.38,49.73,34.68);
  nwr["historic"](49.53,34.38,49.73,34.68);
  nwr["memorial"](49.53,34.38,49.73,34.68);
  nwr["tourism"~"museum|attraction"](49.53,34.38,49.73,34.68);
  nwr["amenity"="place_of_worship"](49.53,34.38,49.73,34.68);
  nwr["boundary"="protected_area"](49.53,34.38,49.73,34.68);
  nwr["leisure"="nature_reserve"](49.53,34.38,49.73,34.68);
);
out tags center;
