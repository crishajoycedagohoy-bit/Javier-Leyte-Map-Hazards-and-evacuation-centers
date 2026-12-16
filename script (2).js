const javierCenter = [10.7780, 124.9450];
const map = L.map("map").setView(javierCenter, 12);

const topoLayer = L.tileLayer(
  "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
  { maxZoom: 17, attribution: "OpenTopoMap (CC-BY-SA)" }
).addTo(map);

const osmLayer = L.tileLayer(
  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  { maxZoom: 19, attribution: "OpenStreetMap contributors" }
);

const satLayer = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  { maxZoom: 19, attribution: "Tiles Esri" }
);

L.control.layers(
  { "Topographic Terrain": topoLayer, "Street Map": osmLayer, "Satellite Imagery": satLayer },
  null,
  { position: "topright" }
).addTo(map);

function createMinimalIcon(strokeHex, fillRgba, shapeClass, size, showCoreDot, doubleRing) {
  const el = document.createElement("div");
  el.className = "min-pin " + shapeClass;
  el.style.width = size + "px";
  el.style.height = size + "px";
  el.style.border = "2.5px solid " + strokeHex;
  el.style.backgroundColor = fillRgba;

  if (doubleRing) {
    el.style.boxShadow = "0 0 0 2.5px rgba(255,255,255,0.9), 0 0 0 4.5px " + strokeHex;
  } else {
    el.style.boxShadow = "0 2px 6px rgba(15, 23, 42, 0.25)";
  }

  if (showCoreDot) {
    const core = document.createElement("span");
    core.className = "pin-dot-core";
    core.style.backgroundColor = strokeHex;
    el.appendChild(core);
  }

  return L.divIcon({
    className: "",
    html: el,
    iconSize: L.point(size, size),
    iconAnchor: L.point(size / 2, size / 2),
    popupAnchor: L.point(0, -size / 2)
  });
}

function buildPopup(badgeBg, badgeLabel, title, brgy, lat, lng, dms, nearestText, details) {
  const box = document.createElement("div");
  box.className = "popup-box";

  const badge = document.createElement("span");
  badge.className = "popup-badge";
  badge.style.backgroundColor = badgeBg;
  badge.textContent = badgeLabel;
  box.appendChild(badge);

  const h3 = document.createElement("h3");
  h3.textContent = title;
  box.appendChild(h3);

  const p1 = document.createElement("p");
  p1.textContent = "Barangay: " + brgy + ", Javier, Leyte";
  box.appendChild(p1);

  const p2 = document.createElement("p");
  p2.textContent = "Coordinates: " + lat.toFixed(5) + "° N, " + lng.toFixed(5) + "° E" + (dms ? " (" + dms + ")" : "");
  box.appendChild(p2);

  if (nearestText) {
    const pNear = document.createElement("div");
    pNear.className = "popup-nearest";
    pNear.textContent = "Nearest Evacuation: " + nearestText;
    box.appendChild(pNear);
  }

  const p3 = document.createElement("p");
  p3.textContent = "Details: " + details;
  box.appendChild(p3);

  return box;
}

// Both Municipal Compound Buildings use the same Civic Violet (#7c3aed) category
const newHallMarker = L.marker([10.79443, 124.93571], {
  icon: createMinimalIcon("#7c3aed", "rgba(124, 58, 237, 0.24)", "pin-hub", 24, true, true)
}).addTo(map);

newHallMarker.bindPopup(
  buildPopup(
    "#7c3aed",
    "Municipal Compound (New Bldg.)",
    "Javier Municipal Hall / MDRRMO Command Post",
    "Poblacion Zone 1",
    10.79443,
    124.93571,
    "10° 47′ 40″ N, 124° 56′ 09″ E",
    "",
    "New Municipal Building housing the MDRRMO Operations Center and primary emergency dispatch hub."
  )
);

const oldHallMarker = L.marker([10.79422, 124.93597], {
  icon: createMinimalIcon("#7c3aed", "rgba(124, 58, 237, 0.20)", "pin-hub", 22, true, false)
}).addTo(map);

oldHallMarker.bindPopup(
  buildPopup(
    "#7c3aed",
    "Municipal Compound (Old Bldg.)",
    "Javier Old Municipal Building",
    "Poblacion Zone 1",
    10.79422,
    124.93597,
    "10° 47′ 39″ N, 124° 56′ 10″ E",
    "",
    "Adjacent civic building inside the Javier Municipal Compound supporting administrative and relief logistics."
  )
);

const features = [
  { name: "Brgy. Picas Norte", category: "Flood", risk: "High", barangay: "Picas Norte", lat: 10.7747, lng: 124.9888, nearestEvac: "Javier Municipal Evacuation Center in Brgy. Sta. Cruz (4.24 km W)", notes: "Coastal and Bito River floodplain (~4.5 m ASL); prone to river swelling and storm surge." },
  { name: "Brgy. Batug", category: "Flood", risk: "High", barangay: "Batug", lat: 10.7775, lng: 124.9952, nearestEvac: "Javier Municipal Evacuation Center in Brgy. Sta. Cruz (4.90 km W)", notes: "Coastal and Bito River outlet (~6.8 m ASL); low-lying river mouth inundation." },
  { name: "Brgy. Calzada", category: "Flood", risk: "High", barangay: "Calzada", lat: 10.7773, lng: 124.9994, nearestEvac: "Javier Municipal Evacuation Center in Brgy. Sta. Cruz (5.36 km W)", notes: "Coastal plain (~8.2 m ASL); borders Leyte Gulf and Bito River drainage basin." },
  { name: "Brgy. Odiong", category: "Flood", risk: "Moderate", barangay: "Odiong", lat: 10.7529, lng: 124.9212, nearestEvac: "Manlilisid Elementary School / Covered Court (2.13 km E)", notes: "Riverine valley (~29.6 m ASL); sits along Sangat and Bito river tributaries." },
  { name: "Brgy. Rizal", category: "Flood", risk: "Moderate", barangay: "Rizal", lat: 10.7778, lng: 124.9565, nearestEvac: "Javier Municipal Evacuation Center in Brgy. Sta. Cruz (0.75 km NW)", notes: "Lake Bito basin margin (~18.3 m ASL); agricultural plain west of Lake Bito." },
  { name: "Brgy. Poblacion Zone 2", category: "Flood", risk: "Low", barangay: "Poblacion Zone 2", lat: 10.7904, lng: 124.9355, nearestEvac: "Javier Central School (0.27 km NE) or Javier National High School (0.46 km SE)", notes: "Urban town center (~33.2 m ASL); localized street drainage accumulation during heavy rain." },

  { name: "Brgy. Guindapunan", category: "Landslide", risk: "High", barangay: "Guindapunan", lat: 10.7588, lng: 124.9009, nearestEvac: "Manlilisid Elementary School / Covered Court (4.39 km E)", notes: "Highland divide (~312.8 m ASL); steep roadcuts in upper Cadac-an/Bito watershed." },
  { name: "Brgy. Manarug", category: "Landslide", risk: "High", barangay: "Manarug", lat: 10.8173, lng: 124.9007, nearestEvac: "Brgy. Binulho Evacuation Center (1.72 km SE)", notes: "Northwestern upland (~96.4 m ASL); steep mountain slopes near Mount Mahagnao." },
  { name: "Brgy. Caraye", category: "Landslide", risk: "High", barangay: "Caraye", lat: 10.7202, lng: 124.9256, nearestEvac: "Manlilisid Elementary School / Covered Court (4.04 km NNE)", notes: "Southern upland (~86.0 m ASL); steep terrain along Buga River and Abuyog boundary." },
  { name: "Brgy. Binulho Slopes", category: "Landslide", risk: "Moderate", barangay: "Binulho", lat: 10.8090, lng: 124.9140, nearestEvac: "Brgy. Binulho Evacuation Center (0.35 km S)", notes: "Western mountain range; steep highland slopes bordering Baybay mountain divide." },
  { name: "Brgy. Laray", category: "Landslide", risk: "Moderate", barangay: "Laray", lat: 10.7973, lng: 124.9244, nearestEvac: "Javier Central School (1.58 km ESE)", notes: "Western foothill (~51.6 m ASL); sloping terrain transitioning toward western ridges." },
  { name: "Brgy. Malitbogay", category: "Landslide", risk: "Low", barangay: "Malitbogay", lat: 10.7755, lng: 124.9230, nearestEvac: "Javier National High School (2.35 km NE)", notes: "Interior foothill (~34.6 m ASL); rolling slopes along upper river valleys." },

  { name: "Javier Municipal Evacuation Center", category: "Evacuation Center", risk: "Safe", preferred: true, barangay: "Santa Cruz", lat: 10.7810, lng: 124.9505, notes: "Capacity: ~400–500 persons (~100 families); DPWH-built standard multi-purpose evacuation hub." },
  { name: "Brgy. Binulho Evacuation Center", category: "Evacuation Center", risk: "Safe", barangay: "Binulho", lat: 10.8065, lng: 124.9145, notes: "Capacity: ~150–250 persons (~30–50 families); dedicated highland barangay shelter." },
  { name: "Javier National High School", category: "Evacuation Center", risk: "Safe", barangay: "Poblacion Zone 1", lat: 10.7890, lng: 124.9395, notes: "Capacity: ~600–900 persons (~120–180 families); primary secondary school evacuation campus." },
  { name: "Javier Central School", category: "Evacuation Center", risk: "Safe", barangay: "Poblacion Zone 1", lat: 10.7916, lng: 124.9376, notes: "Capacity: ~500–750 persons (~100–150 families); central elementary school shelter." },
  { name: "Manlilisid Elementary School / Court", category: "Evacuation Center", risk: "Safe", barangay: "Manlilisid", lat: 10.7533, lng: 124.9407, notes: "Capacity: ~250–400 persons (~50–80 families); designated southern valley shelter." }
];

function getRiskPalette(risk) {
  if (risk === "High") return { hex: "#dc2626", rgba: "rgba(220, 38, 38, 0.24)" };
  if (risk === "Moderate") return { hex: "#d97706", rgba: "rgba(217, 119, 6, 0.24)" };
  if (risk === "Low") return { hex: "#0284c7", rgba: "rgba(2, 132, 199, 0.24)" };
  return { hex: "#059669", rgba: "rgba(5, 150, 105, 0.24)" };
}

function getMarkerVisual(item) {
  const pal = getRiskPalette(item.risk);
  if (item.category === "Flood") {
    return createMinimalIcon(pal.hex, pal.rgba, "pin-flood", 22, true, false);
  }
  if (item.category === "Landslide") {
    return createMinimalIcon(pal.hex, pal.rgba, "pin-landslide", 18, true, false);
  }
  if (item.preferred) {
    return createMinimalIcon("#059669", "rgba(5, 150, 105, 0.28)", "pin-hub", 24, true, true);
  }
  return createMinimalIcon("#059669", "rgba(5, 150, 105, 0.22)", "pin-evac", 20, true, false);
}

const markersLayer = L.layerGroup().addTo(map);

function updateMap() {
  markersLayer.clearLayers();
  const listEl = document.getElementById("feature-list");
  listEl.innerHTML = "";

  const checkedCats = Array.from(document.querySelectorAll(".layer-filter:checked")).map(function(c) {
    return c.value;
  });
  const riskVal = document.getElementById("risk-filter").value;

  const filtered = features.filter(function(f) {
    const catOk = checkedCats.indexOf(f.category) !== -1;
    const riskOk = riskVal === "ALL" || f.risk === riskVal;
    return catOk && riskOk;
  });

  document.getElementById("feature-count").textContent = filtered.length;

  filtered.forEach(function(item) {
    const pal = getRiskPalette(item.risk);
    const m = L.marker([item.lat, item.lng], { icon: getMarkerVisual(item) });

    m.bindPopup(
      buildPopup(
        pal.hex,
        item.category + " • " + item.risk,
        item.name,
        item.barangay,
        item.lat,
        item.lng,
        "",
        item.nearestEvac || "",
        item.notes
      )
    );
    m.addTo(markersLayer);

    const li = document.createElement("li");
    li.style.borderLeftColor = pal.hex;

    const titleEl = document.createElement("strong");
    titleEl.textContent = item.name;
    li.appendChild(titleEl);

    const subEl = document.createElement("small");
    subEl.textContent = item.category + " (" + item.risk + ") • Brgy. " + item.barangay;
    li.appendChild(subEl);

    li.addEventListener("click", function() {
      map.flyTo([item.lat, item.lng], 15, { duration: 0.8 });
      m.openPopup();
    });

    listEl.appendChild(li);
  });
}

document.querySelectorAll(".layer-filter").forEach(function(cb) {
  cb.addEventListener("change", updateMap);
});

document.getElementById("risk-filter").addEventListener("change", updateMap);

document.getElementById("btn-reset-view").addEventListener("click", function() {
  map.flyTo(javierCenter, 12, { duration: 0.8 });
});

updateMap();
