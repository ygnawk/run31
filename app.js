const HOME = "9 W 31st St, New York, NY";

const routes = [
  {
    id: "hudson-pier97-loop",
    name: "Hudson Pier 97 Loop",
    distance: 6.4,
    area: "Hudson North",
    bestFor: ["morning", "sunset"],
    source: ["Official: Hudson River Park piers", "Official: NYC DOT greenways", "Adapted loop"],
    vibe: "Least-stops 10K feel",
    summary: "Greenway north, Hell's Kitchen return. Best default when you want low traffic and a clean rhythm.",
    metrics: { traffic: 9, comfort: 8, lighting: 8, scenic: 8, crossings: 8 },
    tags: ["Waterfront", "Low stops", "Reliable"],
    why: [
      "The workout core sits on the Hudson River Greenway instead of Midtown avenues.",
      "Pier 84, Pier 86, and Pier 97 give clear landmarks and steady activity.",
      "The return uses the west side grid instead of repeating the same waterfront line."
    ],
    watchout: "The first and last mile still cross avenues. Use W 30th/W 31st as the transfer segment.",
    steps: [
      "Start at 9 W 31st St.",
      "Go west to Hudson River Park near W 30th St.",
      "Run north on the Hudson River Greenway past Chelsea Piers, Pier 76, Pier 84, and Pier 86.",
      "Turn inland near Pier 97 / W 57th St.",
      "Return south on the west side grid, favoring 10th/9th Ave blocks over 8th Ave.",
      "Cut east near W 31st St and finish at home."
    ],
    waypoints: ["W 30th St and 11th Ave, New York, NY", "Pier 84, New York, NY", "Pier 97, New York, NY", "W 57th St and 10th Ave, New York, NY", "W 31st St and 9th Ave, New York, NY"],
    shape: [[46, 150], [38, 126], [42, 94], [45, 54], [58, 30], [122, 26], [170, 34], [174, 66], [158, 100], [128, 132], [84, 150], [46, 150]]
  },
  {
    id: "chelsea-little-island-loop",
    name: "Chelsea Little Island Loop",
    distance: 5.7,
    area: "Chelsea",
    bestFor: ["sunset"],
    source: ["Official: Hudson River Park piers", "Adapted loop"],
    vibe: "Best sunset",
    summary: "A scenic south-west loop through Chelsea Piers, Pier 57, Little Island, and Gansevoort edges.",
    metrics: { traffic: 8, comfort: 8, lighting: 9, scenic: 10, crossings: 8 },
    tags: ["Sunset", "Scenic", "Lit"],
    why: [
      "It puts the prettiest miles on the river during the best light.",
      "Pier 57 and Little Island add visual reward without committing to a long downtown run.",
      "The route loops back through Chelsea instead of doing a pure out-and-back."
    ],
    watchout: "Little Island and Pier 57 can crowd up at sunset. Choose this for vibe, not perfect pace.",
    steps: [
      "Start at 9 W 31st St.",
      "Go west to Hudson River Park near W 30th St.",
      "Run south past Chelsea Piers toward Pier 57 and Little Island.",
      "Continue to the Gansevoort edge if the path is moving well.",
      "Return north/east through Chelsea side streets.",
      "Finish back at 9 W 31st St."
    ],
    waypoints: ["W 30th St and 11th Ave, New York, NY", "Chelsea Piers, New York, NY", "Pier 57, New York, NY", "Gansevoort Peninsula, New York, NY", "W 23rd St and 9th Ave, New York, NY"],
    shape: [[48, 148], [38, 126], [42, 92], [50, 58], [78, 46], [118, 56], [142, 88], [134, 122], [96, 146], [48, 148]]
  },
  {
    id: "gansevoort-greenway-loop",
    name: "Gansevoort Greenway Loop",
    distance: 6.8,
    area: "West Village edge",
    bestFor: ["morning", "sunset"],
    source: ["Official: Hudson River Park piers", "Adapted loop"],
    vibe: "Longer scenic",
    summary: "A longer river-first loop down to Gansevoort Peninsula with a Chelsea return.",
    metrics: { traffic: 8, comfort: 8, lighting: 8, scenic: 9, crossings: 7 },
    tags: ["Waterfront", "Longer", "Views"],
    why: [
      "Gansevoort Peninsula adds a real destination and turns the route into a full loop.",
      "The river section limits traffic exposure for most of the distance.",
      "It gives more variety than the Pier 57 loop without pushing past 7 miles by much."
    ],
    watchout: "This is near the top of your 5-7 mile band. Skip it if you want a strict recovery day.",
    steps: [
      "Start at 9 W 31st St.",
      "Go west to Hudson River Park.",
      "Run south past Chelsea Piers, Pier 57, Little Island, and Gansevoort Peninsula.",
      "Turn east around W 13th/W 14th St.",
      "Return north through Chelsea side streets, staying west of Sixth Ave where practical.",
      "Finish at home."
    ],
    waypoints: ["W 30th St and 11th Ave, New York, NY", "Pier 57, New York, NY", "Gansevoort Peninsula, New York, NY", "W 14th St and 9th Ave, New York, NY", "W 25th St and 8th Ave, New York, NY"],
    shape: [[48, 150], [36, 126], [38, 82], [50, 34], [86, 24], [132, 42], [158, 82], [146, 126], [100, 154], [48, 150]]
  },
  {
    id: "pier45-village-loop",
    name: "Pier 45 Village Loop",
    distance: 6.9,
    area: "West Village",
    bestFor: ["sunset"],
    source: ["Official: Hudson River Park piers", "Adapted loop"],
    vibe: "Social waterfront",
    summary: "A lively river loop to Christopher Street Pier with a city return through the Village and Chelsea.",
    metrics: { traffic: 7, comfort: 7, lighting: 9, scenic: 10, crossings: 6 },
    tags: ["Social", "Sunset", "Crowded"],
    why: [
      "Pier 45 is one of the strongest sunset destinations on the west side.",
      "The loop has more character than a simple north-south greenway repeat.",
      "It works when you want people around and do not mind weaving."
    ],
    watchout: "Crowds rise sharply in warm weather. Not the best choice for least-traffic training.",
    steps: [
      "Start at 9 W 31st St.",
      "Reach Hudson River Park near W 30th St.",
      "Run south to Pier 45 / Christopher Street Pier.",
      "Turn east into the West Village.",
      "Return north through the Village and Chelsea, avoiding Times Square and 34th St.",
      "Finish at home."
    ],
    waypoints: ["W 30th St and 11th Ave, New York, NY", "Pier 57, New York, NY", "Pier 45, New York, NY", "W 10th St and Hudson St, New York, NY", "W 23rd St and 8th Ave, New York, NY"],
    shape: [[48, 150], [38, 120], [42, 76], [58, 28], [108, 24], [164, 50], [170, 92], [146, 132], [96, 154], [48, 150]]
  },
  {
    id: "pier84-hells-kitchen-loop",
    name: "Pier 84 Hell's Kitchen Loop",
    distance: 5.4,
    area: "Hudson Midtown",
    bestFor: ["morning", "sunset"],
    source: ["Official: Hudson River Park piers", "Adapted loop"],
    vibe: "Short reliable",
    summary: "A compact north-west loop to Pier 84 and the Intrepid area with a straightforward return.",
    metrics: { traffic: 8, comfort: 8, lighting: 8, scenic: 8, crossings: 8 },
    tags: ["5 mi", "Reliable", "Lit"],
    why: [
      "It gives you waterfront mileage without stretching the run.",
      "Pier 84 and the Intrepid zone are easy landmarks.",
      "It is the safest-feeling fallback when time is tight."
    ],
    watchout: "The route is less scenic than the longer Pier 97 version, but easier to fit into a day.",
    steps: [
      "Start at 9 W 31st St.",
      "Go west to Hudson River Park.",
      "Run north to Pier 84 and the Intrepid zone.",
      "Loop east near W 44th/W 46th St.",
      "Return south on the west side grid.",
      "Finish at home."
    ],
    waypoints: ["W 30th St and 11th Ave, New York, NY", "Pier 84, New York, NY", "Pier 86, New York, NY", "W 45th St and 10th Ave, New York, NY", "W 31st St and 9th Ave, New York, NY"],
    shape: [[48, 150], [38, 128], [42, 92], [52, 58], [96, 40], [138, 52], [146, 88], [124, 124], [84, 148], [48, 150]]
  },
  {
    id: "chelsea-waterside-loop",
    name: "Chelsea Waterside Loop",
    distance: 5.1,
    area: "Chelsea",
    bestFor: ["morning"],
    source: ["Official: Hudson River Park piers", "Official: NYC DOT greenways", "Adapted loop"],
    vibe: "Easy day",
    summary: "The short recovery loop: west to Chelsea Waterside, small river segment, and back through quieter Chelsea blocks.",
    metrics: { traffic: 8, comfort: 9, lighting: 7, scenic: 7, crossings: 8 },
    tags: ["Recovery", "Low friction", "Morning"],
    why: [
      "It avoids overcommitting distance while still getting you out of Midtown.",
      "Chelsea Waterside gives a clean west-side anchor close to home.",
      "The route is simple enough for low-decision mornings."
    ],
    watchout: "Not the most scenic. Use it when you want consistency and low friction.",
    steps: [
      "Start at 9 W 31st St.",
      "Jog southwest through Chelsea toward Chelsea Waterside Park.",
      "Touch Hudson River Park near W 23rd/W 24th St.",
      "Run a short northbound greenway segment.",
      "Return through W 28th/W 29th side streets.",
      "Finish at home."
    ],
    waypoints: ["W 28th St and 8th Ave, New York, NY", "Chelsea Waterside Park, New York, NY", "Hudson River Greenway at W 30th St, New York, NY", "W 29th St and 9th Ave, New York, NY"],
    shape: [[50, 150], [72, 126], [100, 92], [86, 56], [52, 54], [34, 86], [38, 126], [50, 150]]
  },
  {
    id: "central-park-lower-loop",
    name: "Central Park Lower Loop",
    distance: 6.7,
    area: "Central Park South",
    bestFor: ["morning"],
    source: ["Official: Central Park running guide", "Adapted loop"],
    vibe: "Park classic",
    summary: "A morning park loop using the lower park drive. Better when you want shade and park energy over river rhythm.",
    metrics: { traffic: 6, comfort: 7, lighting: 7, scenic: 9, crossings: 5 },
    tags: ["Park", "Morning", "More crossings"],
    why: [
      "Central Park gives high-quality running once you reach it.",
      "The lower loop is a known runner pattern and feels distinct from the waterfront set.",
      "It is useful when the Hudson is windy or exposed."
    ],
    watchout: "The Midtown approach adds crossings. It loses to Hudson options when least traffic is the priority.",
    steps: [
      "Start at 9 W 31st St.",
      "Run north toward Central Park South using the cleanest available avenue blocks.",
      "Enter near Grand Army Plaza / 59th St.",
      "Run the lower park drive loop.",
      "Exit near Central Park South.",
      "Return south to 9 W 31st St."
    ],
    waypoints: ["Grand Army Plaza, New York, NY", "Central Park Lower Loop, New York, NY", "Columbus Circle, New York, NY", "W 42nd St and 6th Ave, New York, NY"],
    shape: [[90, 156], [94, 122], [82, 86], [94, 42], [140, 24], [176, 50], [170, 100], [144, 142], [90, 156]]
  },
  {
    id: "reservoir-touch-loop",
    name: "Reservoir Touch Loop",
    distance: 7.2,
    area: "Central Park",
    bestFor: ["morning"],
    source: ["Official: Central Park running guide", "Adapted loop", "Stretch route"],
    vibe: "Soft-surface add-on",
    summary: "A stretch option that touches the Reservoir running track before returning home.",
    metrics: { traffic: 5, comfort: 7, lighting: 6, scenic: 10, crossings: 4 },
    tags: ["Stretch", "Reservoir", "Soft surface"],
    why: [
      "The Reservoir track is a verified 1.58-mile running destination.",
      "It adds a softer-surface option to the route library.",
      "It is the best fit when you want a more serious morning run."
    ],
    watchout: "This exceeds the preferred 5-7 mile band. Do it only when you want the extra mileage.",
    steps: [
      "Start at 9 W 31st St.",
      "Run north to Central Park South.",
      "Continue inside the park toward the Reservoir.",
      "Run a partial or full Reservoir touch depending on distance.",
      "Return south through the park and Midtown.",
      "Finish at home."
    ],
    waypoints: ["Grand Army Plaza, New York, NY", "Jacqueline Kennedy Onassis Reservoir, New York, NY", "Central Park Lower Loop, New York, NY", "Grand Army Plaza, New York, NY"],
    shape: [[88, 158], [94, 122], [82, 84], [96, 40], [134, 24], [172, 32], [184, 68], [156, 96], [178, 130], [132, 158], [88, 158]]
  },
  {
    id: "bryant-east-river-loop",
    name: "Bryant East River Loop",
    distance: 6.1,
    area: "East Side",
    bestFor: ["morning"],
    source: ["Official: NYC DOT bike map", "Adapted loop", "Caution"],
    vibe: "Urban variety",
    summary: "A city loop toward Bryant Park and the East River edge. Use when you want variety, not least traffic.",
    metrics: { traffic: 4, comfort: 5, lighting: 8, scenic: 6, crossings: 4 },
    tags: ["Urban", "Caution", "Variety"],
    why: [
      "It adds an east-side option so the app is not only Hudson/Central Park.",
      "Morning is the only reasonable window because sidewalks and crossings are calmer.",
      "It is useful for exploration, not pace."
    ],
    watchout: "More signals, more delivery traffic, and less protected running surface. It should rank low for least traffic.",
    steps: [
      "Start at 9 W 31st St.",
      "Run north/east toward Bryant Park.",
      "Continue toward the East River edge where the route is practical.",
      "Loop south through Kips Bay/Murray Hill streets.",
      "Return west toward Madison Square / NoMad.",
      "Finish at home."
    ],
    waypoints: ["Bryant Park, New York, NY", "E 42nd St and 1st Ave, New York, NY", "East 34th Street Ferry Terminal, New York, NY", "Madison Square Park, New York, NY"],
    shape: [[48, 148], [76, 112], [112, 82], [158, 64], [188, 94], [164, 132], [112, 154], [48, 148]]
  },
  {
    id: "high-line-shadow-loop",
    name: "High Line Shadow Loop",
    distance: 5.6,
    area: "Chelsea",
    bestFor: ["morning"],
    source: ["Official: NYC DOT bike map", "Adapted loop"],
    vibe: "Early only",
    summary: "A Chelsea west-side loop that tracks the High Line corridor without depending on the High Line being runnable.",
    metrics: { traffic: 7, comfort: 8, lighting: 7, scenic: 7, crossings: 7 },
    tags: ["Early", "Chelsea", "Avoid crowds"],
    why: [
      "It uses the High Line as an orientation spine but stays on streets and greenway segments.",
      "Early morning keeps crowd friction low.",
      "It gives a different Chelsea texture from the river-only loops."
    ],
    watchout: "Do not use the actual High Line for training pace once tourists arrive.",
    steps: [
      "Start at 9 W 31st St.",
      "Drop southwest through Chelsea toward the High Line corridor.",
      "Use side streets parallel to the High Line.",
      "Touch the Hudson River Park edge near Chelsea Piers.",
      "Return north/east through W 28th/W 29th blocks.",
      "Finish at home."
    ],
    waypoints: ["W 28th St and 10th Ave, New York, NY", "The High Line, New York, NY", "W 16th St and 10th Ave, New York, NY", "Chelsea Piers, New York, NY", "W 29th St and 9th Ave, New York, NY"],
    shape: [[50, 150], [66, 126], [92, 98], [122, 64], [116, 34], [78, 38], [42, 72], [36, 112], [50, 150]]
  },
  {
    id: "battery-stretch-loop",
    name: "Battery Stretch Loop",
    distance: 7.4,
    area: "Lower Manhattan",
    bestFor: ["morning"],
    source: ["Official: Hudson River Park piers", "Official: NYC DOT greenways", "Stretch route"],
    vibe: "Long waterfront",
    summary: "A long southbound greenway route toward Battery Park City. Keep it for bigger mornings.",
    metrics: { traffic: 7, comfort: 7, lighting: 7, scenic: 10, crossings: 6 },
    tags: ["Stretch", "Waterfront", "Long"],
    why: [
      "The Hudson River Park spine can carry you much farther south when you want more mileage.",
      "Battery Park City gives a strong destination feel.",
      "It expands the library beyond Midtown-length loops."
    ],
    watchout: "This is outside the core 5-7 mile request and can run crowded downtown. Use it as a stretch route.",
    steps: [
      "Start at 9 W 31st St.",
      "Reach Hudson River Park near W 30th St.",
      "Run south along the Greenway toward Battery Park City.",
      "Turn around/loop inland before the Battery if distance is running long.",
      "Return north through Tribeca/West Village/Chelsea connectors.",
      "Finish at home."
    ],
    waypoints: ["W 30th St and 11th Ave, New York, NY", "Pier 40, New York, NY", "Pier 25, New York, NY", "Battery Park City Esplanade, New York, NY", "W 14th St and 8th Ave, New York, NY"],
    shape: [[48, 152], [36, 118], [38, 74], [54, 30], [96, 18], [150, 30], [184, 70], [176, 118], [130, 150], [48, 152]]
  }
];

const weights = {
  balanced: { traffic: 1.05, comfort: 1.2, lighting: 1, scenic: 0.95, crossings: 1 },
  traffic: { traffic: 1.85, comfort: 1.05, lighting: 0.7, scenic: 0.45, crossings: 1.45 },
  comfort: { traffic: 1, comfort: 1.85, lighting: 1.05, scenic: 0.55, crossings: 0.75 },
  scenic: { traffic: 0.75, comfort: 0.8, lighting: 1, scenic: 1.85, crossings: 0.65 }
};

const timeModifiers = {
  morning: { traffic: 1.12, comfort: 1.22, lighting: 0.78, scenic: 0.9, crossings: 1.08 },
  sunset: { traffic: 0.9, comfort: 1.03, lighting: 1.45, scenic: 1.28, crossings: 0.92 }
};

const els = {
  timeSelect: document.querySelector("#timeSelect"),
  prioritySelect: document.querySelector("#prioritySelect"),
  routeGrid: document.querySelector("#routeGrid"),
  routeCount: document.querySelector("#routeCount"),
  timeBadge: document.querySelector("#timeBadge"),
  heroTitle: document.querySelector("#heroTitle"),
  heroReason: document.querySelector("#heroReason"),
  heroMap: document.querySelector("#heroMap"),
  heroDetailsButton: document.querySelector("#heroDetailsButton"),
  heroMapsLink: document.querySelector("#heroMapsLink"),
  detail: document.querySelector("#routeDetail"),
  detailMap: document.querySelector("#detailMap"),
  detailRank: document.querySelector("#detailRank"),
  detailTitle: document.querySelector("#detailTitle"),
  detailSummary: document.querySelector("#detailSummary"),
  detailMetrics: document.querySelector("#detailMetrics"),
  detailWhy: document.querySelector("#detailWhy"),
  detailWatchout: document.querySelector("#detailWatchout"),
  detailSources: document.querySelector("#detailSources"),
  detailSteps: document.querySelector("#detailSteps"),
  detailMapsLink: document.querySelector("#detailMapsLink"),
  copyButton: document.querySelector("#copyButton"),
  resetButton: document.querySelector("#resetButton"),
  template: document.querySelector("#routeTileTemplate"),
  installButton: document.querySelector("#installButton")
};

let deferredInstallPrompt = null;
let rankedRoutes = [];
let selectedRouteId = null;

function getAutoTimeMode() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return "morning";
  if (hour >= 16 && hour < 21) return "sunset";
  return "morning";
}

function getActiveTimeMode() {
  return els.timeSelect.value === "auto" ? getAutoTimeMode() : els.timeSelect.value;
}

function scoreRoute(route, timeMode, priority) {
  const priorityWeights = weights[priority];
  const modifier = timeModifiers[timeMode];
  const timeFit = route.bestFor.includes(timeMode) ? 8 : -6;
  const distancePenalty = route.distance > 7 ? (route.distance - 7) * 8 : 0;
  const raw = Object.entries(route.metrics).reduce((sum, [metric, value]) => {
    return sum + value * priorityWeights[metric] * modifier[metric];
  }, timeFit - distancePenalty);

  return Math.round(Math.min(99, Math.max(1, raw * 1.5)));
}

function googleMapsUrl(route) {
  const params = new URLSearchParams({
    api: "1",
    origin: HOME,
    destination: HOME,
    travelmode: "walking",
    waypoints: route.waypoints.join("|")
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function tagClass(text) {
  if (["Sunset", "Scenic", "Views", "Reservoir"].some((item) => text.includes(item))) return "gold";
  if (["Waterfront", "Lit", "Reliable"].some((item) => text.includes(item))) return "blue";
  if (["Caution", "Crowded", "Stretch"].some((item) => text.includes(item))) return "clay";
  return "";
}

function loopSvg(route, compact = false) {
  const points = route.shape.map(([x, y]) => `${x},${y}`).join(" ");
  const stroke = compact ? 9 : 10;
  return `
    <svg class="loop-map" viewBox="0 0 220 180" role="img" aria-label="${route.name} preview">
      <rect class="map-river" x="174" y="0" width="46" height="180"></rect>
      <rect class="map-park" x="74" y="18" width="56" height="94" rx="22"></rect>
      <path class="map-grid" d="M24 38H162M24 70H162M24 102H162M24 134H162M58 20V160M96 20V160M134 20V160"></path>
      <polyline class="map-route" points="${points}" stroke-width="${stroke}"></polyline>
      <circle class="map-home" cx="${route.shape[0][0]}" cy="${route.shape[0][1]}" r="8"></circle>
      ${compact ? "" : '<text class="map-label" x="18" y="168">Home</text><text class="map-label" x="178" y="92">River</text>'}
    </svg>`;
}

function routeReason(route, timeMode, priority) {
  const time = timeMode === "sunset" ? "sunset" : "morning";
  const priorityLabel = {
    balanced: "overall fit",
    traffic: "least traffic",
    comfort: "street comfort",
    scenic: "scenery"
  }[priority];
  return `${route.distance.toFixed(1)} mi loop. Best ${time} pick for ${priorityLabel}: ${route.why[0]}`;
}

function rankRoutes() {
  const timeMode = getActiveTimeMode();
  const priority = els.prioritySelect.value;
  rankedRoutes = routes
    .map((route) => ({ ...route, score: scoreRoute(route, timeMode, priority) }))
    .sort((a, b) => b.score - a.score);
}

function renderGallery() {
  els.routeGrid.replaceChildren();
  rankedRoutes.forEach((route) => {
    const node = els.template.content.firstElementChild.cloneNode(true);
    node.dataset.routeId = route.id;
    node.setAttribute("aria-current", route.id === selectedRouteId ? "true" : "false");
    node.querySelector(".tile-map").innerHTML = loopSvg(route, true);
    node.querySelector(".tile-distance").textContent = `${route.distance.toFixed(1)} mi`;
    node.querySelector(".tile-score").textContent = `${route.score} fit`;
    node.querySelector(".tile-name").textContent = route.name;
    node.querySelector(".tile-summary").textContent = route.summary;

    const tags = node.querySelector(".tile-tags");
    [route.vibe, ...route.tags.slice(0, 2)].forEach((tag) => {
      const chip = document.createElement("span");
      chip.className = `tag ${tagClass(tag)}`.trim();
      chip.textContent = tag;
      tags.append(chip);
    });

    node.addEventListener("click", () => selectRoute(route.id, true));
    els.routeGrid.append(node);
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

function renderDetail(route) {
  const rank = rankedRoutes.findIndex((item) => item.id === route.id) + 1;
  els.detailMap.innerHTML = loopSvg(route, false);
  els.detailRank.textContent = `#${rank} loop`;
  els.detailTitle.textContent = route.name;
  els.detailSummary.textContent = route.summary;
  els.detailWatchout.textContent = route.watchout;
  els.detailMapsLink.href = googleMapsUrl(route);

  els.detailMetrics.replaceChildren();
  [`${route.distance.toFixed(1)} mi`, "Loop", route.area, ...route.tags].forEach((metric) => {
    const chip = document.createElement("span");
    chip.className = `metric ${tagClass(metric)}`.trim();
    chip.textContent = metric;
    els.detailMetrics.append(chip);
  });

  els.detailSources.replaceChildren();
  route.source.forEach((source) => {
    const chip = document.createElement("span");
    chip.className = "source-pill";
    chip.textContent = source;
    els.detailSources.append(chip);
  });

  fillList(els.detailWhy, route.why);
  fillList(els.detailSteps, route.steps);
}

function selectRoute(routeId, scrollToDetail = false) {
  selectedRouteId = routeId;
  const route = rankedRoutes.find((item) => item.id === routeId) || rankedRoutes[0];
  renderDetail(route);
  [...els.routeGrid.querySelectorAll(".route-tile")].forEach((tile) => {
    tile.setAttribute("aria-current", tile.dataset.routeId === route.id ? "true" : "false");
  });
  if (scrollToDetail) {
    els.detail.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function render() {
  const timeMode = getActiveTimeMode();
  const priority = els.prioritySelect.value;
  rankRoutes();
  const best = rankedRoutes[0];
  selectedRouteId = selectedRouteId && rankedRoutes.some((route) => route.id === selectedRouteId)
    ? selectedRouteId
    : best.id;

  els.routeCount.textContent = rankedRoutes.length;
  els.timeBadge.textContent = els.timeSelect.value === "auto" ? `Auto: ${timeMode}` : timeMode;
  els.heroTitle.textContent = best.name;
  els.heroReason.textContent = routeReason(best, timeMode, priority);
  els.heroMap.innerHTML = loopSvg(best, false);
  els.heroMapsLink.href = googleMapsUrl(best);
  els.heroDetailsButton.onclick = () => selectRoute(best.id, true);

  renderGallery();
  selectRoute(selectedRouteId, false);
}

async function copySelectedRoute() {
  const route = rankedRoutes.find((item) => item.id === selectedRouteId);
  if (!route) return;
  const text = `${route.name}\n${route.distance.toFixed(1)} mi loop from ${HOME}\n\n${route.steps.join("\n")}`;
  try {
    await navigator.clipboard.writeText(text);
    els.copyButton.textContent = "Copied";
  } catch {
    els.copyButton.textContent = "Copy failed";
  }
  window.setTimeout(() => {
    els.copyButton.textContent = "Copy loop";
  }, 1400);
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
els.prioritySelect.addEventListener("change", () => {
  selectedRouteId = null;
  render();
});
els.resetButton.addEventListener("click", () => selectRoute(rankedRoutes[0].id, true));
els.copyButton.addEventListener("click", copySelectedRoute);

render();
registerServiceWorker();
