/* =====================================================
   engine.js
   The logic: takes a player's details and picks the
   right advice from data.js and levels.js. Does not
   touch the page.
   ===================================================== */

// True only if the object really has this key (stops odd values like "constructor")
function has(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

/* ---------- 0. INTERMEDIATE STRENGTH WITH SETS AND REPS ---------- */
// data.js has form cues for strength only. These are the intermediate
// versions with sets and reps, used in place of the data.js exercises.
const STRENGTH_REPS = {
  "full-back": [
    { name: "Squats", detail: "3 sets of 10 slow reps. Keep your chest up and knees in line with your toes." },
    { name: "Walking lunges", detail: "3 sets of 10 steps each leg. Keep your front knee over your ankle." },
    { name: "Single-leg calf raises", detail: "3 sets of 12 each leg. Hold a wall for balance and lower slowly." },
    { name: "Plank", detail: "3 holds of 30 seconds. Keep a straight line from head to heels." }
  ],
  "centre-back": [
    { name: "Squats", detail: "3 sets of 10 slow reps. Keep your chest up." },
    { name: "Step-ups", detail: "3 sets of 10 each leg. Use a sturdy step and drive through your heel." },
    { name: "Glute bridges", detail: "3 sets of 12 reps, squeezing at the top for 2 seconds." },
    { name: "Plank and side plank", detail: "3 sets of 20 seconds each side, then 20 seconds of plank." },
    { name: "Soft-landing jumps", detail: "3 sets of 6 jumps, landing softly with bent knees." }
  ],
  "midfielder": [
    { name: "Squats", detail: "3 sets of 10 slow reps. Keep your chest up." },
    { name: "Reverse lunges", detail: "3 sets of 10 each leg. Keep your front knee over your ankle." },
    { name: "Step-ups", detail: "3 sets of 10 each leg. Drive through your heel." },
    { name: "Dead bug", detail: "3 sets of 8 each side. Move slowly and keep your back flat." }
  ],
  "goalkeeper": [
    { name: "Squats", detail: "3 sets of 10 slow reps. Keep your chest up." },
    { name: "Push-ups", detail: "3 sets of 8 reps. Use your knees at first and keep your body in a straight line." },
    { name: "Plank", detail: "3 holds of 30 seconds. Keep a straight line from head to heels." },
    { name: "Single-leg balance", detail: "3 holds of 30 seconds each leg." }
  ],
  "winger": [
    { name: "Squats", detail: "3 sets of 10 slow reps. Keep your chest up." },
    { name: "Reverse lunges", detail: "3 sets of 10 each leg. Keep your front knee over your ankle." },
    { name: "Single-leg calf raises", detail: "3 sets of 12 each leg. Hold a wall for balance." },
    { name: "Glute bridges", detail: "3 sets of 12 reps, squeezing at the top for 2 seconds." }
  ],
  "striker": [
    { name: "Squats", detail: "3 sets of 10 slow reps. Keep your chest up." },
    { name: "Step-ups", detail: "3 sets of 10 each leg. Use a sturdy step and drive through your heel." },
    { name: "Glute bridges", detail: "3 sets of 12 reps, squeezing at the top for 2 seconds." },
    { name: "Plank and side plank", detail: "3 sets of 20 seconds each side, then 20 seconds of plank." },
    { name: "Soft-landing jumps", detail: "3 sets of 6 jumps, landing softly with bent knees." }
  ],
  "not-sure": [
    { name: "Squats", detail: "3 sets of 10 slow reps. Keep your chest up." },
    { name: "Walking lunges", detail: "3 sets of 10 steps each leg. Keep your front knee over your ankle." },
    { name: "Glute bridges", detail: "3 sets of 12 reps, squeezing at the top for 2 seconds." },
    { name: "Plank", detail: "3 holds of 30 seconds. Keep a straight line from head to heels." }
  ]
};

/* ---------- 1. AGE BAND ---------- */
// Turns an age like 15 into the key "15-17" used in AGE_BANDS.
// Returns null if the age is outside 12-20.
function getAgeBand(age) {
  const a = Math.floor(Number(age));
  if (a >= 12 && a <= 14) return "12-14";
  if (a >= 15 && a <= 17) return "15-17";
  if (a >= 18 && a <= 20) return "18-20";
  return null;
}

/* ---------- 2. FLUID AMOUNT (ml every 20 minutes) ---------- */
// Scales smoothly with body weight, then adjusts for the climate.
// Returns null if the weight or climate is not valid.
function getFluidMl(weightKg, climate) {
  const w = Number(weightKg);
  if (!(w > 0)) return null;

  const key = climate || DEFAULT_CLIMATE;
  if (!has(HYDRATION.climates, key)) return null;

  const raw = HYDRATION.baseMl + HYDRATION.mlPerKg * (w - HYDRATION.baseKg);
  const base = Math.min(HYDRATION.maxMl, Math.max(HYDRATION.minMl, raw));
  const adjusted = Math.min(
    HYDRATION.hotMaxMl,
    Math.max(HYDRATION.minMl, base * HYDRATION.climates[key].factor)
  );
  return Math.round(adjusted / 10) * 10;
}

/* ---------- 3. BMI BAND ---------- */
// Returns "low", "normal" or "high", or null if height or weight is not valid.
function getBmiBand(weightKg, heightCm) {
  const w = Number(weightKg);
  const h = Number(heightCm) / 100;
  if (!(w > 0) || !(h > 0)) return null;
  const bmi = w / (h * h);
  if (bmi < BMI_LIMITS.low) return "low";
  if (bmi >= BMI_LIMITS.high) return "high";
  return "normal";
}

/* ---------- 4. FITNESS CHECK ---------- */
// Reads a mile time typed as "m:ss" (for example "8:30") and returns seconds.
// Returns null if the text is not in that format.
function parseMileSeconds(text) {
  const m = /^\s*(\d{1,2}):([0-5]\d)\s*$/.exec(String(text || ""));
  if (!m) return null;
  const total = Number(m[1]) * 60 + Number(m[2]);
  return total > 0 ? total : null;
}

// Turns seconds back into "m:ss" for the screen.
function formatMile(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return mins + ":" + (secs < 10 ? "0" : "") + secs;
}

// Gives 0, 1 or 2 points for one test.
// lowerIsBetter is true for times, false for counts.
function ratePoints(value, rule, lowerIsBetter) {
  if (lowerIsBetter) {
    if (value <= rule.advanced) return 2;
    if (value <= rule.intermediate) return 1;
    return 0;
  }
  if (value >= rule.advanced) return 2;
  if (value >= rule.intermediate) return 1;
  return 0;
}

// World records are used as the limits: nobody can enter a result better than these.
const RECORDS = {
  mileSec: 222,      // 3:42, rounded down from Josh Kerr's 3:42.66 (2026)
  sprintSec: 9.58,   // Usain Bolt, 100 m, 2009
  burpees: 50        // Most burpees in one minute (male), He Xu, 2024
};

// Works out the starting level from the three tests.
// Returns { level, ratings } or null if any input is invalid.
// Total points: 0-1 beginner, 2-4 intermediate, 5-6 advanced.
function getFitnessLevel(age, mileText, sprintSec, burpees) {
  const band = getAgeBand(age);
  if (!band) return null;

  const mile = parseMileSeconds(mileText);
  const sprint = Number(sprintSec);
  const reps = Number(burpees);

  if (mile === null || mile < RECORDS.mileSec) return null;
  if (!(sprint >= RECORDS.sprintSec && sprint <= 25)) return null;
  if (!Number.isInteger(reps) || reps < 0 || reps > RECORDS.burpees) return null;

  const norms = FITNESS_NORMS[band];
  const mileP = ratePoints(mile, norms.mileSec, true);
  const sprintP = ratePoints(sprint, norms.sprintSec, true);
  const repsP = ratePoints(reps, norms.burpees, false);
  const total = mileP + sprintP + repsP;

  const level = total <= 1 ? "beginner" : (total <= 4 ? "intermediate" : "advanced");

  const word = function (p) { return ["Beginner", "Intermediate", "Advanced"][p]; };

  return {
    level: level,
    ratings: [
      { test: "Mile time", result: formatMile(mile), rating: word(mileP) },
      { test: "100 m sprint", result: sprint.toFixed(2) + " s", rating: word(sprintP) },
      { test: "Burpees in 60 s", result: reps + " reps", rating: word(repsP) }
    ]
  };
}

/* ---------- 5. FIND ONE SESSION (with its level version) ---------- */
// Returns the exercises for one session and level, or null to use the normal ones.
// Intermediate strength uses STRENGTH_REPS, which has the sets and reps.
// Recovery is shared, so it never has level versions.
function levelExercises(position, type, level) {
  if (has(SHARED_SESSIONS, type)) return null;

  if (type === "strength" && level === "intermediate" && has(STRENGTH_REPS, position)) {
    return STRENGTH_REPS[position];
  }

  if (!has(LEVEL_SESSIONS, position)) return null;
  const byType = LEVEL_SESSIONS[position][type];
  if (!byType || !has(byType, level)) return null;
  return byType[level].exercises;
}

// Looks up a session by type, e.g. getSession("striker", "speed", "advanced").
// Title and focus always come from data.js. Exercises come from the level
// version when there is one, otherwise from the normal session.
// Returns null if nothing matches.
function getSession(position, type, level) {
  const base = has(SHARED_SESSIONS, type)
    ? SHARED_SESSIONS[type]
    : (has(POSITION_DATA, position) ? POSITION_DATA[position].sessions[type] : null);

  if (!base) return null;

  const exercises = levelExercises(position, type, level) || base.exercises;
  return { title: base.title, focus: base.focus, exercises: exercises };
}

/* ---------- 6. BUILD THE FOUR-WEEK PLAN ---------- */
// Combines position + training days per week (1-7) + age + level into four weeks.
// "core" days rotate through strength, speed, endurance and agility from
// week to week. Strength sessions get the sets and safety note for the
// player's age, plus a note for their level.
// Returns null if any input is not valid.
function buildWeeklyPlan(position, trainingDays, age, level) {
  const dayCount = Number(trainingDays);
  const ageBand = getAgeBand(age);

  if (!Number.isInteger(dayCount) || dayCount < 1 || dayCount > 7) return null;
  if (!has(POSITION_DATA, position)) return null;
  const pos = POSITION_DATA[position];
  const template = WEEK_TEMPLATES[dayCount];
  if (!template || !ageBand) return null;

  const levelKey = has(LEVEL_NOTES, level) ? level : "intermediate";
  const rules = AGE_BANDS[ageBand];
  const strengthNote = (rules.note + " " + LEVEL_STRENGTH_NOTE[levelKey]).trim();

  const weeks = WEEK_PHASES.map(function (phase, weekIndex) {
    let coreSlot = 0;

    const days = template.map(function (slot) {
      let type = slot.type;
      if (type === "core") {
        type = CORE_TYPES[(coreSlot + weekIndex) % CORE_TYPES.length];
        coreSlot++;
      }

      const session = getSession(position, type, levelKey);
      if (!session) return null;

      const entry = {
        day: slot.day,
        type: type,
        title: session.title,
        focus: session.focus,
        exercises: session.exercises
      };

      if (type === "strength") {
        entry.sets = rules.sets;
        entry.ageNote = strengthNote;
      }
      return entry;
    }).filter(Boolean);

    return {
      week: phase.week,
      name: phase.name,
      note: phase.note,
      days: days
    };
  });

  return {
    position: position,
    positionLabel: pos.label,
    daysPerWeek: dayCount,
    ageBand: ageBand,
    level: levelKey,
    levelLabel: LEVEL_LABELS[levelKey],
    levelNote: LEVEL_NOTES[levelKey],
    weeks: weeks,
    source: EXERCISE_SOURCE
  };
}

/* ---------- 7. BUILD THE HYDRATION ADVICE ---------- */
// The amount depends on body weight and climate; the extra note depends on position.
// Returns null if the position, weight or climate is not valid.
function buildHydration(position, weightKg, climate) {
  if (!has(POSITION_DATA, position)) return null;
  const pos = POSITION_DATA[position];

  const key = climate || DEFAULT_CLIMATE;
  const ml = getFluidMl(weightKg, key);
  if (ml === null) return null;

  const limitKg = Math.round(Number(weightKg) * 0.02 * 10) / 10;

  return {
    amountMl: ml,
    everyMinutes: 20,
    weighTip: "Weigh yourself in light clothing before and after training. If you lose more than about " +
      limitKg + " kg, which is 2% of your body weight, you did not drink enough. " +
      "Keep drinking over the next few hours until you are back to your starting weight.",
    positionNote: pos.hydrationNote,
    climateNote: HYDRATION.climates[key].note,
    general: HYDRATION.general,
    source: HYDRATION.source
  };
}

/* ---------- 8. BUILD THE DIET ADVICE ---------- */
// Shared meals for everyone, with food ideas that match what the player eats,
// a focus line for the position, and a note based on BMI (null when normal).
// Returns null if the position or food type is not valid.
function buildDiet(position, weightKg, heightCm, food) {
  if (!has(POSITION_DATA, position)) return null;
  const pos = POSITION_DATA[position];

  const foodKey = food || DEFAULT_FOOD;
  if (!has(DIET_SHARED.foodTips, foodKey)) return null;

  const band = getBmiBand(weightKg, heightCm);
  const bmiNote = (band && BMI_NOTES[band]) ? BMI_NOTES[band] : null;

  const meals = DIET_SHARED.meals.map(function (meal) {
    return {
      when: meal.when,
      ideas: typeof meal.ideas === "string" ? meal.ideas : meal.ideas[foodKey]
    };
  });

  return {
    focus: pos.dietFocus,
    bmiNote: bmiNote,
    meals: meals,
    tips: DIET_SHARED.tips.concat(DIET_SHARED.foodTips[foodKey]),
    source: DIET_SHARED.source
  };
}

/* ---------- 9. BUILD THE INJURY PREVENTION ADVICE ---------- */
// Shared warm-up and habits for everyone, plus the injury risks for the position.
// Returns null if the position is not valid.
function buildInjury(position) {
  if (!has(POSITION_DATA, position)) return null;
  const pos = POSITION_DATA[position];

  return {
    evidence: INJURY_SHARED.evidence,
    schedule: INJURY_SHARED.schedule,
    risks: pos.injuryRisks,
    parts: INJURY_SHARED.parts,
    prevention: INJURY_SHARED.prevention,
    source: INJURY_SHARED.source
  };
}