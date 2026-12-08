/* =====================================================
   app.js
   Connects the page to the engine: reads the forms,
   shows the results, saves the player's settings on
   their device, builds a shareable link (without weight
   or height), and handles sharing, copying and printing.
   ===================================================== */

function byId(id) {
  return document.getElementById(id);
}

const welcomeView = byId("view-welcome");
const formView = byId("view-form");
const testView = byId("view-test");
const resultsView = byId("view-results");
const form = byId("player-form");
const formError = byId("form-error");
const testForm = byId("test-form");
const testError = byId("test-error");
const summaryBox = byId("player-summary");
const startBtn = byId("start-btn");
const backBtn = byId("back-btn");
const testBackBtn = byId("test-back-btn");
const editBtn = byId("edit-btn");
const resumeBtn = byId("resume-btn");
const shareBtn = byId("share-btn");
const copyBtn = byId("copy-btn");
const printBtn = byId("print-btn");
const shareStatus = byId("share-status");
const whatsappLink = byId("whatsapp-link");
const linkNote = byId("link-note");

const tabButtons = document.querySelectorAll("#view-results .tab");
const tabPanels = document.querySelectorAll("#view-results .tab-panel");

const exercisePanel = byId("tab-exercise");
const dietPanel = byId("tab-diet");
const hydrationPanel = byId("tab-hydration");
const injuryPanel = byId("tab-injury");

// Settings kept on this device (includes weight and height, never shared)
const STORAGE_KEY = "footballer-optimization-state";

// The only values that go into a shareable link. No weight, no height, no test results.
const LINK_KEYS = ["age", "days", "position", "climate", "food", "level"];
const FORM_KEYS = ["age", "weight", "height", "days", "position", "climate", "food"];

const CLIMATE_ORDER = ["cool", "warm", "hot"];
const CLIMATE_LABELS = { cool: "Cool", warm: "Warm", hot: "Hot and humid" };
const FOOD_ORDER = ["everything", "eggs", "vegetarian"];
const FOOD_LABELS = { everything: "Meat, fish and eggs", eggs: "Vegetarian with eggs", vegetarian: "Vegetarian" };

let currentPlan = null;
let currentState = null;
let currentShare = null;

/* ---------- HELPERS ---------- */
// Creates an element with optional class and text.
// Uses textContent (not innerHTML), which is safer.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function addHeading(parent, text) {
  parent.appendChild(el("h3", "section-heading", text));
}

function addList(parent, items) {
  const list = el("ul", "plain-list");
  items.forEach(function (text) {
    list.appendChild(el("li", null, text));
  });
  parent.appendChild(list);
}

function addSource(parent, text) {
  parent.appendChild(el("p", "source-line", "Based on: " + text));
}

function daysText(count) {
  return count + (count === 1 ? " day" : " days");
}

// Moves to the next item in a list, wrapping back to the start
function nextInList(list, current) {
  const i = list.indexOf(current);
  return list[(i + 1) % list.length];
}

/* ---------- SCREENS AND TABS ---------- */
// Shows one main screen. Pass "none" to hide them all (used when Learn opens).
function showScreen(name) {
  welcomeView.classList.toggle("hidden", name !== "welcome");
  formView.classList.toggle("hidden", name !== "form");
  testView.classList.toggle("hidden", name !== "test");
  resultsView.classList.toggle("hidden", name !== "results");
}

// Shows one tab and hides the others
function showTab(name) {
  tabButtons.forEach(function (btn) {
    const isActive = btn.dataset.tab === name;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  tabPanels.forEach(function (panel) {
    const isMatch = panel.id === "tab-" + name;
    panel.classList.toggle("hidden", !isMatch);
  });
}

tabButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    showTab(btn.dataset.tab);
  });
});

/* ---------- RENDER: EXERCISE TAB (four weeks) ---------- */
function renderExercisePlan(plan) {
  currentPlan = plan;
  showWeek(0);
}

// Draws one week of the plan, with buttons to jump between weeks
function showWeek(weekIndex) {
  const plan = currentPlan;
  const week = plan.weeks[weekIndex];

  exercisePanel.textContent = "";

  addHeading(exercisePanel, "Your level: " + plan.levelLabel);
  exercisePanel.appendChild(el("p", "plan-intro", plan.levelNote));

  if (plan.ratings) {
    const ratingList = el("ul", "plain-list");
    plan.ratings.forEach(function (r) {
      ratingList.appendChild(el("li", null, r.test + ": " + r.result + " (" + r.rating + ")"));
    });
    exercisePanel.appendChild(ratingList);
  }

  const weekTabs = el("div", "week-tabs");
  plan.weeks.forEach(function (w, i) {
    const btn = el("button", "week-tab", "Week " + w.week);
    btn.type = "button";
    btn.classList.toggle("active", i === weekIndex);
    btn.addEventListener("click", function () {
      showWeek(i);
    });
    weekTabs.appendChild(btn);
  });
  exercisePanel.appendChild(weekTabs);

  exercisePanel.appendChild(el("h3", "section-heading", "Week " + week.week + ": " + week.name));
  exercisePanel.appendChild(el("p", "plan-intro", week.note));

  let intro = "This week has " + daysText(plan.daysPerWeek) + ". Rest on the other days.";
  if (plan.daysPerWeek === 7) {
    intro = "This week covers all 7 days. The recovery days are light, so do not skip them.";
  }
  exercisePanel.appendChild(el("p", "plan-intro", intro));

  week.days.forEach(function (day) {
    const block = el("div", "day-block");
    block.appendChild(el("h3", "day-title", day.day + ": " + day.title));
    block.appendChild(el("p", "day-focus", day.focus));

    if (day.sets) {
      block.appendChild(el("p", "day-sets", day.sets + ". " + day.ageNote));
    }

    const list = el("ul", "exercise-list");
    day.exercises.forEach(function (ex) {
      const item = el("li");
      item.appendChild(el("strong", null, ex.name));
      item.appendChild(document.createTextNode(" - " + ex.detail));
      list.appendChild(item);
    });
    block.appendChild(list);

    exercisePanel.appendChild(block);
  });

  addSource(exercisePanel, plan.source);
  exercisePanel.scrollTop = 0;
}

/* ---------- RENDER: DIET TAB ---------- */
function renderDiet(diet) {
  dietPanel.textContent = "";

  dietPanel.appendChild(el("p", "lead", diet.focus));

  if (diet.bmiNote) {
    dietPanel.appendChild(el("p", "day-sets", diet.bmiNote));
  }

  addHeading(dietPanel, "What to eat and when");
  const mealList = el("ul", "plain-list");
  diet.meals.forEach(function (meal) {
    const item = el("li");
    item.appendChild(el("strong", null, meal.when + ": "));
    item.appendChild(document.createTextNode(meal.ideas));
    mealList.appendChild(item);
  });
  dietPanel.appendChild(mealList);

  addHeading(dietPanel, "Good habits");
  addList(dietPanel, diet.tips);

  addSource(dietPanel, diet.source);
}

/* ---------- RENDER: HYDRATION TAB ---------- */
function renderHydration(h) {
  hydrationPanel.textContent = "";

  hydrationPanel.appendChild(el("p", "big-amount", "About " + h.amountMl + " ml every " + h.everyMinutes + " minutes"));
  hydrationPanel.appendChild(el(
    "p", "amount-detail",
    "while training or playing, based on your weight and climate. Drink more if you are very thirsty."
  ));

  hydrationPanel.appendChild(el("p", "lead", h.positionNote));

  addHeading(hydrationPanel, "Check your own sweat loss");
  hydrationPanel.appendChild(el("p", "lead", h.weighTip));

  addHeading(hydrationPanel, "Good habits");
  addList(hydrationPanel, h.general.concat([h.climateNote]));

  addSource(hydrationPanel, h.source);
}

/* ---------- RENDER: INJURY PREVENTION TAB ---------- */
function renderInjury(inj) {
  injuryPanel.textContent = "";

  injuryPanel.appendChild(el("p", "lead", inj.evidence));
  injuryPanel.appendChild(el("p", "day-sets", inj.schedule));

  addHeading(injuryPanel, "Common injury risks for your position");
  addList(injuryPanel, inj.risks);

  addHeading(injuryPanel, "Your warm-up");
  inj.parts.forEach(function (part) {
    injuryPanel.appendChild(el("h4", "part-title", part.title));
    addList(injuryPanel, part.exercises);
  });

  addHeading(injuryPanel, "Good habits");
  addList(injuryPanel, inj.prevention);

  addSource(injuryPanel, inj.source);
}

/* ---------- SAVING AND READING SETTINGS ---------- */
function readFormValues() {
  const values = {};
  FORM_KEYS.forEach(function (key) {
    values[key] = byId(key).value;
  });
  return values;
}

// Puts saved values into the form. Empty values are skipped.
function writeFormValues(values) {
  FORM_KEYS.forEach(function (key) {
    if (values[key] !== undefined && values[key] !== null && values[key] !== "") {
      byId(key).value = values[key];
    }
  });
}

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Storage blocked or full: the tool still works, it just will not remember.
  }
}

// Reads only the link settings from the address bar
function readLinkValues() {
  const params = new URLSearchParams(window.location.search);
  const values = {};
  LINK_KEYS.forEach(function (key) {
    if (params.has(key)) values[key] = params.get(key);
  });
  return values;
}

// The address without the "?settings" part
function baseLink() {
  return window.location.href.split("?")[0];
}

function buildLinkParams(state) {
  const params = new URLSearchParams();
  LINK_KEYS.forEach(function (key) {
    if (state[key]) params.set(key, state[key]);
  });
  return params.toString();
}

// Saves everything on this device and keeps the address bar in step
function persist(state) {
  saveState(state);
  try {
    window.history.replaceState(null, "", "?" + buildLinkParams(state));
  } catch (e) {
    // Some browsers do not allow this on local files. Not a problem.
  }
}

/* ---------- CONTEXT BAR ---------- */
function updateContextBar(state, plan) {
  byId("pill-position").textContent = plan.positionLabel;
  byId("pill-age").textContent = "Age " + Number(state.age);
  byId("pill-days").textContent = daysText(plan.daysPerWeek) + " a week";
  byId("pill-level").textContent = plan.levelLabel;
  byId("pill-climate").textContent = "Climate: " + CLIMATE_LABELS[state.climate];
  byId("pill-food").textContent = "Food: " + FOOD_LABELS[state.food];
}

// Rebuilds the parts that depend on climate or food, without a new fitness check
function refreshAfterChange() {
  const hydration = buildHydration(currentState.position, currentState.weight, currentState.climate);
  const diet = buildDiet(currentState.position, currentState.weight, currentState.height, currentState.food);
  if (hydration) renderHydration(hydration);
  if (diet) renderDiet(diet);
  updateContextBar(currentState, currentPlan);
  byId("climate").value = currentState.climate;
  byId("food").value = currentState.food;
  persist(currentState);
}

byId("pill-climate").addEventListener("click", function () {
  if (!currentState || !currentPlan) return;
  currentState.climate = nextInList(CLIMATE_ORDER, currentState.climate);
  refreshAfterChange();
});

byId("pill-food").addEventListener("click", function () {
  if (!currentState || !currentPlan) return;
  currentState.food = nextInList(FOOD_ORDER, currentState.food);
  refreshAfterChange();
});

byId("pill-reset").addEventListener("click", function () {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    // Nothing to clear
  }
  try {
    window.history.replaceState(null, "", baseLink());
  } catch (e) {
    // Not allowed on this page, not a problem
  }
  form.reset();
  testForm.reset();
  currentState = null;
  currentPlan = null;
  currentShare = null;
  shareStatus.textContent = "";
  linkNote.textContent = "";
  resumeBtn.classList.add("hidden");
  showScreen("welcome");
});

/* ---------- RESULTS ---------- */
// Builds and shows the whole plan from one set of settings.
// Returns false if any setting is not valid.
function showResults(state) {
  state.climate = state.climate || "warm";
  state.food = state.food || "everything";

  const plan = buildWeeklyPlan(state.position, state.days, state.age, state.level);
  const diet = buildDiet(state.position, state.weight, state.height, state.food);
  const hydration = buildHydration(state.position, state.weight, state.climate);
  const injury = buildInjury(state.position);

  if (!plan || !diet || !hydration || !injury) return false;

  if (state.ratings) plan.ratings = state.ratings;

  currentState = state;
  currentPlan = plan;

  summaryBox.textContent =
    plan.positionLabel + " | Age " + Number(state.age) + " | " +
    Number(state.weight) + " kg | " + Number(state.height) + " cm";

  renderExercisePlan(plan);
  renderDiet(diet);
  renderHydration(hydration);
  renderInjury(injury);
  updateContextBar(state, plan);
  setShareData(state, plan);
  persist(state);

  showTab("exercise");
  showScreen("results");
  return true;
}

/* ---------- SHARING AND PRINTING ---------- */
// Only the plan name and the link go out. No weight, height or test results.
function setShareData(state, plan) {
  const url = baseLink() + "?" + buildLinkParams(state);
  const text = "My free " + plan.levelLabel.toLowerCase() + " training plan for " +
    plan.positionLabel.toLowerCase() + " on Footballer Optimization.";

  currentShare = { url: url, text: text };
  whatsappLink.href = "https://wa.me/?text=" + encodeURIComponent(text + " " + url);
}

shareBtn.addEventListener("click", function () {
  if (!currentShare) return;

  if (navigator.share) {
    navigator.share({
      title: "Footballer Optimization",
      text: currentShare.text,
      url: currentShare.url
    }).catch(function () {
      // The person cancelled the share sheet. Nothing to do.
    });
    return;
  }

  copyBtn.click();
});

copyBtn.addEventListener("click", function () {
  if (!currentShare) return;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(currentShare.url).then(function () {
      shareStatus.textContent = "Link copied. It shows your position and settings, but not your weight or height.";
    }).catch(function () {
      shareStatus.textContent = "Could not copy automatically. Copy the address from the address bar.";
    });
  } else {
    shareStatus.textContent = "Copy the address from the address bar.";
  }
});

printBtn.addEventListener("click", function () {
  window.print();
});

// Opens every tab's content on the printed page, then restores the tabs
window.addEventListener("beforeprint", function () {
  document.body.classList.add("print-all");
});

window.addEventListener("afterprint", function () {
  document.body.classList.remove("print-all");
});

/* ---------- WELCOME AND BACK BUTTONS ---------- */
startBtn.addEventListener("click", function () {
  showScreen("form");
  byId("age").focus();
});

backBtn.addEventListener("click", function () {
  showScreen("welcome");
});

testBackBtn.addEventListener("click", function () {
  showScreen("form");
});

resumeBtn.addEventListener("click", function () {
  const saved = loadSaved();
  if (!saved || !saved.weight) {
    showScreen("form");
    return;
  }
  writeFormValues(saved);
  if (!showResults(saved)) {
    showScreen("form");
  }
});

editBtn.addEventListener("click", function () {
  showScreen("form");
});

/* ---------- MILE TIME: TWO BOXES INTO ONE VALUE ---------- */
const mileMin = byId("mile-min");
const mileSec = byId("mile-sec");
const mileHidden = byId("mile");

// Joins the two boxes into "m:ss" for the engine, and shows the world record message
function updateMile() {
  const m = mileMin.value;
  const s = mileSec.value;

  mileSec.setCustomValidity("");

  if (m === "" || s === "") {
    mileHidden.value = "";
    return;
  }

  const secs = Number(s);
  mileHidden.value = m + ":" + (secs < 10 ? "0" : "") + secs;

  const total = Number(m) * 60 + secs;
  if (total < RECORDS.mileSec) {
    mileSec.setCustomValidity("Nobody can beat the mile world record of 3:42.");
  }
}

mileMin.addEventListener("input", updateMile);
mileSec.addEventListener("input", updateMile);

/* ---------- STEP 1: YOUR DETAILS ---------- */
// The browser checks the required fields first. If they pass, go to the fitness check.
form.addEventListener("submit", function (event) {
  event.preventDefault();
  formError.textContent = "";

  const saved = loadSaved() || {};
  currentState = Object.assign({}, saved, readFormValues());
  saveState(currentState);

  showScreen("test");
  mileMin.focus();
});

/* ---------- STEP 2: FITNESS CHECK, THEN THE PLAN ---------- */
testForm.addEventListener("submit", function (event) {
  event.preventDefault();
  testError.textContent = "";

  const state = Object.assign({}, loadSaved() || {}, readFormValues());

  if (!state.weight || !state.height) {
    testError.textContent = "Please go back and enter your weight and height first.";
    return;
  }

  const fitness = getFitnessLevel(
    state.age,
    byId("mile").value,
    byId("sprint").value,
    byId("burpees").value
  );

  if (!fitness) {
    testError.textContent = "Please check your fitness results. Mile time as minutes and seconds, like 8:30, and no faster than 3:42. Sprint between 9.58 and 25 seconds. Burpees a whole number from 0 to 50.";
    return;
  }

  state.level = fitness.level;
  state.ratings = fitness.ratings;

  if (!showResults(state)) {
    testError.textContent = "Something is not right with your details. Go back and check them.";
  }
});

/* ---------- ON LOAD: RESTORE SAVED AND SHARED SETTINGS ---------- */
// Settings on this device fill the whole form. A shared link fills in
// the settings it carries; the weight and height must be entered again.
function restoreOnLoad() {
  const saved = loadSaved();
  const fromLink = readLinkValues();
  const hasLink = Object.keys(fromLink).length > 0;

  if (saved) writeFormValues(saved);
  if (hasLink) writeFormValues(fromLink);

  if (saved && saved.level && saved.weight) {
    resumeBtn.classList.remove("hidden");
  }

  if (hasLink && (!saved || !saved.weight)) {
    linkNote.textContent = "Settings from a shared link are filled in. Enter your weight and height to continue.";
  }
}

restoreOnLoad();