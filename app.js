const HOME = "9 W 31st St, New York, NY";

const routes = [
  {
    id: "hudson-north",
    name: "Hudson North Out-and-Back",
    distance: "6.2 mi",
    bestFor: ["morning", "sunset"],
    summary:
      "The default recommendation: get to the Hudson quickly, then run mostly protected waterfront mileage north toward Pier 97 and back.",
    steps: [
      "Start at 9 W 31st St.",
      "Go west using W 30th/W 31st toward 10th Ave, avoiding 34th St and the Penn Station frontage.",
      "Enter Hudson River Park near W 30th St.",
      "Run north on the Hudson River Greenway past Chelsea Piers, Pier 76, and the Intrepid area.",
      "Turn around near Pier 97 / W 57th St.",
      "Return the same way and use the same quiet gateway back east."
    ],
    metrics: {
      traffic: 9,
      comfort: 8,
      lighting: 8,
      scenic: 8,
      crossings: 8
    },
    labels: ["6.2 mi", "Least stops", "Waterfront", "Reliable"],
    why: [
      "Most of the workout happens away from car traffic once you reach the Greenway.",
      "The northbound section has steady runner, cyclist, and park activity at morning and sunset.",
      "The W 30th/W 31st gateway reduces exposure to the busiest Penn/34th St pedestrian crush."
    ],
    watchout:
      "First and last 0.8 mi still cross Midtown avenues. Treat W 30th/W 31st as the transfer segment, not the workout.",
    waypoints: [
      "W 30th St and 11th Ave, New York, NY",
      "Hudson River Greenway at Chelsea Piers, New York, NY",
      "Pier 97, New York, NY",
      "Hudson River Greenway at Chelsea Piers, New York, NY",
      "W 30th St and 11th Ave, New York, NY"
    ]
  },
  {
    id: "chelsea-sunset",
    name: "Chelsea Piers Sunset Loop",
    distance: "5.5 mi",
    bestFor: ["sunset"],
    summary:
      "A shorter waterfront run built for sunset: south along Hudson River Park to Pier 57 / Little Island, then back north before cutting home.",
    steps: [
      "Start at 9 W 31st St.",
      "Use W 30th/W 31st to reach Hudson River Park near W 30th St.",
      "Run south on the Hudson River Greenway past Chelsea Piers.",
      "Continue to Pier 57 / Little Island.",
      "Turn around before the Meatpacking crowd thickens.",
      "Return north on the Greenway and head back east from W 30th/W 31st."
    ],
    metrics: {
      traffic: 8,
      comfort: 8,
      lighting: 9,
      scenic: 10,
      crossings: 8
    },
    labels: ["5.5 mi", "Best sunset", "Scenic", "Lit"],
    why: [
      "It keeps the sunset portion on the river instead of boxed inside Midtown avenues.",
      "The piers add lighting and foot traffic without forcing you through Times Square or 34th St.",
      "The turnaround is early enough to avoid a long return through darker park stretches."
    ],
    watchout:
      "At peak sunset, the Little Island / Pier 57 area can get crowded. Turn around before the crowd if pace matters.",
    waypoints: [
      "W 30th St and 11th Ave, New York, NY",
      "Chelsea Piers, New York, NY",
      "Pier 57, New York, NY",
      "Chelsea Piers, New York, NY",
      "W 30th St and 11th Ave, New York, NY"
    ]
  },
  {
    id: "high-line-bypass",
    name: "West Side Quiet Gateway",
    distance: "5.8 mi",
    bestFor: ["morning"],
    summary:
      "A morning-biased route that spends extra blocks getting west through quieter Chelsea streets before locking into Greenway mileage.",
    steps: [
      "Start at 9 W 31st St.",
      "Drop south toward W 28th/W 29th before moving west, instead of using 34th St.",
      "Reach 10th Ave, then continue to the Hudson River Greenway.",
      "Run north to the Intrepid / Pier 86 zone.",
      "Turn around and return on the Greenway.",
      "Come back east on W 30th/W 31st."
    ],
    metrics: {
      traffic: 8,
      comfort: 9,
      lighting: 7,
      scenic: 7,
      crossings: 7
    },
    labels: ["5.8 mi", "Morning", "Quieter start", "Lower friction"],
    why: [
      "It avoids making 34th St, Penn Station, or Port Authority part of the run.",
      "The opening blocks trade a little directness for lower pedestrian friction.",
      "It still gets most of the miles onto the Hudson River path."
    ],
    watchout:
      "The extra Chelsea jog adds turns. Use it when street comfort matters more than the cleanest GPS line.",
    waypoints: [
      "W 28th St and Broadway, New York, NY",
      "W 28th St and 10th Ave, New York, NY",
      "Hudson River Greenway at W 30th St, New York, NY",
      "Pier 86, New York, NY",
      "Hudson River Greenway at W 30th St, New York, NY"
    ]
  },
  {
    id: "central-park-lower",
    name: "Central Park Lower Loop",
    distance: "6.7 mi",
    bestFor: ["morning"],
    summary:
      "Use this when you want park running over river running. It is better for early morning than sunset because the approach has more crossings.",
    steps: [
      "Start at 9 W 31st St.",
      "Run north on 5th Ave / Broadway-adjacent blocks toward Central Park South.",
      "Enter Central Park near Grand Army Plaza.",
      "Run the lower loop using the main park drive.",
      "Exit near Central Park South.",
      "Return south on the same straightforward corridor."
    ],
    metrics: {
      traffic: 6,
      comfort: 7,
      lighting: 7,
      scenic: 9,
      crossings: 5
    },
    labels: ["6.7 mi", "Park loop", "More lights", "Morning only"],
    why: [
      "Central Park gives high-quality running once you arrive.",
      "The route has more avenue crossings than Hudson options, so it ranks lower for least traffic.",
      "It is useful when wind on the Hudson is bad or you want shade."
    ],
    watchout:
      "The Midtown approach is the cost. If least traffic is the priority, choose a Hudson route first.",
    waypoints: [
      "Grand Army Plaza, New York, NY",
      "Central Park Lower Loop, New York, NY",
      "Grand Army Plaza, New York, NY"
    ]
  }
];

const weights = {
  balanced: { traffic: 1.1, comfort: 1.25, lighting: 1, scenic: 0.9, crossings: 1 },
  traffic: { traffic: 1.8, comfort: 1.05, lighting: 0.7, scenic: 0.5, crossings: 1.45 },
  comfort: { traffic: 1, comfort: 1.85, lighting: 1.05, scenic: 0.55, crossings: 0.8 },
  scenic: { traffic: 0.8, comfort: 0.8, lighting: 1, scenic: 1.8, crossings: 0.7 }
};

const timeModifiers = {
  morning: { traffic: 1.1, comfort: 1.25, lighting: 0.75, scenic: 0.85, crossings: 1.05 },
  sunset: { traffic: 0.95, comfort: 1.05, lighting: 1.45, scenic: 1.25, crossings: 0.95 }
};

const els = {
  timeSelect: document.querySelector("#timeSelect"),
  prioritySelect: document.querySelector("#prioritySelect"),
  routes: document.querySelector("#routes"),
  routeCount: document.querySelector("#routeCount"),
  timeBadge: document.querySelector("#timeBadge"),
  title: document.querySelector("#recommendationTitle"),
  reason: document.querySelector("#recommendationReason"),
  template: document.querySelector("#routeTemplate"),
  installButton: document.querySelector("#installButton")
};

let deferredInstallPrompt = null;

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
  const timeFit = route.bestFor.includes(timeMode) ? 8 : -7;

  const raw = Object.entries(route.metrics).reduce((sum, [metric, value]) => {
    return sum + value * priorityWeights[metric] * modifier[metric];
  }, timeFit);

  return Math.round(Math.min(99, Math.max(1, raw * 1.55)));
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

function metricClass(label) {
  if (label.includes("sunset") || label.includes("Scenic")) return "gold";
  if (label.includes("Waterfront") || label.includes("Lit")) return "blue";
  return "";
}

function recommendationReason(route, timeMode, priority) {
  const timePhrase = timeMode === "sunset" ? "sunset" : "morning";
  const priorityPhrase = {
    balanced: "overall fit",
    traffic: "least traffic",
    comfort: "street comfort",
    scenic: "scenery"
  }[priority];

  return `${route.distance}. Best ${timePhrase} pick for ${priorityPhrase}: ${route.why[0]}`;
}

function renderRoutes() {
  const timeMode = getActiveTimeMode();
  const priority = els.prioritySelect.value;
  const ranked = routes
    .map((route) => ({ ...route, score: scoreRoute(route, timeMode, priority) }))
    .sort((a, b) => b.score - a.score);

  els.routes.replaceChildren();
  els.routeCount.textContent = `${ranked.length} options`;
  els.timeBadge.textContent = els.timeSelect.value === "auto" ? `Auto: ${timeMode}` : timeMode;
  els.title.textContent = ranked[0].name;
  els.reason.textContent = recommendationReason(ranked[0], timeMode, priority);

  ranked.forEach((route, index) => {
    const node = els.template.content.firstElementChild.cloneNode(true);
    node.querySelector(".route-rank").textContent = `#${index + 1} recommendation`;
    node.querySelector("h3").textContent = route.name;
    node.querySelector(".score-value").textContent = route.score;
    node.querySelector(".route-summary").textContent = route.summary;
    node.querySelector(".watchout").textContent = route.watchout;

    const metrics = node.querySelector(".metrics");
    route.labels.forEach((label) => {
      const chip = document.createElement("span");
      chip.className = `metric ${metricClass(label)}`.trim();
      chip.textContent = label;
      metrics.append(chip);
    });

    const whyList = node.querySelector(".why-list");
    route.why.forEach((item, whyIndex) => {
      const row = document.createElement("div");
      row.className = "why-item";
      const indexBadge = document.createElement("span");
      const copy = document.createElement("p");
      indexBadge.textContent = whyIndex + 1;
      copy.textContent = item;
      row.append(indexBadge, copy);
      whyList.append(row);
    });

    const steps = node.querySelector(".steps");
    route.steps.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      steps.append(li);
    });

    node.querySelector(".maps-link").href = googleMapsUrl(route);
    node.querySelector(".copy-button").addEventListener("click", async () => {
      const text = `${route.name}\n${route.distance}\n\n${route.steps.join("\n")}`;
      const button = node.querySelector(".copy-button");
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Copy failed";
      }
      window.setTimeout(() => {
        button.textContent = "Copy steps";
      }, 1400);
    });

    els.routes.append(node);
  });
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

els.timeSelect.addEventListener("change", renderRoutes);
els.prioritySelect.addEventListener("change", renderRoutes);

renderRoutes();
registerServiceWorker();
