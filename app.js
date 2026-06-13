const HOME = {
  name: "Tower 31",
  lat: 40.7471124,
  lon: -73.986659
};

const DATA_URL = "routes.json?v=4";
const ROUTE_COLOR = "#0f6b4f";
const SELECTED_COLOR = "#d89614";

const els = {
  map: document.querySelector("#routeMap"),
  selectedTitle: document.querySelector("#selectedTitle"),
  selectedMeta: document.querySelector("#selectedMeta"),
  timeSelect: document.querySelector("#timeSelect"),
  sortSelect: document.querySelector("#sortSelect"),
  routeCount: document.querySelector("#routeCount"),
  routeGrid: document.querySelector("#routeGrid"),
  detailStatus: document.querySelector("#detailStatus"),
  detailTitle: document.querySelector("#detailTitle"),
  detailSummary: document.querySelector("#detailSummary"),
  detailMetrics: document.querySelector("#detailMetrics"),
  detailWaypoints: document.querySelector("#detailWaypoints"),
  detailWatchout: document.querySelector("#detailWatchout"),
  detailSources: document.querySelector("#detailSources"),
  detailCues: document.querySelector("#detailCues"),
  detailMapsLink: document.querySelector("#detailMapsLink"),
  copyButton: document.querySelector("#copyButton"),
  installButton: document.querySelector("#installButton"),
  template: document.querySelector("#routeCardTemplate")
};

let routes = [];
let rankedRoutes = [];
let selectedRouteId = null;
let deferredInstallPrompt = null;
let map;
let routeLayer;
let markerLayer;

function decodePolyline(encoded, precision = 6) {
  let index = 0;
  let lat = 0;
  let lng = 0;
  const coordinates = [];
  const factor = 10 ** precision;

  while (index < encoded.length) {
    let result = 0;
    let shift = 0;
    let byte = null;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    lat += result & 1 ? ~(result >> 1) : result >> 1;
    result = 0;
    shift = 0;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    lng += result & 1 ? ~(result >> 1) : result >> 1;
    coordinates.push([lat / factor, lng / factor]);
  }

  return coordinates;
}

function getAutoTimeMode() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return "morning";
  if (hour >= 16 && hour < 21) return "sunset";
  return "morning";
}

function activeTimeMode() {
  return els.timeSelect.value === "auto" ? getAutoTimeMode() : els.timeSelect.value;
}

function tagClass(tag) {
  if (["Waterfront", "Lower crossings"].some((text) => tag.includes(text))) return "blue";
  if (["Scenic", "Park"].some((text) => tag.includes(text))) return "gold";
  if (["Crowd", "More crossings", "Longer"].some((text) => tag.includes(text))) return "clay";
  return "";
}

function scoreRoute(route) {
  const timeMode = activeTimeMode();
  const timeFit = route.bestFor.includes(timeMode) ? 40 : 0;
  const distanceFit = 30 - Math.abs(route.distanceMiles - 6) * 8;
  const tagFit = route.tags.reduce((score, tag) => {
    if (tag.includes("Waterfront")) return score + 12;
    if (tag.includes("Park")) return score + 8;
    if (tag.includes("Crowd")) return score - 4;
    if (tag.includes("More crossings")) return score - 5;
    return score;
  }, 0);
  return timeFit + distanceFit + tagFit;
}

function sortRoutes() {
  const sort = els.sortSelect.value;
  rankedRoutes = [...routes].sort((a, b) => {
    if (sort === "shortest") return a.distanceMiles - b.distanceMiles;
    if (sort === "waterfront") {
      return Number(b.tags.includes("Waterfront")) - Number(a.tags.includes("Waterfront")) || scoreRoute(b) - scoreRoute(a);
    }
    if (sort === "park") {
      return Number(b.tags.includes("Park")) - Number(a.tags.includes("Park")) || scoreRoute(b) - scoreRoute(a);
    }
    return scoreRoute(b) - scoreRoute(a);
  });
}

function googleMapsUrl(route) {
  const waypoints = route.waypoints
    .slice(1, -1)
    .map((point) => `${point.lat},${point.lon}`)
    .join("|");
  const params = new URLSearchParams({
    api: "1",
    origin: `${HOME.lat},${HOME.lon}`,
    destination: `${HOME.lat},${HOME.lon}`,
    travelmode: "walking",
    waypoints
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function routeSubtitle(route) {
  const time = route.bestFor.includes("sunset") && route.bestFor.includes("morning")
    ? "morning or sunset"
    : route.bestFor.join(", ");
  return `${route.distanceMiles.toFixed(2)} mi, routed from Tower 31, best for ${time}.`;
}

function makeThumb(route) {
  const coords = route.coordinates;
  const minLat = Math.min(...coords.map(([lat]) => lat));
  const maxLat = Math.max(...coords.map(([lat]) => lat));
  const minLon = Math.min(...coords.map(([, lon]) => lon));
  const maxLon = Math.max(...coords.map(([, lon]) => lon));
  const width = 118;
  const height = 138;
  const pad = 13;
  const step = Math.max(1, Math.ceil(coords.length / 120));
  const points = coords.filter((_, index) => index % step === 0 || index === coords.length - 1);
  const path = points.map(([lat, lon], index) => {
    const x = pad + ((lon - minLon) / Math.max(maxLon - minLon, 0.00001)) * (width - pad * 2);
    const y = height - pad - ((lat - minLat) / Math.max(maxLat - minLat, 0.00001)) * (height - pad * 2);
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  const home = points[0];
  const homeX = pad + ((home[1] - minLon) / Math.max(maxLon - minLon, 0.00001)) * (width - pad * 2);
  const homeY = height - pad - ((home[0] - minLat) / Math.max(maxLat - minLat, 0.00001)) * (height - pad * 2);

  return `
    <svg class="thumb-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${route.name} actual route shape">
      <rect width="${width}" height="${height}" rx="14" fill="#e8efe8"></rect>
      <path d="${path}" class="thumb-line"></path>
      <circle cx="${homeX.toFixed(1)}" cy="${homeY.toFixed(1)}" r="4" class="thumb-home"></circle>
    </svg>`;
}

function renderCards() {
  els.routeGrid.replaceChildren();
  rankedRoutes.forEach((route) => {
    const card = els.template.content.firstElementChild.cloneNode(true);
    card.dataset.routeId = route.id;
    card.setAttribute("aria-current", route.id === selectedRouteId ? "true" : "false");
    card.querySelector(".route-thumb").innerHTML = makeThumb(route);
    card.querySelector(".distance-pill").textContent = `${route.distanceMiles.toFixed(2)} mi`;
    card.querySelector(".route-name").textContent = route.name;
    card.querySelector(".route-subtitle").textContent = routeSubtitle(route);

    const tags = card.querySelector(".route-tags");
    route.tags.forEach((tag) => {
      const chip = document.createElement("span");
      chip.className = `tag ${tagClass(tag)}`.trim();
      chip.textContent = tag;
      tags.append(chip);
    });

    card.addEventListener("click", () => selectRoute(route.id, true));
    els.routeGrid.append(card);
  });
}

function fillList(container, items) {
  container.replaceChildren();
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    container.append(li);
  });
}

function fillChips(container, items) {
  container.replaceChildren();
  items.forEach((item) => {
    const chip = document.createElement("span");
    chip.className = `metric ${tagClass(item)}`.trim();
    chip.textContent = item;
    container.append(chip);
  });
}

function fitSelectedRoute(route) {
  routeLayer.clearLayers();
  markerLayer.clearLayers();

  const polyline = L.polyline(route.coordinates, {
    color: SELECTED_COLOR,
    weight: 6,
    opacity: 0.95,
    lineJoin: "round"
  }).addTo(routeLayer);

  L.circleMarker([HOME.lat, HOME.lon], {
    radius: 7,
    color: "#111814",
    weight: 3,
    fillColor: "#ffffff",
    fillOpacity: 1
  }).bindPopup("Start / finish: Tower 31").addTo(markerLayer);

  route.waypoints.slice(1, -1).forEach((point) => {
    L.circleMarker([point.lat, point.lon], {
      radius: 4,
      color: ROUTE_COLOR,
      weight: 2,
      fillColor: "#ffffff",
      fillOpacity: 1
    }).bindPopup(point.name).addTo(markerLayer);
  });

  map.fitBounds(polyline.getBounds(), { padding: [24, 24] });
}

function selectRoute(routeId, scrollToDetail = false) {
  selectedRouteId = routeId;
  const route = routes.find((item) => item.id === routeId) || rankedRoutes[0];
  fitSelectedRoute(route);

  els.selectedTitle.textContent = route.name;
  els.selectedMeta.textContent = `${route.distanceMiles.toFixed(2)} mi loop. Shape and mileage come from Valhalla pedestrian routing over OpenStreetMap.`;
  els.detailStatus.textContent = "Verified geometry";
  els.detailTitle.textContent = route.name;
  els.detailSummary.textContent = routeSubtitle(route);
  els.detailWatchout.textContent = route.watchout;
  els.detailMapsLink.href = googleMapsUrl(route);

  fillChips(els.detailMetrics, [`${route.distanceMiles.toFixed(2)} mi`, ...route.tags]);
  fillList(els.detailWaypoints, route.waypoints.map((point) => point.name));
  fillList(els.detailCues, route.cues);

  els.detailSources.replaceChildren();
  route.source.forEach((source) => {
    const chip = document.createElement("span");
    chip.className = "source-pill";
    chip.textContent = source;
    els.detailSources.append(chip);
  });

  [...els.routeGrid.querySelectorAll(".route-card")].forEach((card) => {
    card.setAttribute("aria-current", card.dataset.routeId === route.id ? "true" : "false");
  });

  if (scrollToDetail) {
    document.querySelector(".detail-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function render() {
  sortRoutes();
  selectedRouteId = selectedRouteId && routes.some((route) => route.id === selectedRouteId)
    ? selectedRouteId
    : rankedRoutes[0].id;
  els.routeCount.textContent = routes.length;
  renderCards();
  selectRoute(selectedRouteId, false);
}

async function copySelectedRoute() {
  const route = routes.find((item) => item.id === selectedRouteId);
  if (!route) return;

  const text = [
    route.name,
    `${route.distanceMiles.toFixed(2)} mi loop from Tower 31`,
    "",
    "Waypoints:",
    ...route.waypoints.map((point) => `- ${point.name}`),
    "",
    googleMapsUrl(route)
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
    els.copyButton.textContent = "Copied";
  } catch {
    els.copyButton.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    els.copyButton.textContent = "Copy route";
  }, 1400);
}

function initMap() {
  map = L.map(els.map, {
    zoomControl: true,
    scrollWheelZoom: false
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  routeLayer = L.layerGroup().addTo(map);
  markerLayer = L.layerGroup().addTo(map);
}

async function loadRoutes() {
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error(`Route data failed: ${response.status}`);
  }
  const data = await response.json();
  routes = data.map((route) => ({
    ...route,
    coordinates: route.encodedShapes.flatMap((shape, index) => {
      const decoded = decodePolyline(shape);
      return index === 0 ? decoded : decoded.slice(1);
    })
  }));
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {
      // The app still works if offline caching is unavailable.
    });
  }
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  els.installButton.hidden = false;
});

els.installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  els.installButton.hidden = true;
});

els.timeSelect.addEventListener("change", () => {
  selectedRouteId = null;
  render();
});
els.sortSelect.addEventListener("change", () => {
  selectedRouteId = null;
  render();
});
els.copyButton.addEventListener("click", copySelectedRoute);

async function start() {
  try {
    initMap();
    await loadRoutes();
    render();
    registerServiceWorker();
    window.setTimeout(() => map.invalidateSize(), 250);
  } catch (error) {
    els.selectedTitle.textContent = "Route data failed";
    els.selectedMeta.textContent = error.message;
  }
}

start();
