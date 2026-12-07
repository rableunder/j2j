/* Journey to Jacked (J2J): personal food, macro and workout tracker.
   All data lives on this device (localStorage). Export a backup from Settings. */
'use strict';

/* ---------- storage ---------- */
const KEY = 'j2j:v1';
const APP_VERSION = '1.7';
const MEALS = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function athleticRoutines() {
  const ex = (name, sets, reps, rest, note) => ({ name, sets, reps, rest, note });
  return [
    { id: 'ath1', name: 'Lower Power + Strength', exercises: [
      ex('Pogo Hops', 4, '30', 30, 'Warm-up. Quick, stiff ankles, stay on the balls of your feet.'),
      ex('Box Jump', 4, '15', 60, 'Step down every rep. Stay explosive; if height drops, drop the box a notch.'),
      ex('Broad Jump', 4, '8', 60, 'Max distance, stick each landing, walk back and go again.'),
      ex('Trap Bar Deadlift', 6, '5', 120, 'Heavy and fast. Leave 1 rep in the tank.'),
      ex('Bulgarian Split Squat', 4, '12', 75, 'Reps are per leg. Hold dumbbells.'),
      ex('Walking Lunge', 3, '20', 60, 'Reps are per leg. Hold dumbbells.'),
      ex('Nordic Hamstring Curl', 4, '8', 75, 'Lower slowly. Use a band or catch yourself as needed.'),
      ex('Pallof Press', 4, '15', 30, 'Reps are per side. Resist the twist.'),
      ex('Jump Squat Finisher', 3, '20', 45, 'Bodyweight. Nonstop reps. Last set should burn.') ] },
    { id: 'ath2', name: 'Upper Power + Strength', exercises: [
      ex('Medicine Ball Chest Pass', 5, '10', 45, 'Throw into a wall as hard as you can.'),
      ex('Medicine Ball Rotational Throw', 4, '10', 45, 'Reps are per side. Power from the hips.'),
      ex('Medicine Ball Slam', 4, '15', 45, 'Overhead to floor, full force every rep.'),
      ex('Push Press', 6, '5', 120, 'Dip and drive with the legs, lock out fast.'),
      ex('Pull-Up', 5, '10', 90, 'Add weight once all 5 sets hit 10 clean reps.'),
      ex('Dumbbell Bench Press', 4, '12', 75),
      ex('Dumbbell Row', 4, '12', 60, 'Reps are per arm.'),
      ex('Push-Up', 3, '25', 45, 'Chest to floor. Break it up if needed, but finish all reps.'),
      ex("Farmer's Carry", 4, '60 yd', 60, 'Heavy. Tall posture, no leaning.') ] },
    { id: 'ath3', name: 'Speed, Agility + Conditioning', exercises: [
      ex('A-Skip', 4, '30 yd', 30, 'Warm-up. Knee up, toe up, punch the ground.'),
      ex('Acceleration Sprint', 10, '10 yd', 45, 'Start from a split stance. Full effort every rep.'),
      ex('Flying Sprint', 6, '30 yd', 90, 'Build up for 20 yd, then sprint 30 yd at top speed.'),
      ex('Pro Agility Shuttle (5-10-5)', 10, '1', 45, 'Stay low through the turns.'),
      ex('Lateral Bound', 4, '10', 45, 'Reps are per side. Stick each landing.'),
      ex('Kettlebell Swing', 5, '20', 45, 'Snap the hips. Arms just guide the bell.'),
      ex('Hill Sprint', 6, '40 yd', 60, 'Or 40 yd flat sprints if no hill. Walk back down as rest.'),
      ex('Bike Sprint Intervals', 12, '20 s', 40, '20 seconds all-out, 40 seconds easy. 12 minutes total.') ] },
    { id: 'ath4', name: 'Total Body Power', exercises: [
      ex('Squat Jump', 5, '10', 45, 'Bodyweight. Max height every rep.'),
      ex('Dumbbell Snatch', 5, '8', 60, 'Reps are per arm. One fast pull from floor to overhead.'),
      ex('Front Squat', 5, '8', 120),
      ex('Romanian Deadlift', 4, '10', 90),
      ex('Landmine Press', 4, '12', 60, 'Reps are per arm.'),
      ex('Chin-Up', 4, '10', 75),
      ex('Burpee', 4, '15', 45, 'Chest to floor, jump at the top.'),
      ex('Hanging Leg Raise', 4, '15', 45),
      ex('Sled Push', 6, '30 yd', 60, 'Or 30 yd sprints if no sled. Drive hard the whole way.') ] },
  ];
}
const ATH_SCHEDULE = { 1: 'ath1', 2: 'ath2', 4: 'ath3', 5: 'ath4' };
function defaultRoutines() {
  const ex = (name, sets, reps, rest) => ({ name, sets, reps, rest });
  return [...athleticRoutines(), 
    { id: 'ua', name: 'Upper A', exercises: [
      ex('Barbell Bench Press', 4, '6-8', 150), ex('Barbell Row', 4, '6-8', 150),
      ex('Seated Dumbbell Shoulder Press', 3, '8-10', 120), ex('Lat Pulldown', 3, '8-12', 90),
      ex('Incline Dumbbell Curl', 3, '10-12', 75), ex('Cable Triceps Pushdown', 3, '10-12', 75) ] },
    { id: 'la', name: 'Lower A', exercises: [
      ex('Back Squat', 4, '6-8', 180), ex('Romanian Deadlift', 3, '8-10', 150),
      ex('Leg Press', 3, '10-12', 120), ex('Lying Leg Curl', 3, '10-12', 90),
      ex('Standing Calf Raise', 4, '10-15', 60), ex('Hanging Leg Raise', 3, '10-15', 60) ] },
    { id: 'ub', name: 'Upper B', exercises: [
      ex('Incline Dumbbell Press', 4, '8-10', 120), ex('Pull-Up', 4, '6-10', 120),
      ex('Seated Cable Row', 3, '10-12', 90), ex('Dumbbell Lateral Raise', 4, '12-15', 60),
      ex('Cable Chest Fly', 3, '12-15', 60), ex('Hammer Curl', 3, '10-12', 60),
      ex('Overhead Cable Triceps Extension', 3, '10-12', 60) ] },
    { id: 'lb', name: 'Lower B', exercises: [
      ex('Deadlift', 3, '5', 180), ex('Bulgarian Split Squat', 3, '8-10', 120),
      ex('Leg Extension', 3, '12-15', 75), ex('Seated Leg Curl', 3, '10-12', 75),
      ex('Seated Calf Raise', 4, '12-15', 60), ex('Cable Crunch', 3, '12-15', 60) ] },
  ];
}

const EXERCISES = {
  Chest: ['Barbell Bench Press', 'Incline Barbell Press', 'Incline Dumbbell Press', 'Dumbbell Bench Press', 'Machine Chest Press', 'Cable Chest Fly', 'Pec Deck', 'Dip', 'Push-Up'],
  Back: ['Deadlift', 'Barbell Row', 'Dumbbell Row', 'Pull-Up', 'Chin-Up', 'Lat Pulldown', 'Seated Cable Row', 'T-Bar Row', 'Straight-Arm Pulldown', 'Face Pull'],
  Shoulders: ['Overhead Press', 'Seated Dumbbell Shoulder Press', 'Dumbbell Lateral Raise', 'Cable Lateral Raise', 'Rear Delt Fly', 'Barbell Shrug'],
  Arms: ['Barbell Curl', 'Dumbbell Curl', 'Incline Dumbbell Curl', 'Hammer Curl', 'Preacher Curl', 'Cable Curl', 'Cable Triceps Pushdown', 'Overhead Cable Triceps Extension', 'Skull Crusher', 'Close-Grip Bench Press'],
  Legs: ['Back Squat', 'Front Squat', 'Hack Squat', 'Leg Press', 'Romanian Deadlift', 'Bulgarian Split Squat', 'Walking Lunge', 'Leg Extension', 'Lying Leg Curl', 'Seated Leg Curl', 'Hip Thrust', 'Standing Calf Raise', 'Seated Calf Raise'],
  Core: ['Hanging Leg Raise', 'Cable Crunch', 'Plank', 'Ab Wheel Rollout', 'Pallof Press', 'Dead Bug', 'Copenhagen Plank'],
  'Power + Speed': ['Jump Squat Finisher', 'Burpee', 'Box Jump', 'Broad Jump', 'Squat Jump', 'Pogo Hops', 'Lateral Bound', 'Depth Jump', 'Medicine Ball Chest Pass', 'Medicine Ball Rotational Throw', 'Medicine Ball Slam', 'Push Press', 'Dumbbell Snatch', 'Hang Power Clean', 'Kettlebell Swing', 'Trap Bar Deadlift', 'Nordic Hamstring Curl', 'Landmine Press', "Farmer's Carry"],
  'Sprints + Conditioning': ['A-Skip', 'Acceleration Sprint', 'Flying Sprint', 'Pro Agility Shuttle (5-10-5)', 'Hill Sprint', 'Sled Push', 'Bike Sprint Intervals', 'Rower Intervals', 'Jump Rope'],
};

function defaults() {
  return {
    version: 1,
    settings: { kcal: 2400, protein: 190, carbs: 250, fat: 70, sugar: 60, fiber: 35, maintenance: 2800,
      startWeight: 190, goalWeight: 180, usdaKey: '' },
    diary: {}, foods: {}, weights: {}, exercise: {},
    routines: defaultRoutines(),
    schedule: { ...ATH_SCHEDULE }, plan: 'lean-athletic-2',
    sessions: [], active: null, lastBackup: null, spend: [],
    tasks: [{ id: 't1', text: 'Wake up at 6:30', days: [] }, { id: 't2', text: 'Make bed', days: [] }, { id: 't3', text: 'Study scriptures', days: [] }],
    taskDone: {},
  };
}

let DB, savedPlan = 'lean-athletic-2';
try { const raw = JSON.parse(localStorage.getItem(KEY) || 'null'); if (raw) savedPlan = raw.plan || ''; DB = Object.assign(defaults(), raw || {}); }
catch (e) { DB = defaults(); }
if (!/^lean-athletic/.test(savedPlan)) { // Dec 2026: switch from lean bulk + upper/lower to lean out + athletic
  const st = DB.settings, lw = (() => { const ks = Object.keys(DB.weights || {}).sort(); return ks.length ? +DB.weights[ks[ks.length - 1]] : 190; })();
  const kcal = Math.round(((+st.maintenance || 2800) - 400) / 50) * 50, protein = 190, fat = 70;
  Object.assign(st, { kcal, protein, fat, carbs: Math.round((kcal - protein * 4 - fat * 9) / 4 / 5) * 5, sugar: 60, fiber: 35, startWeight: lw, goalWeight: Math.round(lw - 10) });
  const have = new Set(DB.routines.map(r => r.id));
  DB.routines = [...athleticRoutines().filter(r => !have.has(r.id)), ...DB.routines];
  DB.schedule = { ...ATH_SCHEDULE };
  try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {}
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(DB)); }
  catch (e) { toast('Could not save. Storage may be full.'); }
}
if (savedPlan !== 'lean-athletic-2') { // Dec 7: higher-volume athletic program
  const fresh = athleticRoutines(), byId = Object.fromEntries(fresh.map(r => [r.id, r]));
  DB.routines = DB.routines.map(r => byId[r.id] || r);
  DB.routines = [...fresh.filter(r => !DB.routines.some(x => x.id === r.id)), ...DB.routines];
  DB.plan = 'lean-athletic-2';
  try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {}
}
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const r0 = n => Math.round(+n || 0);
const r1 = n => Math.round((+n || 0) * 10) / 10;
const fmt = n => r0(n).toLocaleString();
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
function dkey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function parseKey(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(k, n) { const d = parseKey(k); d.setDate(d.getDate() + n); return dkey(d); }
function dateLabel(k) {
  const t = dkey();
  if (k === t) return 'Today';
  if (k === addDays(t, -1)) return 'Yesterday';
  if (k === addDays(t, 1)) return 'Tomorrow';
  return parseKey(k).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}
function guessMeal() {
  const h = new Date().getHours() + new Date().getMinutes() / 60;
  return h < 10.5 ? 'Breakfast' : h < 15 ? 'Lunch' : h < 20.5 ? 'Dinner' : 'Snacks';
}
const ICON = {
  left: '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
  right: '<svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>',
  scan: '<svg viewBox="0 0 24 24"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M7 8v8M10 8v8M13 8v8M16 8v8"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
};
function toast(msg, ms = 2200) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), ms);
}

/* ---------- nutrition math ---------- */
const NKEYS = ['kcal', 'p', 'c', 'f', 's', 'fi'];
function scale(per100, grams) { const o = {}; NKEYS.forEach(k => (o[k] = (+per100[k] || 0) * grams / 100)); return o; }
function sumN(list) { const o = { kcal: 0, p: 0, c: 0, f: 0, s: 0, fi: 0 }; list.forEach(e => NKEYS.forEach(k => (o[k] += +e.n[k] || 0))); return o; }
function dayEntries(k) { return DB.diary[k] || []; }
function dayTotals(k) { return sumN(dayEntries(k)); }
function exerciseKcal(k) { return +DB.exercise[k] || 0; }

/* ---------- app state ---------- */
const S = { tab: 'today', date: dkey(), month: dkey().slice(0, 7), restEnd: 0, restTotal: 0, wakeLock: null };

/* ---------- top bar ---------- */
function renderTopbar() {
  const tb = $('#topbar');
  const datenav = `<div class="datenav"><button class="iconbtn" data-action="date" data-d="-1" aria-label="Previous day">${ICON.left}</button>
    <span class="label">${esc(dateLabel(S.date))}</span>
    <button class="iconbtn" data-action="date" data-d="1" aria-label="Next day">${ICON.right}</button></div>`;
  if (S.tab === 'today') tb.innerHTML = `<h1><span class="brand">J2J</span></h1>${datenav}<button class="iconbtn" data-action="settings" aria-label="Settings">${ICON.gear}</button>`;
  else if (S.tab === 'food') tb.innerHTML = `<h1>Food</h1>${datenav}`;
  else if (S.tab === 'workout' && DB.active) tb.innerHTML = `<h1>${esc(DB.active.name)}</h1><span class="pill num" id="elapsed"></span><button class="btn sm primary" data-action="finish-workout">Finish</button>`;
  else if (S.tab === 'workout') tb.innerHTML = `<h1>Workout</h1>`;
  else if (S.tab === 'tasks') tb.innerHTML = S.taskEdit ? `<h1>Edit tasks</h1><button class="btn sm primary" data-action="tasks-done-edit">Done</button>` : `<h1>Tasks</h1>${datenav}`;
  else if (S.tab === 'spend') tb.innerHTML = `<h1>Fast food</h1><div class="datenav"><button class="iconbtn" data-action="month" data-d="-1" aria-label="Previous month">${ICON.left}</button>
    <span class="label" style="min-width:110px">${esc(monthLabel(S.month))}</span><button class="iconbtn" data-action="month" data-d="1" aria-label="Next month">${ICON.right}</button></div>`;
  else tb.innerHTML = `<h1>Progress</h1><button class="iconbtn" data-action="settings" aria-label="Settings">${ICON.gear}</button>`;
}

function render() {
  renderTopbar();
  document.querySelectorAll('.tabbar [data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === S.tab));
  const mt = $('#more-tab'); if (mt) mt.classList.toggle('on', ['tasks', 'spend', 'progress'].includes(S.tab));
  const fab = $('.fab'); if (fab) fab.style.display = S.taskEdit && S.tab === 'tasks' ? 'none' : '';
  const v = $('#view');
  v.innerHTML = S.tab === 'today' ? viewToday() : S.tab === 'food' ? viewFood()
    : S.tab === 'workout' ? (DB.active ? viewSession() : viewWorkout()) : S.tab === 'spend' ? viewSpend() : S.tab === 'tasks' ? viewTasks() : viewProgress();
  renderRest();
  tickElapsed();
}

/* ---------- TODAY ---------- */
function ring(pct, color) {
  const R = 56, C = 2 * Math.PI * R, p = Math.max(0, Math.min(1, pct));
  return `<svg viewBox="0 0 132 132"><circle cx="66" cy="66" r="${R}" stroke="var(--card2)" stroke-width="12" fill="none"/>
    <circle cx="66" cy="66" r="${R}" stroke="${color}" stroke-width="12" fill="none" stroke-linecap="round"
      stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}"/></svg>`;
}
function macroBar(label, val, goal, color, unit = 'g', isLimit = false) {
  const pct = goal ? val / goal : 0, over = pct > 1;
  const right = isLimit ? `${r0(val)} / ${r0(goal)}${unit} limit` : `${r0(val)} / ${r0(goal)}${unit}`;
  return `<div class="macro"><div class="top"><b>${label}</b><span class="num ${over && isLimit ? '' : 'muted'}" style="${over && isLimit ? 'color:var(--sugar)' : ''}">${right}</span></div>
    <div class="bar ${over ? 'over' : ''}"><i style="width:${Math.min(100, pct * 100)}%;background-color:${color}"></i></div></div>`;
}
const cutting = () => DB.settings.kcal < DB.settings.maintenance;
function avgSurplus(days = 7) {
  const st = DB.settings; let sum = 0, n = 0;
  for (let i = 1; i <= days; i++) { // completed days only
    const k = addDays(dkey(), -i); if (!dayEntries(k).length) continue;
    sum += dayTotals(k).kcal - exerciseKcal(k) - st.maintenance; n++;
  }
  return n ? { avg: sum / n, n } : null;
}
function weightAvg(endKey, days = 7) {
  let sum = 0, n = 0;
  for (let i = 0; i < days; i++) { const w = DB.weights[addDays(endKey, -i)]; if (w) { sum += +w; n++; } }
  return n ? sum / n : null;
}
function latestWeight() {
  const ks = Object.keys(DB.weights).sort(); return ks.length ? +DB.weights[ks[ks.length - 1]] : null;
}
function routineFor(dayKey) {
  const id = DB.schedule[parseKey(dayKey).getDay()];
  return DB.routines.find(r => r.id === id) || null;
}
function nextScheduled(fromKey) {
  for (let i = 1; i <= 7; i++) { const k = addDays(fromKey, i); const r = routineFor(k); if (r) return { k, r }; }
  return null;
}
function isStandalone() { return window.navigator.standalone === true || matchMedia('(display-mode: standalone)').matches; }

function viewToday() {
  const st = DB.settings, t = dayTotals(S.date), ex = exerciseKcal(S.date);
  const remaining = st.kcal - t.kcal + ex;
  const surplus = t.kcal - ex - st.maintenance;
  const avg = avgSurplus();
  let html = '';
  if (!isStandalone() && !localStorage.getItem('j2j:hideTip')) {
    html += `<div class="card install-tip"><h2>Put J2J on your home screen <button class="iconbtn" data-action="hide-tip" aria-label="Dismiss">${ICON.x}</button></h2>
      <div class="muted small">In Safari, tap the Share button, then <b>Add to Home Screen</b>. J2J then opens full screen with its own icon and works offline.</div></div>`;
  }
  html += `<div class="card"><h2>Calories</h2><div class="hero">
    <div class="ring">${ring(t.kcal / (st.kcal + ex || 1), remaining < 0 ? 'var(--fat)' : 'var(--accent)')}
      <div class="center"><div class="big num">${fmt(Math.abs(remaining))}</div><div class="muted small">${remaining < 0 ? 'over' : 'remaining'}</div></div></div>
    <div class="eq">
      <div class="row"><span class="muted">Goal</span><b class="num">${fmt(st.kcal)}</b></div>
      <div class="row"><span class="muted">Food</span><b class="num">− ${fmt(t.kcal)}</b></div>
      <button class="row" data-action="edit-exercise" style="width:100%"><span class="muted">Exercise ✎</span><b class="num">+ ${fmt(ex)}</b></button>
      <div class="row total"><span>Remaining</span><b class="num">${fmt(remaining)}</b></div>
    </div></div>
    <div class="chips">
      ${S.date === dkey() && surplus < 0 && !cutting()
        ? `<span class="chip">${fmt(-surplus)} kcal to maintenance</span>`
        : `<span class="chip ${(cutting() ? surplus <= 0 : surplus >= 0) ? 'good' : 'warn'}">${surplus >= 0 ? '+' : '−'}${fmt(Math.abs(surplus))} ${surplus >= 0 ? 'surplus' : 'deficit'}</span>`}
      ${avg ? `<span class="chip">Last 7 days avg ${avg.avg >= 0 ? '+' : '−'}${fmt(Math.abs(avg.avg))}</span>` : ''}
      <span class="chip">Maintenance ${fmt(st.maintenance)}</span>
    </div></div>`;
  html += `<div class="card"><h2>Macros <button class="link" data-tab-go="food">Diary</button></h2>
    ${macroBar('Protein', t.p, st.protein, 'var(--protein)')}
    ${macroBar('Carbs', t.c, st.carbs, 'var(--carbs)')}
    ${macroBar('Fat', t.f, st.fat, 'var(--fat)')}
    ${macroBar('Sugar', t.s, st.sugar, 'var(--sugar)', 'g', true)}
    ${macroBar('Fiber', t.fi, st.fiber, '#b49cff')}
    <div class="btnrow" style="margin-top:14px"><button class="btn" data-action="add-food">Log food</button><button class="btn primary" data-action="scan">Scan barcode</button></div>
  </div>`;
  // daily tasks card
  const tList = tasksFor(S.date), tDone = doneSet(S.date), tN = tList.filter(t => tDone.has(t.id)).length;
  if (tList.length) html += `<div class="card"><h2>Daily tasks <span class="muted small num" style="font-weight:600">${tN} of ${tList.length} done</span></h2>
    <div class="list">${tList.map(taskRow).join('')}</div></div>`;
  // workout card
  if (DB.active) {
    html += `<div class="card"><div class="wk-today"><div class="main"><div class="muted small">In progress</div><div class="title">${esc(DB.active.name)}</div></div>
      <button class="btn primary" data-action="resume-workout">Resume</button></div></div>`;
  } else {
    const r = routineFor(S.date);
    const doneToday = DB.sessions.some(s => s.date === S.date);
    if (r) {
      html += `<div class="card"><div class="wk-today"><div class="main"><div class="muted small">${doneToday ? 'Done ✓' : `${DAYS[parseKey(S.date).getDay()]}'s workout`}</div>
        <div class="title">${esc(r.name)}</div><div class="muted small">${r.exercises.length} exercises · ${r.exercises.reduce((a, e) => a + +e.sets, 0)} sets</div></div>
        <button class="btn ${doneToday ? '' : 'primary'}" data-action="start-routine" data-id="${r.id}">${doneToday ? 'Again' : 'Start'}</button></div></div>`;
    } else {
      const nx = nextScheduled(S.date);
      html += `<div class="card"><div class="wk-today"><div class="main"><div class="muted small">Rest day</div><div class="title">Recover and eat</div>
        ${nx ? `<div class="muted small">Next: ${esc(nx.r.name)} on ${DAYS[parseKey(nx.k).getDay()]}</div>` : ''}</div>
        <button class="btn" data-tab-go="workout">Workouts</button></div></div>`;
    }
  }
  // fast food spending card
  const curM = dkey().slice(0, 7), mTot = spendIn(curM).reduce((a, e) => a + e.amount, 0), dTot = (DB.spend || []).filter(e => e.date === S.date).reduce((a, e) => a + e.amount, 0);
  html += `<div class="card"><h2>Fast food spending <button class="link" data-action="spend-go">+ Log</button></h2>
    <div class="grid2"><div class="tile"><b class="num">${money(dTot)}</b><span>${S.date === dkey() ? 'today' : 'this day'}</span></div>
    <div class="tile"><b class="num">${money(mTot)}</b><span>${esc(monthLabel(curM).split(' ')[0])} so far</span></div></div></div>`;
  // weight card
  const w = DB.weights[S.date], avg7 = weightAvg(S.date), lw = latestWeight();
  const toGo = lw ? st.goalWeight - (avg7 || lw) : null;
  html += `<div class="card"><h2>Body weight <button class="link" data-action="log-weight">${w ? 'Edit' : 'Log'}</button></h2>
    <div class="grid3">
      <div class="tile"><b class="num">${w ? r1(w) : '–'}</b><span>${S.date === dkey() ? 'today' : 'this day'} (lb)</span></div>
      <div class="tile"><b class="num">${avg7 ? r1(avg7) : '–'}</b><span>7-day avg</span></div>
      <div class="tile"><b class="num">${toGo != null ? r1(toGo) : '–'}</b><span>to ${st.goalWeight} lb</span></div>
    </div></div>`;
  if (!DB.lastBackup || (Date.now() - DB.lastBackup) > 7 * 864e5) {
    if (Object.keys(DB.diary).length || DB.sessions.length) {
      html += `<div class="card install-tip"><h2>Back up your data</h2><div class="muted small" style="margin-bottom:10px">J2J keeps everything on this phone. Save a backup file weekly so nothing is lost if the phone is reset.</div>
        <button class="btn block" data-action="export-json">Save backup</button></div>`;
    }
  }
  return html;
}

/* ---------- FOOD DIARY ---------- */
function viewFood() {
  const entries = dayEntries(S.date), st = DB.settings, t = dayTotals(S.date);
  let html = `<div class="card"><div class="macro-tiles" style="margin:0">
    <div class="tile"><b class="num">${fmt(t.kcal)}</b><span>of ${fmt(st.kcal)} kcal</span></div>
    <div class="tile"><b class="num" style="color:var(--protein)">${r0(t.p)}</b><span>of ${st.protein}g P</span></div>
    <div class="tile"><b class="num" style="color:var(--carbs)">${r0(t.c)}</b><span>of ${st.carbs}g C</span></div>
    <div class="tile"><b class="num" style="color:var(--fat)">${r0(t.f)}</b><span>of ${st.fat}g F</span></div></div>
    <div class="btnrow" style="margin-top:12px"><button class="btn" data-action="add-food">Search food</button><button class="btn primary" data-action="scan">Scan barcode</button></div></div>`;
  MEALS.forEach(meal => {
    const list = entries.filter(e => e.meal === meal), mt = sumN(list);
    const yList = dayEntries(addDays(S.date, -1)).filter(e => e.meal === meal);
    html += `<div class="card"><div class="meal-head"><h2 style="margin:0">${meal}</h2><span class="muted num">${fmt(mt.kcal)} kcal</span></div>
      ${list.length ? `<div class="muted small" style="margin-top:2px">P ${r0(mt.p)} · C ${r0(mt.c)} · F ${r0(mt.f)} · Sugar ${r0(mt.s)}</div>` : ''}
      <div class="list">${list.map(e => `<button class="item" data-action="edit-entry" data-id="${e.id}"><div class="main">
        <div class="title">${esc(e.name)}</div><div class="sub">${esc([e.brand, `${r1(e.amount)} ${e.unit}`].filter(Boolean).join(' · '))} · P${r0(e.n.p)} C${r0(e.n.c)} F${r0(e.n.f)}</div></div>
        <div class="right">${fmt(e.n.kcal)}</div></button>`).join('')}</div>
      <div class="btnrow" style="margin-top:6px"><button class="addrow" data-action="add-food" data-meal="${meal}">+ Add food</button>
      ${!list.length && yList.length ? `<button class="addrow muted" style="text-align:right;color:var(--muted)" data-action="copy-yesterday" data-meal="${meal}">Copy yesterday</button>` : ''}</div></div>`;
  });
  html += `<div class="card"><div class="meal-head"><h2 style="margin:0">Exercise</h2><button class="link" style="color:var(--accent);font-weight:600" data-action="edit-exercise">${fmt(exerciseKcal(S.date))} kcal ✎</button></div>
    <div class="muted small">Optional. Calories burned get added back to today's budget.</div></div>`;
  return html;
}

/* ----- add food sheet ----- */
const AF = { meal: 'Breakfast', tab: 'search', q: '', results: [], loading: false, err: '', target: 'diary' };
function openAddFood(meal, tab = 'search', target = 'diary') {
  AF.meal = meal || AF.meal || guessMeal(); AF.tab = tab; AF.err = ''; AF.target = target;
  openSheet(renderAddFood, { full: true, onClose: stopScanner, stack: target === 'dish' });
  if (tab === 'scan') startScanner();
}
function foodRow(f, i) {
  const unit = f.units.length > 2 || f.custom ? (f.custom ? f.units[0] : f.units[1]) : { label: '100 g', g: 100 };
  const n = scale(f.per100, unit.g);
  return `<button class="item" data-action="pick-food" data-i="${i}"><div class="main"><div class="title">${esc(f.name)}</div>
    <div class="sub">${esc([f.brand, unit.label].filter(Boolean).join(' · '))} · P${r0(n.p)} C${r0(n.c)} F${r0(n.f)}</div></div>
    <div class="right">${fmt(n.kcal)}<div class="muted small" style="font-weight:500">${f.source === 'usda' ? 'USDA' : f.source === 'off' ? 'OFF' : 'Mine'}</div></div></button>`;
}
function renderAddFood() {
  const tabs = [['search', 'Search'], ['recent', 'Recent'], ['mine', 'My foods'], ['scan', 'Scan'], ['quick', 'Quick add']];
  let body = '';
  if (AF.tab === 'search') {
    body = `<form data-action="do-search" style="display:flex;gap:8px;margin-bottom:8px"><input type="search" id="fq" placeholder="Search foods (e.g. chicken breast)" value="${esc(AF.q)}" autocomplete="off" enterkeyhint="search">
      <button class="btn primary" type="submit">Go</button></form>
      ${AF.loading ? '<div class="empty">Searching…</div>' : ''}${AF.err ? `<div class="empty">${esc(AF.err)}</div>` : ''}
      <div class="list">${AF.results.map(foodRow).join('')}</div>
      ${!AF.loading && !AF.results.length && !AF.err ? '<div class="empty small">Searches your foods, USDA FoodData Central and Open Food Facts.</div>' : ''}`;
  } else if (AF.tab === 'recent' || AF.tab === 'mine') {
    const all = Object.values(DB.foods).filter(f => AF.tab === 'mine' ? f.custom : true)
      .sort((a, b) => AF.tab === 'recent' ? (b.last || 0) - (a.last || 0) : a.name.localeCompare(b.name));
    AF.results = all.slice(0, 60);
    body = `${AF.tab === 'mine' ? `<div class="btnrow" style="margin-bottom:8px"><button class="btn" data-action="new-food">+ Create a food</button>${AF.target === 'dish' ? '' : '<button class="btn primary" data-action="new-dish">+ Create a dish</button>'}</div>` : ''}
      <div class="list">${AF.results.map(foodRow).join('')}</div>${!all.length ? `<div class="empty">${AF.tab === 'recent' ? 'Foods you log show up here.' : 'Foods you create show up here.'}</div>` : ''}`;
  } else if (AF.tab === 'scan') {
    body = `<label class="btn primary block" style="margin-bottom:10px">\u{1F4F7} Take a photo of the barcode<input type="file" accept="image/*" capture="environment" data-action="photo-scan" hidden></label>
      <div class="scanbox"><video id="scanvid" playsinline muted autoplay></video><div class="reticle"></div></div>
      <div class="muted small" id="scanmsg" style="margin:10px 0;text-align:center">Or hold a barcode inside the green box.</div>
      <form data-action="manual-code" style="display:flex;gap:8px"><input id="codein" inputmode="numeric" placeholder="Or type the barcode number"><button class="btn" type="submit">Look up</button></form>`;
  } else {
    body = `<div class="muted small" style="margin-bottom:10px">Log calories and macros directly, for meals out or anything not in the database.</div>
      <form data-action="quick-add-submit"><div class="field"><label>Name</label><input id="qa-name" placeholder="Quick add"></div>
      <div class="grid2"><div class="field"><label>Calories</label><input id="qa-kcal" inputmode="decimal"></div><div class="field"><label>Protein (g)</label><input id="qa-p" inputmode="decimal"></div>
      <div class="field"><label>Carbs (g)</label><input id="qa-c" inputmode="decimal"></div><div class="field"><label>Fat (g)</label><input id="qa-f" inputmode="decimal"></div>
      <div class="field"><label>Sugar (g)</label><input id="qa-s" inputmode="decimal"></div><div class="field"><label>Fiber (g)</label><input id="qa-fi" inputmode="decimal"></div></div>
      <button class="btn primary block" type="submit">${AF.target === 'dish' ? 'Add to dish' : `Add to ${AF.meal}`}</button></form>`;
  }
  if (AF.target === 'dish') return `<div class="sheet-head"><h2>Add ingredient</h2><button class="iconbtn" data-action="close-sheet" aria-label="Close">${ICON.x}</button></div>
    <div class="seg">${tabs.map(([k, l]) => `<button data-action="af-tab" data-t="${k}" class="${AF.tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>${body}`;
  return `<div class="sheet-head"><h2>Add to <select id="afmeal" data-action="af-meal" style="width:auto;padding:6px 10px;display:inline-block">${MEALS.map(m => `<option ${m === AF.meal ? 'selected' : ''}>${m}</option>`).join('')}</select></h2>
    <button class="iconbtn" data-action="close-sheet" aria-label="Close">${ICON.x}</button></div>
    <div class="seg">${tabs.map(([k, l]) => `<button data-action="af-tab" data-t="${k}" class="${AF.tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>${body}`;
}

/* ----- food sources ----- */
function foodKey(f) { return f.source + ':' + (f.code || f.fdcId || f.name); }
function offToFood(p) {
  const n = p.nutriments || {};
  let kcal = n['energy-kcal_100g'];
  if (kcal == null && n['energy_100g'] != null) kcal = n['energy_100g'] / 4.184;
  if (kcal == null || !p.product_name) return null;
  const units = [{ label: 'g', g: 1 }];
  const sq = parseFloat(p.serving_quantity);
  if (sq > 0) units.push({ label: `serving (${p.serving_size || sq + ' g'})`, g: sq });
  units.push({ label: 'oz', g: 28.35 });
  return { source: 'off', code: p.code, name: p.product_name, brand: (p.brands || '').split(',')[0].trim(),
    per100: { kcal: +kcal, p: +n.proteins_100g || 0, c: +n.carbohydrates_100g || 0, f: +n.fat_100g || 0, s: +n.sugars_100g || 0, fi: +n.fiber_100g || 0 },
    units, defaultUnit: units.length > 2 ? 1 : 0, defaultAmount: units.length > 2 ? 1 : 100 };
}
const OFF_FIELDS = 'code,product_name,brands,nutriments,serving_size,serving_quantity';
async function offSearch(q) {
  // Open Food Facts search returns product codes; nutrition comes from the product endpoint.
  const res = await fetch(`https://search.openfoodfacts.org/search?q=${encodeURIComponent(q)}&page_size=10&fields=code`);
  if (!res.ok) throw new Error('off');
  const codes = ((await res.json()).hits || []).map(h => h.code).filter(Boolean).slice(0, 8);
  const got = await Promise.allSettled(codes.map(c => fetch(`https://world.openfoodfacts.org/api/v2/product/${c}.json?fields=${OFF_FIELDS}`)
    .then(r => r.json()).then(j => (j.status === 1 && j.product ? offToFood(j.product) : null))));
  return got.filter(g => g.status === 'fulfilled' && g.value).map(g => g.value);
}
async function offBarcode(code) {
  for (const c of [code, code.length === 12 ? '0' + code : null].filter(Boolean)) {
    const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${c}.json?fields=${OFF_FIELDS}`);
    if (!res.ok) continue;
    const j = await res.json();
    if (j.status === 1 && j.product) { const f = offToFood(j.product); if (f) { f.code = code; return f; } }
  }
  return null;
}
function usdaNutrient(list, ids) {
  for (const id of ids) { const x = list.find(n => n.nutrientId === id || String(n.nutrientNumber) === String(id)); if (x && x.value != null) return { v: +x.value, u: (x.unitName || '').toUpperCase() }; }
  return null;
}
function usdaToFood(it) {
  const L = it.foodNutrients || [];
  let e = usdaNutrient(L, [1008, 2047, 2048, 208]);
  if (!e) { const kj = usdaNutrient(L, [1062]); if (kj) e = { v: kj.v / 4.184 }; }
  if (!e) return null;
  const g = ids => (usdaNutrient(L, ids) || { v: 0 }).v;
  const units = [{ label: 'g', g: 1 }];
  if (it.servingSize && /^(g|grm|gram)/i.test(it.servingSizeUnit || '')) units.push({ label: `serving (${it.householdServingFullText ? it.householdServingFullText + ', ' : ''}${r0(it.servingSize)} g)`, g: +it.servingSize });
  (it.foodMeasures || []).slice(0, 4).forEach(m => { if (m.gramWeight > 0 && m.disseminationText && !/^quantity not specified/i.test(m.disseminationText)) units.push({ label: `${m.disseminationText} (${r0(m.gramWeight)} g)`, g: +m.gramWeight }); });
  units.push({ label: 'oz', g: 28.35 });
  const name = it.description ? it.description.charAt(0) + it.description.slice(1).toLowerCase() : 'Food';
  return { source: 'usda', fdcId: it.fdcId, code: it.gtinUpc || null, name, brand: it.brandName || it.brandOwner || '',
    per100: { kcal: e.v, p: g([1003, 203]), c: g([1005, 205]), f: g([1004, 204]), s: g([2000, 1063, 269]), fi: g([1079, 291]) },
    units, defaultUnit: units.length > 2 ? 1 : 0, defaultAmount: units.length > 2 ? 1 : 100, generic: it.dataType !== 'Branded' };
}
async function usdaSearch(q, branded = true) {
  const key = DB.settings.usdaKey || 'DEMO_KEY';
  const types = branded ? 'Foundation,SR%20Legacy,Survey%20(FNDDS),Branded' : 'Foundation,SR%20Legacy,Survey%20(FNDDS)';
  const res = await fetch(`https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${encodeURIComponent(key)}&query=${encodeURIComponent(q)}&pageSize=25&dataType=${types}`);
  if (res.status === 429 || res.status === 403) throw new Error('usda-limit');
  if (!res.ok) throw new Error('usda');
  const j = await res.json(); return (j.foods || []).map(usdaToFood).filter(Boolean);
}
async function doSearch(q) {
  AF.q = q; AF.loading = true; AF.err = ''; AF.results = []; rerenderSheet();
  const ql = q.toLowerCase();
  const local = Object.values(DB.foods).filter(f => (f.name + ' ' + (f.brand || '')).toLowerCase().includes(ql));
  const [u, o] = await Promise.allSettled([usdaSearch(q), offSearch(q)]);
  const usda = u.status === 'fulfilled' ? u.value : [], off = o.status === 'fulfilled' ? o.value : [];
  const seen = new Set(local.map(foodKey));
  const merged = [...local, ...usda.filter(f => f.generic), ...usda.filter(f => !f.generic).slice(0, 10), ...off.slice(0, 10)]
    .filter(f => { const k = foodKey(f); if (seen.has(k) && !local.includes(f)) return false; seen.add(k); return true; });
  AF.results = merged; AF.loading = false;
  if (!merged.length) AF.err = (u.status === 'rejected' && String(u.reason).includes('limit'))
    ? 'USDA search limit reached. Add your free USDA key in Settings.' : (u.status === 'rejected' && o.status === 'rejected') ? 'No connection. Your saved foods still work offline.' : 'No matches. Try fewer words, or create the food in My foods.';
  rerenderSheet();
}
async function findByBarcode(code) {
  code = String(code).replace(/\D/g, '');
  if (!code) return null;
  const local = Object.values(DB.foods).find(f => f.code && f.code.replace(/^0+/, '') === code.replace(/^0+/, ''));
  if (local) return local;
  let f = await offBarcode(code);
  if (!f) { const list = await usdaSearch(code).catch(() => []); f = list.find(x => x.code && x.code.replace(/^0+/, '') === code.replace(/^0+/, '')) || null; }
  return f;
}
async function lookupBarcode(code) {
  code = String(code).replace(/\D/g, '');
  if (!code) return;
  toast('Looking up ' + code + '…');
  try {
    const f = await findByBarcode(code);
    if (f) return openFoodDetail(f);
    toast('Not found. Create it once and it will scan next time.', 3200);
    openFoodEditor({ code });
  } catch (e) { toast('Lookup failed. Check your connection.'); }
}

/* ----- barcode scanner ----- */
let scanner = null, scanStream = null;
function scanHints() {
  const Z = window.ZXing, hints = new Map();
  hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, [Z.BarcodeFormat.EAN_13, Z.BarcodeFormat.EAN_8, Z.BarcodeFormat.UPC_A, Z.BarcodeFormat.UPC_E, Z.BarcodeFormat.CODE_128]);
  hints.set(Z.DecodeHintType.TRY_HARDER, true);
  return hints;
}
function startScanner() {
  // Ask for the camera right away, inside the tap, which iPhone home screen apps require.
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { scanMsg('Live camera is not available here. Use "Take a photo" or type the number.'); return; }
  const ask = navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
  ask.then(stream => {
    const vid = $('#scanvid');
    if (!vid || AF.tab !== 'scan') { stream.getTracks().forEach(t => t.stop()); return; }
    scanStream = stream;
    if (!window.ZXing) { scanMsg('Scanner failed to load. Use "Take a photo" or type the number.'); return; }
    scanner = new window.ZXing.BrowserMultiFormatReader(scanHints(), 250);
    let done = false;
    scanner.decodeFromStream(stream, vid, res => {
      if (res && !done) { done = true; const code = res.getText(); stopScanner(); closeSheet(); lookupBarcode(code); }
    }).catch(() => scanMsg('Live scanning stopped. Use "Take a photo" or type the number.'));
  }).catch(e => {
    scanMsg(e && e.name === 'NotAllowedError'
      ? 'Camera access is off for J2J. Use "Take a photo" below, or turn it on: iPhone Settings > Apps > Safari > Camera > Allow, then reopen J2J.'
      : 'Live camera unavailable. Use "Take a photo" or type the number.');
  });
}
function scanMsg(t) { const m = $('#scanmsg'); if (m) m.textContent = t; }
async function decodePhoto(file, onCode) {
  if (!window.ZXing) return toast('Scanner failed to load. Type the number instead.');
  toast('Reading barcode\u2026');
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const reader = new window.ZXing.BrowserMultiFormatReader(scanHints());
    let text = null;
    for (const max of [1600, 1000, 2400]) { // try a few sizes; phone photos are huge
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      try { text = (await reader.decodeFromImageUrl(c.toDataURL('image/jpeg', 0.92))).getText(); break; } catch (e) {}
    }
    if (!text) return toast('Could not read that barcode. Try again closer, in good light, or type the number.', 3500);
    if (onCode) return onCode(text);
    stopScanner(); closeSheet(); lookupBarcode(text);
  } catch (e) { toast('Could not open that photo.'); }
  finally { URL.revokeObjectURL(url); }
}
function stopScanner() {
  try { scanner && scanner.reset(); } catch (e) {}
  if (scanStream) { scanStream.getTracks().forEach(t => t.stop()); scanStream = null; }
  scanner = null;
}

/* ----- food detail (amount + add) ----- */
const FD = { food: null, unit: 0, amount: 1, meal: 'Breakfast', entryId: null, target: 'diary' };
function openFoodDetail(food, entry) {
  FD.food = food; FD.entryId = entry ? entry.id : null; FD.target = entry ? 'diary' : AF.target;
  FD.meal = entry ? entry.meal : AF.meal || guessMeal();
  if (entry) { const ui = food.units.findIndex(u => u.label === entry.unit); FD.unit = ui >= 0 ? ui : 0; FD.amount = entry.amount; }
  else { FD.unit = food.defaultUnit || 0; FD.amount = food.defaultAmount || 1; }
  openSheet(renderFoodDetail, { stack: true });
}
function fdGrams() { return (+FD.amount || 0) * FD.food.units[FD.unit].g; }
function renderFoodDetail() {
  const f = FD.food, n = scale(f.per100, fdGrams());
  return `<div class="grab"></div><div class="sheet-head"><h2>${esc(f.name)}</h2><button class="iconbtn" data-action="close-sheet" aria-label="Close">${ICON.x}</button></div>
    ${f.brand ? `<div class="muted" style="margin:-8px 0 10px">${esc(f.brand)}</div>` : ''}
    <div class="macro-tiles" id="fd-tiles">${fdTiles(n)}</div>
    <div class="grid2"><div class="field"><label>Amount</label><input id="fd-amt" inputmode="decimal" value="${esc(FD.amount)}" data-action="fd-amt"></div>
    <div class="field"><label>Unit</label><select id="fd-unit" data-action="fd-unit">${f.units.map((u, i) => `<option value="${i}" ${i === FD.unit ? 'selected' : ''}>${esc(u.label)}</option>`).join('')}</select></div></div>
    ${FD.target === 'dish' ? '' : `<div class="field"><label>Meal</label><select id="fd-meal" data-action="fd-meal">${MEALS.map(m => `<option ${m === FD.meal ? 'selected' : ''}>${m}</option>`).join('')}</select></div>`}
    <div class="muted small" id="fd-extra" style="margin-bottom:12px">${fdExtra(n)}</div>
    <div class="btnrow">${FD.entryId ? '<button class="btn danger" data-action="delete-entry">Delete</button>' : ''}
    <button class="btn primary" data-action="save-entry">${FD.target === 'dish' ? 'Add to dish' : FD.entryId ? 'Save' : 'Add to diary'}</button></div>
    ${f.custom ? '<button class="addrow" style="margin-top:8px" data-action="edit-custom">Edit this food</button>' : ''}
    <div class="muted small" style="margin-top:12px">Source: ${f.source === 'usda' ? 'USDA FoodData Central' : f.source === 'off' ? 'Open Food Facts (ODbL)' : 'Your food'}</div>`;
}
const fdTiles = n => `<div class="tile"><b class="num">${fmt(n.kcal)}</b><span>kcal</span></div><div class="tile"><b class="num" style="color:var(--protein)">${r1(n.p)}</b><span>protein</span></div>
  <div class="tile"><b class="num" style="color:var(--carbs)">${r1(n.c)}</b><span>carbs</span></div><div class="tile"><b class="num" style="color:var(--fat)">${r1(n.f)}</b><span>fat</span></div>`;
const fdExtra = n => `Sugar ${r1(n.s)} g · Fiber ${r1(n.fi)} g` + (FD.food.custom && FD.food.units.length === 1 ? '' : ` · ${r0(fdGrams())} g total`);
function updateFdLive() { const n = scale(FD.food.per100, fdGrams()); $('#fd-tiles').innerHTML = fdTiles(n); $('#fd-extra').textContent = fdExtra(n); }
function rememberFood(f) {
  const k = foodKey(f); const prev = DB.foods[k] || {};
  DB.foods[k] = Object.assign({}, f, { last: Date.now(), uses: (prev.uses || 0) + 1 });
  // keep the library from growing forever
  const keys = Object.keys(DB.foods);
  if (keys.length > 600) keys.map(k2 => DB.foods[k2]).filter(x => !x.custom).sort((a, b) => (a.last || 0) - (b.last || 0)).slice(0, 100).forEach(x => delete DB.foods[foodKey(x)]);
}
function saveEntry() {
  const f = FD.food, grams = fdGrams();
  if (!(grams > 0)) return toast('Enter an amount.');
  if (FD.target === 'dish' && S.dish) {
    S.dish.items.push({ id: uid(), name: f.name, brand: f.brand || '', amount: +FD.amount, unit: f.units[FD.unit].label, grams: f.custom && f.units.length === 1 ? 0 : grams, /* no real weight known */ n: scale(f.per100, grams) });
    rememberFood(f); save(); backToDish(); toast(`Added ${f.name}`); return;
  }
  const entry = { id: FD.entryId || uid(), meal: FD.meal, name: f.name, brand: f.brand || '', amount: +FD.amount, unit: f.units[FD.unit].label, grams, foodKey: foodKey(f), n: scale(f.per100, grams) };
  const list = DB.diary[S.date] = DB.diary[S.date] || [];
  const i = list.findIndex(e => e.id === entry.id);
  if (i >= 0) list[i] = entry; else list.push(entry);
  rememberFood(f); save(); closeAllSheets(); toast(FD.entryId ? 'Saved' : `Added to ${FD.meal}`); render();
}

/* ----- custom food editor ----- */
let editingFood = null;
function openFoodEditor(seed = {}) {
  editingFood = seed;
  const s = seed.per100 && seed.units ? (() => { const u = seed.units[seed.defaultUnit || 0]; const n = scale(seed.per100, u.g); return { ...n, label: seed.servingLabel || '1 serving', g: seed.servingG || '' }; })() : { label: '1 serving', g: '' };
  openSheet(() => `<div class="grab"></div><div class="sheet-head"><h2>${seed.custom ? 'Edit food' : 'Create a food'}</h2><button class="iconbtn" data-action="close-sheet" aria-label="Close">${ICON.x}</button></div>
    <div class="muted small" style="margin-bottom:8px">Fill it in automatically:</div>
    <div class="btnrow" style="margin-bottom:6px"><label class="btn">Scan barcode<input type="file" accept="image/*" capture="environment" data-action="cf-photo-barcode" hidden></label>
      <label class="btn">Read label photo<input type="file" accept="image/*" capture="environment" data-action="cf-photo-label" hidden></label></div>
    <div class="muted small" id="cf-msg" style="margin-bottom:10px;min-height:1em">Photo the Nutrition Facts panel straight on, in good light.</div>
    <form data-action="save-custom">
    <div class="field"><label>Name</label><input id="cf-name" value="${esc(seed.name || '')}" required></div>
    <div class="grid2"><div class="field"><label>Brand (optional)</label><input id="cf-brand" value="${esc(seed.brand || '')}"></div>
    <div class="field"><label>Barcode (optional)</label><div style="display:flex;gap:6px"><input id="cf-code" inputmode="numeric" value="${esc(seed.code || '')}" style="flex:1;min-width:0"><button type="button" class="btn sm" data-action="cf-lookup" style="height:auto">Fill</button></div></div>
    <div class="field"><label>Serving name</label><input id="cf-sl" value="${esc(s.label)}"></div>
    <div class="field"><label>Serving size in g (optional)</label><input id="cf-sg" inputmode="decimal" value="${esc(s.g)}"></div></div>
    <div class="muted small" style="margin-bottom:8px">Nutrition per serving, from the label:</div>
    <div class="grid2">${[['kcal', 'Calories'], ['p', 'Protein (g)'], ['c', 'Carbs (g)'], ['f', 'Fat (g)'], ['s', 'Sugar (g)'], ['fi', 'Fiber (g)']].map(([k, l]) =>
      `<div class="field"><label>${l}</label><input id="cf-${k}" inputmode="decimal" value="${s[k] != null ? r1(s[k]) : ''}"></div>`).join('')}</div>
    <button class="btn primary block" type="submit">Save food</button></form>`, { stack: true });
}
function saveCustomFood() {
  const v = id => $('#cf-' + id).value.trim();
  const name = v('name'); if (!name) return toast('Give it a name.');
  const sg = parseFloat(v('sg'));
  const per = {}; NKEYS.forEach(k => (per[k] = parseFloat(v(k)) || 0));
  const g = sg > 0 ? sg : 100; // without a gram weight, treat 1 serving as the unit
  const per100 = {}; NKEYS.forEach(k => (per100[k] = per[k] * 100 / g));
  const units = [{ label: v('sl') || '1 serving', g }];
  if (sg > 0) units.push({ label: 'g', g: 1 }, { label: 'oz', g: 28.35 });
  const old = editingFood && editingFood.custom ? foodKey(editingFood) : null;
  const f = { source: 'mine', custom: true, code: v('code') || null, name, brand: v('brand'), per100, units, defaultUnit: 0, defaultAmount: 1, servingLabel: v('sl'), servingG: sg > 0 ? sg : '' };
  f.fdcId = old ? editingFood.fdcId : uid();
  if (old && old !== foodKey(f)) delete DB.foods[old];
  rememberFood(f); save(); closeSheet(); toast('Food saved');
  if (!old) openFoodDetail(f); else rerenderSheet();
}

/* ----- fill a food from a barcode or a label photo ----- */
function cfMsg(t) { const m = $('#cf-msg'); if (m) m.textContent = t; }
function setCf(id, v) { const el = $('#cf-' + id); if (el && v != null && v !== '') el.value = v; }
async function fillFromBarcode(code) {
  code = String(code || '').replace(/\D/g, '');
  if (!code) return cfMsg('Type or scan a barcode first.');
  cfMsg('Looking up ' + code + '…');
  try {
    const f = await findByBarcode(code);
    if (!f) { setCf('code', code); return cfMsg('Not in the food databases. Use "Read label photo" or type the numbers.'); }
    const su = f.units.find(u => /^serving/i.test(u.label));
    const g = su ? su.g : 100, n = scale(f.per100, g);
    setCf('name', f.name); setCf('brand', f.brand); setCf('code', code);
    setCf('sl', su ? su.label.replace(/^serving \(?/, '').replace(/\)$/, '') || '1 serving' : '100 g'); setCf('sg', r1(g));
    NKEYS.forEach(k => setCf(k, r1(n[k])));
    cfMsg(`Filled from ${f.source === 'usda' ? 'USDA' : f.source === 'off' ? 'Open Food Facts' : 'your foods'}. Check it, then Save food.`);
  } catch (e) { cfMsg('Lookup failed. Check your connection.'); }
}
let ocrWorker = null;
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.crossOrigin = 'anonymous'; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
async function readLabelPhoto(file) {
  cfMsg('Reading the label… the first time takes about 20 seconds.');
  const url = URL.createObjectURL(file);
  try {
    if (!window.Tesseract) await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
    if (!ocrWorker) ocrWorker = await window.Tesseract.createWorker('eng');
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const k = Math.min(1, 1800 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    const g = c.getContext('2d'); g.filter = 'grayscale(1) contrast(1.4)'; g.drawImage(img, 0, 0, c.width, c.height);
    const { data } = await ocrWorker.recognize(c);
    const L = parseLabel(data.text || '');
    const got = Object.keys(L).filter(x => L[x] != null);
    if (!got.length) return cfMsg('Could not read numbers from that photo. Try again closer and straight on, or type them in.');
    if (L.sg) { setCf('sg', L.sg); setCf('sl', L.sl || `1 serving`); }
    NKEYS.forEach(k2 => setCf(k2, L[k2]));
    cfMsg(`Read ${got.length} values from the label. Please check them against the package, then Save food.`);
  } catch (e) { cfMsg('Label reader could not load. Check your connection, or type the numbers.'); }
  finally { URL.revokeObjectURL(url); }
}
function parseLabel(raw) {
  let t = ' ' + raw.toLowerCase().replace(/\r/g, '').replace(/[|]/g, ' ').replace(/,(\d)/g, '.$1') + ' ';
  t = t.replace(/(\s)[o](\s?m?g\b)/g, '$10$2').replace(/(\d)[o](\s?m?g\b)/g, '$10$2').replace(/(\d)\s+(\d)(\s?g\b)/g, '$1$2$3');
  const num = (re) => {
    const m = t.match(re); if (!m) return null;
    let v = m[1]; const hadG = !!m[2];
    if (!hadG && v.length > 1 && v.endsWith('9') && !v.includes('.')) v = v.slice(0, -1); // "5g" often reads as "59"
    const n = parseFloat(v); return isNaN(n) ? null : n;
  };
  const G = '[^\\d\\n]{0,12}?(\\d+(?:\\.\\d+)?)\\s?(g)?(?![a-z])';
  const out = {};
  out.kcal = (t.match(/calories[^\d\n]{0,15}(\d{1,4})/) || [])[1] ? +t.match(/calories[^\d\n]{0,15}(\d{1,4})/)[1] : null;
  out.f = num(new RegExp('total\\s*fat' + G)) ?? num(new RegExp('\\bfat' + G));
  out.c = num(new RegExp('total\\s*carb[a-z.]*' + G)) ?? num(new RegExp('carbohydrate[a-z]*' + G));
  out.s = num(new RegExp('total\\s*sugars?' + G)) ?? num(new RegExp('(?:^|[^d]\\s)sugars?' + G));
  out.fi = num(new RegExp('(?:dietary\\s*)?fib(?:er|re)' + G));
  out.p = num(new RegExp('protein' + G));
  const svLine = (t.match(/serving\s*size[^\n]*/) || [''])[0];
  const sv = svLine.match(/\((\d+(?:\.\d+)?)\s?g\b/) || svLine.match(/\((\d{2,4})9\)/) || svLine.match(/(\d+(?:\.\d+)?)\s?g\b/);
  if (sv) { out.sg = +sv[1]; const lab = t.match(/serving\s*size\s*([^\n(]*)/); out.sl = lab && lab[1].trim() ? lab[1].trim().replace(/\s+/g, ' ').slice(0, 30) : null; }
  Object.keys(out).forEach(k => { if (out[k] == null) delete out[k]; });
  return out;
}

/* ----- dishes (recipes) ----- */
function openDishEditor(food) {
  S.dish = food && food.dish ? { food, name: food.name, servings: food.dish.servings, items: JSON.parse(JSON.stringify(food.dish.items)) } : { food: null, name: '', servings: 1, items: [] };
  openSheet(renderDishEditor, { full: true, dish: true, stack: true, onClose: () => { AF.target = 'diary'; } });
}
function backToDish() {
  while (sheets.length && !sheets[sheets.length - 1].opts.dish) closeSheet();
  AF.target = 'dish'; rerenderSheet();
}
function dishTotalsHtml() {
  const d = S.dish, tot = sumN(d.items), sv = Math.max(1, +d.servings || 1), per = {}; NKEYS.forEach(k => (per[k] = tot[k] / sv));
  const tiles = n => `<div class="tile"><b class="num">${fmt(n.kcal)}</b><span>kcal</span></div><div class="tile"><b class="num" style="color:var(--protein)">${r1(n.p)}</b><span>protein</span></div>
    <div class="tile"><b class="num" style="color:var(--carbs)">${r1(n.c)}</b><span>carbs</span></div><div class="tile"><b class="num" style="color:var(--fat)">${r1(n.f)}</b><span>fat</span></div>`;
  return `<div class="muted small">Per serving (${sv} serving${sv > 1 ? 's' : ''})</div><div class="macro-tiles" style="margin-top:6px">${tiles(per)}</div>
    <div class="muted small">Whole dish: ${fmt(tot.kcal)} kcal · P ${r0(tot.p)} · C ${r0(tot.c)} · F ${r0(tot.f)} · Sugar ${r0(tot.s)}</div>`;
}
function renderDishEditor() {
  const d = S.dish;
  return `<div class="sheet-head"><button class="iconbtn" data-action="close-sheet" aria-label="Close">${ICON.x}</button><h2>${d.food ? 'Edit dish' : 'Create a dish'}</h2><button class="btn sm primary" data-action="save-dish">Save</button></div>
    <div class="grid2"><div class="field"><label>Dish name</label><input data-dbind="name" value="${esc(d.name)}" placeholder="e.g. Chicken rice bowl"></div>
    <div class="field"><label>Servings it makes</label><input data-dbind="servings" inputmode="decimal" value="${esc(d.servings)}"></div></div>
    <div class="card" style="background:var(--card2)"><h2>Ingredients</h2>
      ${d.items.length ? `<div class="list">${d.items.map(x => `<div class="item"><div class="main"><div class="title">${esc(x.name)}</div><div class="sub">${esc(`${r1(x.amount)} ${x.unit}`)} · P${r0(x.n.p)} C${r0(x.n.c)} F${r0(x.n.f)}</div></div>
        <div class="right">${fmt(x.n.kcal)}</div><button class="iconbtn" data-action="dish-del" data-id="${x.id}" aria-label="Remove ingredient" style="color:var(--danger)">${ICON.x}</button></div>`).join('')}</div>`
        : '<div class="muted small" style="margin-bottom:6px">Add each ingredient. Scan its barcode, search for it, or pick one you saved.</div>'}
      <div class="grid2" style="margin-top:10px"><button class="btn primary" data-action="dish-add" data-t="scan">Scan barcode</button><button class="btn" data-action="dish-add" data-t="search">Search</button>
        <button class="btn" data-action="dish-add" data-t="mine">My foods / label</button><button class="btn" data-action="dish-add" data-t="quick">Quick add</button></div></div>
    <div class="card" style="background:var(--card2)" id="dish-totals">${dishTotalsHtml()}</div>
    ${d.food ? '<button class="btn danger block" data-action="delete-dish">Delete dish</button>' : ''}`;
}
function saveDish() {
  const d = S.dish, name = (d.name || '').trim();
  if (!name) return toast('Give the dish a name.');
  if (!d.items.length) return toast('Add at least one ingredient.');
  const sv = Math.max(0.25, parseFloat(d.servings) || 1), tot = sumN(d.items);
  const realGrams = d.items.every(x => x.grams > 0), totalG = d.items.reduce((a, x) => a + (x.grams || 0), 0);
  const servG = realGrams ? totalG / sv : 100; // without real weights, 1 serving is the unit
  const per100 = {}; NKEYS.forEach(k => (per100[k] = tot[k] / sv * 100 / servG));
  const units = [{ label: 'serving', g: servG }];
  if (realGrams) units.push({ label: 'g', g: 1 }, { label: 'oz', g: 28.35 });
  const old = d.food ? foodKey(d.food) : null;
  const f = { source: 'mine', custom: true, name, brand: 'Homemade', per100, units, defaultUnit: 0, defaultAmount: 1,
    dish: { servings: sv, items: d.items, realGrams }, fdcId: d.food ? d.food.fdcId : uid() };
  if (old && old !== foodKey(f)) delete DB.foods[old];
  rememberFood(f); save(); closeAllSheets(); AF.target = 'diary'; S.dish = null; render(); toast('Dish saved to My foods');
  openFoodDetail(f);
}

/* ---------- WORKOUT ---------- */
function lastSetsFor(name, beforeId) {
  for (let i = DB.sessions.length - 1; i >= 0; i--) {
    const s = DB.sessions[i]; if (s.id === beforeId) continue;
    const ex = s.exercises.find(e => e.name === name); if (ex && ex.sets.length) return ex.sets;
  }
  return null;
}
const e1rm = (w, r) => (+w || 0) * (1 + (+r || 0) / 30);
function bestE1rm(name, beforeIdx = DB.sessions.length) {
  let best = 0;
  for (let i = 0; i < beforeIdx; i++) { const ex = DB.sessions[i].exercises.find(e => e.name === name); if (ex) ex.sets.forEach(st => (best = Math.max(best, e1rm(st.w, st.r)))); }
  return best;
}
function viewWorkout() {
  const today = dkey(), r = routineFor(today);
  let html = `<div class="card"><h2>This week</h2><div class="list">${[1, 2, 3, 4, 5, 6, 0].map(d => {
    const rt = DB.routines.find(x => x.id === DB.schedule[d]);
    return `<div class="item"><div class="main"><div class="title">${DAYS[d]}${d === new Date().getDay() ? ' <span class="pill">today</span>' : ''}</div></div>
      <select data-action="sched" data-day="${d}" style="width:auto;padding:8px 10px">${['<option value="">Rest</option>', ...DB.routines.map(x => `<option value="${x.id}" ${rt && rt.id === x.id ? 'selected' : ''}>${esc(x.name)}</option>`)].join('')}</select></div>`;
  }).join('')}</div></div>`;
  html += `<div class="card"><h2>Routines <button class="link" data-action="new-routine">+ New</button></h2><div class="list">${DB.routines.map(rt => `
    <div class="item"><button class="main" style="text-align:left" data-action="edit-routine" data-id="${rt.id}"><div class="title">${esc(rt.name)}${r && r.id === rt.id ? ' <span class="pill">today</span>' : ''}</div>
      <div class="sub">${esc(rt.exercises.map(e => e.name).join(', '))}</div></button>
      <button class="btn sm primary" data-action="start-routine" data-id="${rt.id}">Start</button></div>`).join('')}</div>
    <button class="addrow" data-action="start-empty">+ Start an empty workout</button></div>`;
  const hist = DB.sessions.slice(-15).reverse();
  html += `<div class="card"><h2>History</h2>${hist.length ? `<div class="list">${hist.map(s => {
    const sets = s.exercises.reduce((a, e) => a + e.sets.length, 0), vol = s.exercises.reduce((a, e) => a + e.sets.reduce((b, x) => b + x.w * x.r, 0), 0);
    return `<button class="item" data-action="view-session" data-id="${s.id}"><div class="main"><div class="title">${esc(s.name)} ${s.prs && s.prs.length ? `<span class="pill pr">${s.prs.length} PR</span>` : ''}</div>
      <div class="sub">${esc(dateLabel(s.date))} · ${Math.round((s.end - s.start) / 60000)} min · ${sets} sets</div></div><div class="right">${fmt(vol)}<div class="muted small" style="font-weight:500">lb vol</div></div></button>`;
  }).join('')}</div>` : '<div class="empty">Finished workouts show up here.</div>'}</div>`;
  return html;
}
function startRoutine(id) {
  if (DB.active) { S.tab = 'workout'; render(); return toast('Finish or discard the current workout first.'); }
  const rt = DB.routines.find(r => r.id === id);
  DB.active = { id: uid(), routineId: rt ? rt.id : null, name: rt ? rt.name : 'Workout', start: Date.now(), date: dkey(),
    exercises: rt ? rt.exercises.map(e => ({ name: e.name, reps: e.reps, rest: e.rest, note: e.note || '', sets: Array.from({ length: +e.sets || 3 }, () => ({ w: '', r: '', done: false })) })) : [] };
  save(); S.tab = 'workout'; render(); requestWake();
}
function viewSession() {
  const a = DB.active;
  let html = a.exercises.map((ex, ei) => {
    const prev = lastSetsFor(ex.name, a.id) || [];
    return `<div class="ex"><div class="ex-head"><div class="title">${esc(ex.name)}</div><span class="pill">${esc(ex.reps || '')}${/[a-z]/i.test(ex.reps || '') ? '' : ' reps'} · ${ex.rest || 90}s rest</span>
      <button class="iconbtn" data-action="ex-menu" data-ei="${ei}" aria-label="Exercise options">⋯</button></div>
      ${ex.note ? `<div class="muted small" style="margin:-4px 0 6px">${esc(ex.note)}</div>` : ''}
      <table class="sets"><thead><tr><th>Set</th><th>Previous</th><th>lb</th><th>Reps</th><th></th></tr></thead><tbody>
      ${ex.sets.map((st, si) => { const p = prev[si]; return `<tr class="${st.done ? 'done' : ''}"><td><b>${si + 1}</b></td>
        <td class="prev">${p ? `${r1(p.w)} × ${p.r}` : '–'}</td>
        <td><input inputmode="decimal" data-bind="w" data-ei="${ei}" data-si="${si}" value="${esc(st.w)}" placeholder="${p ? r1(p.w) : ''}"></td>
        <td><input inputmode="numeric" data-bind="r" data-ei="${ei}" data-si="${si}" value="${esc(st.r)}" placeholder="${p ? p.r : String(ex.reps || '').split('-')[0]}"></td>
        <td><button class="check" data-action="toggle-set" data-ei="${ei}" data-si="${si}" aria-label="Complete set">${ICON.check}</button></td></tr>`; }).join('')}
      </tbody></table>
      <div class="btnrow" style="margin-top:8px"><button class="btn sm" data-action="add-set" data-ei="${ei}">+ Add set</button><button class="btn sm" data-action="remove-set" data-ei="${ei}">− Remove set</button></div></div>`;
  }).join('');
  html += `<button class="btn block" data-action="pick-exercise" data-mode="session" style="margin-bottom:10px">+ Add exercise</button>
    <button class="btn block danger" data-action="discard-workout">Discard workout</button>`;
  return html;
}
function tickElapsed() {
  const el = $('#elapsed'); if (!el || !DB.active) return;
  const s = Math.floor((Date.now() - DB.active.start) / 1000);
  el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
function toggleSet(ei, si) {
  const ex = DB.active.exercises[ei], st = ex.sets[si];
  if (!st.done) {
    const p = (lastSetsFor(ex.name, DB.active.id) || [])[si];
    if (st.w === '' && p) st.w = p.w;
    if (st.r === '') st.r = p ? p.r : (String(ex.reps || '').split('-')[0] || '');
    if (st.r === '' || isNaN(+st.r)) return toast('Enter reps first.');
    if (st.w === '') st.w = 0;
    st.done = true; startRest(ex.rest || 90);
  } else st.done = false;
  save(); render();
}
/* rest timer */
let audioCtx = null;
function startRest(sec) {
  S.restTotal = sec; S.restEnd = Date.now() + sec * 1000;
  try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch (e) {}
  renderRest();
}
function beep() {
  if (!audioCtx) return;
  [0, .25, .5].forEach(t => { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.frequency.value = 880; g.gain.value = .15; o.connect(g); g.connect(audioCtx.destination); o.start(audioCtx.currentTime + t); o.stop(audioCtx.currentTime + t + .15); });
}
function renderRest() {
  let el = $('#rest');
  if (!S.restEnd || S.tab !== 'workout' || !DB.active) { if (el) el.remove(); return; }
  const left = Math.max(0, Math.ceil((S.restEnd - Date.now()) / 1000));
  if (!el) { el = document.createElement('div'); el.id = 'rest'; el.className = 'rest'; document.body.appendChild(el);
    el.innerHTML = `<div><div class="muted small">Rest</div><div class="time" id="rest-time"></div></div><div style="flex:1"><div class="bar"><i id="rest-bar" style="background:var(--accent)"></i></div></div>
      <button class="btn sm" data-action="rest-adj" data-d="-15">−15</button><button class="btn sm" data-action="rest-adj" data-d="15">+15</button><button class="btn sm primary" data-action="rest-skip">Skip</button>`; }
  $('#rest-time').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  $('#rest-bar').style.width = (S.restTotal ? (left / S.restTotal) * 100 : 0) + '%';
  if (left === 0) { S.restEnd = 0; beep(); toast('Rest over. Next set!'); el.remove(); }
}
setInterval(() => { if (S.restEnd) renderRest(); tickElapsed(); }, 500);
async function requestWake() { try { if ('wakeLock' in navigator && !S.wakeLock) { S.wakeLock = await navigator.wakeLock.request('screen'); S.wakeLock.addEventListener('release', () => (S.wakeLock = null)); } } catch (e) {} }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && DB.active) requestWake(); });

function finishWorkout() {
  const a = DB.active;
  const exercises = a.exercises.map(e => ({ name: e.name, sets: e.sets.filter(s => s.done).map(s => ({ w: +s.w || 0, r: +s.r || 0 })) })).filter(e => e.sets.length);
  if (!exercises.length) { if (confirm('No sets are checked off. Discard this workout?')) { DB.active = null; S.restEnd = 0; save(); render(); } return; }
  const prs = [];
  exercises.forEach(e => { const prev = bestE1rm(e.name); const best = Math.max(...e.sets.map(s => e1rm(s.w, s.r))); if (prev > 0 && best > prev + 0.01) prs.push({ name: e.name, e1rm: r1(best) }); });
  const sess = { id: a.id, routineId: a.routineId, name: a.name, date: a.date, start: a.start, end: Date.now(), exercises, prs };
  DB.sessions.push(sess); DB.active = null; S.restEnd = 0; save();
  if (S.wakeLock) { S.wakeLock.release().catch(() => {}); S.wakeLock = null; }
  render();
  const vol = exercises.reduce((x, e) => x + e.sets.reduce((y, s) => y + s.w * s.r, 0), 0);
  openSheet(() => `<div class="grab"></div><div class="sheet-head"><h2>Workout complete</h2><button class="iconbtn" data-action="close-sheet">${ICON.x}</button></div>
    <div class="grid3" style="margin-bottom:12px"><div class="tile"><b class="num">${Math.round((sess.end - sess.start) / 60000)}</b><span>minutes</span></div>
    <div class="tile"><b class="num">${exercises.reduce((x, e) => x + e.sets.length, 0)}</b><span>sets</span></div><div class="tile"><b class="num">${fmt(vol)}</b><span>lb volume</span></div></div>
    ${prs.length ? `<h3 style="margin-bottom:6px">New personal records</h3><div class="list">${prs.map(p => `<div class="item"><div class="main"><div class="title">${esc(p.name)}</div></div><span class="pill pr">est. 1RM ${p.e1rm} lb</span></div>`).join('')}</div>` : '<div class="muted">Logged. Beat these numbers next time.</div>'}
    <button class="btn primary block" style="margin-top:14px" data-action="close-sheet">Done</button>`);
}
function viewSessionDetail(id) {
  const s = DB.sessions.find(x => x.id === id); if (!s) return;
  openSheet(() => `<div class="grab"></div><div class="sheet-head"><h2>${esc(s.name)}</h2><button class="iconbtn" data-action="close-sheet">${ICON.x}</button></div>
    <div class="muted" style="margin:-8px 0 10px">${esc(parseKey(s.date).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }))} · ${Math.round((s.end - s.start) / 60000)} min</div>
    ${s.exercises.map(e => `<div style="margin-bottom:10px"><b>${esc(e.name)}</b>${(s.prs || []).some(p => p.name === e.name) ? ' <span class="pill pr">PR</span>' : ''}<div class="muted small">${e.sets.map(x => `${r1(x.w)}×${x.r}`).join(' · ')}</div></div>`).join('')}
    <button class="btn danger block" data-action="delete-session" data-id="${s.id}">Delete workout</button>`);
}

/* routine editor */
let editingRoutine = null;
function openRoutineEditor(id) {
  const rt = id ? DB.routines.find(r => r.id === id) : null;
  editingRoutine = rt ? JSON.parse(JSON.stringify(rt)) : { id: uid(), name: 'New routine', exercises: [], isNew: true };
  openSheet(renderRoutineEditor, { full: true });
}
function renderRoutineEditor() {
  const r = editingRoutine;
  return `<div class="sheet-head"><button class="iconbtn" data-action="close-sheet">${ICON.x}</button><h2>Edit routine</h2><button class="btn sm primary" data-action="save-routine">Save</button></div>
    <div class="field"><label>Name</label><input data-rbind="name" value="${esc(r.name)}"></div>
    ${r.exercises.map((e, i) => `<div class="ex" style="background:var(--card2)"><div class="ex-head"><div class="title">${esc(e.name)}</div>
      <button class="iconbtn" data-action="r-move" data-i="${i}" data-d="-1" aria-label="Move up">${ICON.up}</button><button class="iconbtn" data-action="r-move" data-i="${i}" data-d="1" aria-label="Move down">${ICON.down}</button>
      <button class="iconbtn" data-action="r-del" data-i="${i}" aria-label="Remove">${ICON.x}</button></div>
      <div class="grid3"><div class="field"><label>Sets</label><input inputmode="numeric" data-rbind="sets" data-i="${i}" value="${e.sets}"></div>
      <div class="field"><label>Reps</label><input data-rbind="reps" data-i="${i}" value="${esc(e.reps)}"></div>
      <div class="field"><label>Rest (s)</label><input inputmode="numeric" data-rbind="rest" data-i="${i}" value="${e.rest}"></div></div></div>`).join('')}
    <button class="btn block" data-action="pick-exercise" data-mode="routine" style="margin-bottom:10px">+ Add exercise</button>
    ${r.isNew ? '' : '<button class="btn block danger" data-action="delete-routine">Delete routine</button>'}`;
}
function openExercisePicker(mode) {
  openSheet(() => `<div class="sheet-head"><h2>Add exercise</h2><button class="iconbtn" data-action="close-sheet">${ICON.x}</button></div>
    <form data-action="custom-ex" data-mode="${mode}" style="display:flex;gap:8px;margin-bottom:12px"><input id="cex" placeholder="Custom exercise name"><button class="btn" type="submit">Add</button></form>
    ${Object.entries(EXERCISES).map(([g, list]) => `<h3 class="muted small" style="margin:12px 0 2px;text-transform:uppercase;letter-spacing:.05em">${g}</h3>
      <div class="list">${list.map(n => `<button class="item" data-action="add-ex" data-mode="${mode}" data-name="${esc(n)}"><div class="main"><div class="title">${esc(n)}</div></div><span class="muted">+</span></button>`).join('')}</div>`).join('')}`, { full: true, stack: true });
}
function addExercise(mode, name) {
  name = name.trim(); if (!name) return;
  if (mode === 'routine') { editingRoutine.exercises.push({ name, sets: 3, reps: '8-12', rest: 90 }); closeSheet(); rerenderSheet(); }
  else { DB.active.exercises.push({ name, reps: '8-12', rest: 90, sets: [0, 0, 0].map(() => ({ w: '', r: '', done: false })) }); save(); closeSheet(); render(); }
}

/* ---------- PROGRESS ---------- */
function lineChart(points, opts = {}) {
  // points: [{x: index, y}], spans opts.n days
  const W = 340, H = 170, P = { l: 34, r: 8, t: 10, b: 22 };
  const ys = points.map(p => p.y).concat(opts.goal != null ? [opts.goal] : []).concat((opts.avg || []).map(p => p.y));
  if (!ys.length) return '';
  let lo = Math.min(...ys), hi = Math.max(...ys); const pad = Math.max(1, (hi - lo) * 0.15); lo = Math.floor(lo - pad); hi = Math.ceil(hi + pad);
  const X = i => P.l + (i / Math.max(1, opts.n - 1)) * (W - P.l - P.r), Y = v => P.t + (1 - (v - lo) / (hi - lo)) * (H - P.t - P.b);
  const ticks = [lo, (lo + hi) / 2, hi].map(v => `<text x="${P.l - 6}" y="${Y(v) + 4}" text-anchor="end">${r0(v)}</text><line x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1"/>`).join('');
  const goal = opts.goal != null ? `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(opts.goal)}" y2="${Y(opts.goal)}" stroke="var(--fat)" stroke-dasharray="4 4" stroke-width="1.5"/>` : '';
  const dots = points.map(p => `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="2.6" fill="var(--muted)"/>`).join('');
  const avg = (opts.avg || []).length > 1 ? `<path d="${opts.avg.map((p, i) => `${i ? 'L' : 'M'}${X(p.x)},${Y(p.y)}`).join('')}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` : '';
  const labels = `<text x="${P.l}" y="${H - 4}">${esc(opts.startLabel || '')}</text><text x="${W - P.r}" y="${H - 4}" text-anchor="end">${esc(opts.endLabel || '')}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || 'chart')}">${ticks}${goal}${dots}${avg}${labels}</svg>`;
}
function spark(vals) {
  if (vals.length < 2) return '';
  const W = 80, H = 26, lo = Math.min(...vals), hi = Math.max(...vals), rng = hi - lo || 1;
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><path d="${vals.map((v, i) => `${i ? 'L' : 'M'}${(i / (vals.length - 1)) * (W - 4) + 2},${H - 3 - ((v - lo) / rng) * (H - 6)}`).join('')}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/></svg>`;
}
function viewProgress() {
  const st = DB.settings, today = dkey(), N = 60;
  const start = addDays(today, -(N - 1));
  const pts = [], avg = [];
  for (let i = 0; i < N; i++) { const k = addDays(start, i); const w = DB.weights[k]; if (w) pts.push({ x: i, y: +w }); const a = weightAvg(k); if (a && pts.length) avg.push({ x: i, y: a }); }
  const lw = latestWeight(), a7 = weightAvg(today), a7prev = weightAvg(addDays(today, -7));
  const rate = a7 && a7prev ? a7 - a7prev : null;
  let html = `<div class="card"><h2>Weight <button class="link" data-action="log-weight">+ Log</button></h2>
    <div class="grid3" style="margin-bottom:10px"><div class="tile"><b class="num">${lw ? r1(lw) : '–'}</b><span>latest lb</span></div>
    <div class="tile"><b class="num">${rate != null ? (rate >= 0 ? '+' : '') + r1(rate) : '–'}</b><span>lb / week</span></div>
    <div class="tile"><b class="num">${st.goalWeight}</b><span>goal lb</span></div></div>
    ${pts.length ? `<div class="chart">${lineChart(pts, { n: N, avg, goal: st.goalWeight, startLabel: dateLabel(start), endLabel: 'Today', label: 'Body weight, last 60 days' })}</div>
      <div class="legend"><span><i style="background:var(--muted)"></i>Daily</span><span><i style="background:var(--accent)"></i>7-day average</span><span><i style="background:var(--fat)"></i>Goal</span></div>` : '<div class="empty">Log your weight each morning to see your trend.</div>'}
    ${rate != null ? `<div class="muted small" style="margin-top:8px">${cutting() ? (rate > -0.3 ? 'Losing slower than 0.5 lb/week. If this holds for 2 weeks, drop 100 to 150 kcal.' : rate < -1.5 ? 'Losing faster than 1.5 lb/week. If this holds for 2 weeks, add 100 to 150 kcal to protect muscle and performance.' : 'Right on pace to lean out.')
      : rate < 0.2 ? 'Gaining slower than 0.25 lb/week. If this holds for 2 weeks, add 100 to 150 kcal.' : rate > 0.8 ? 'Gaining faster than 0.75 lb/week. If this holds for 2 weeks, drop 100 to 150 kcal.' : 'Right on pace for a lean bulk.'}</div>` : ''}</div>`;
  // calories last 14 days
  const D = 14, W = 340, H = 150, P = { l: 34, r: 8, t: 10, b: 22 }, vals = [];
  for (let i = D - 1; i >= 0; i--) { const k = addDays(today, -i); vals.push({ k, v: dayEntries(k).length ? dayTotals(k).kcal : null }); }
  const mx = Math.max(st.kcal * 1.25, ...vals.map(x => x.v || 0)), bw = (W - P.l - P.r) / D;
  const Y = v => P.t + (1 - v / mx) * (H - P.t - P.b);
  const bars = vals.map((x, i) => x.v == null ? '' : `<rect x="${P.l + i * bw + 3}" y="${Y(x.v)}" width="${bw - 6}" height="${H - P.b - Y(x.v)}" rx="3" fill="${Math.abs(x.v - st.kcal) <= st.kcal * 0.1 ? 'var(--accent)' : 'var(--fat)'}"/>`).join('');
  const logged = vals.filter(x => x.v != null);
  html += `<div class="card"><h2>Calories, last 14 days</h2>${logged.length ? `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Daily calories vs target">
    <text x="${P.l - 6}" y="${Y(st.kcal) + 4}" text-anchor="end">${fmt(st.kcal)}</text>${bars}
    <line x1="${P.l}" x2="${W - P.r}" y1="${Y(st.kcal)}" y2="${Y(st.kcal)}" stroke="var(--text)" stroke-dasharray="4 4" stroke-width="1"/>
    <text x="${P.l}" y="${H - 4}">${esc(dateLabel(vals[0].k))}</text><text x="${W - P.r}" y="${H - 4}" text-anchor="end">Today</text></svg></div>
    <div class="legend"><span><i style="background:var(--accent)"></i>Within 10% of target</span><span><i style="background:var(--fat)"></i>Off target</span></div>
    <div class="muted small" style="margin-top:6px">Average ${fmt(logged.reduce((a, x) => a + x.v, 0) / logged.length)} kcal on ${logged.length} logged days.</div>` : '<div class="empty">Log food to see your daily calories here.</div>'}</div>`;
  // strength
  const lifts = {};
  DB.sessions.forEach(s => s.exercises.forEach(e => { const b = Math.max(...e.sets.map(x => e1rm(x.w, x.r))); if (b > 0) (lifts[e.name] = lifts[e.name] || []).push(b); }));
  const names = Object.keys(lifts).sort((a, b) => lifts[b].length - lifts[a].length).slice(0, 12);
  html += `<div class="card"><h2>Strength (estimated 1-rep max)</h2>${names.length ? `<div class="list">${names.map(n => `<div class="item"><div class="main"><div class="title">${esc(n)}</div>
    <div class="sub">${lifts[n].length} sessions</div></div>${spark(lifts[n])}<div class="right">${r0(Math.max(...lifts[n]))} lb</div></div>`).join('')}</div>` : '<div class="empty">Finish a workout to start tracking strength.</div>'}</div>`;
  // weight log
  const wk = Object.keys(DB.weights).sort().reverse().slice(0, 10);
  if (wk.length) html += `<div class="card"><h2>Recent weigh-ins</h2><div class="list">${wk.map(k => `<button class="item" data-action="log-weight" data-k="${k}"><div class="main"><div class="title">${esc(dateLabel(k))}</div></div><div class="right">${r1(DB.weights[k])} lb</div></button>`).join('')}</div></div>`;
  return html;
}

/* ---------- FAST FOOD SPENDING ---------- */
function money(n) { return (+n || 0).toLocaleString('en-US', { style: 'currency', currency: 'USD' }); }
function monthLabel(m) { const [y, mo] = m.split('-').map(Number); return new Date(y, mo - 1, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' }); }
function addMonths(m, n) { const [y, mo] = m.split('-').map(Number); const d = new Date(y, mo - 1 + n, 1); return dkey(d).slice(0, 7); }
function spendIn(m) { return (DB.spend || []).filter(e => e.date.slice(0, 7) === m); }
function viewSpend() {
  const m = S.month, list = spendIn(m), [y, mo] = m.split('-').map(Number);
  const today = dkey(), isCur = m === today.slice(0, 7), isFuture = m > today.slice(0, 7);
  const dim = new Date(y, mo, 0).getDate(), dayNow = isCur ? new Date().getDate() : dim;
  const total = list.reduce((a, e) => a + e.amount, 0);
  const todayTot = list.filter(e => e.date === today).reduce((a, e) => a + e.amount, 0);
  const budget = +DB.settings.spendBudget || 0;
  const avg = dayNow ? total / dayNow : 0;
  const defDate = isCur ? today : `${m}-${String(isFuture ? 1 : dim).padStart(2, '0')}`;
  const places = [...new Set((DB.spend || []).slice().reverse().map(e => e.place).filter(Boolean))].slice(0, 6);
  let html = `<div class="card"><div class="muted small">Spent on fast food in ${esc(monthLabel(m))}</div>
    <div class="money-hero num">${money(total)}</div>
    <div class="grid3" style="margin-top:12px">
      <div class="tile"><b class="num">${isCur ? money(todayTot) : list.length}</b><span>${isCur ? 'today' : 'purchases'}</span></div>
      <div class="tile"><b class="num">${money(avg)}</b><span>per day</span></div>
      <div class="tile"><b class="num">${isCur ? money(avg * dim) : money(total)}</b><span>${isCur ? 'on pace for' : 'month total'}</span></div></div>
    ${budget ? `<div class="macro" style="margin-top:14px"><div class="top"><b>Monthly budget</b><span class="num muted">${money(total)} / ${money(budget)}</span></div>
      <div class="bar ${total > budget ? 'over' : ''}"><i style="width:${Math.min(100, total / budget * 100)}%;background-color:${total > budget ? 'var(--sugar)' : 'var(--accent)'}"></i></div>
      <div class="muted small" style="margin-top:6px">${total > budget ? `${money(total - budget)} over budget` : `${money(budget - total)} left this month`}</div></div>` : ''}
    <button class="addrow" data-action="spend-budget" style="padding-top:10px">${budget ? 'Change monthly budget' : 'Set a monthly budget'}</button></div>`;
  html += `<div class="card"><h2>Add a purchase</h2><form data-action="spend-add">
    <div class="grid2"><div class="field"><label>Amount ($)</label><input id="sp-amt" inputmode="decimal" placeholder="12.50" autocomplete="off"></div>
    <div class="field"><label>Date</label><input id="sp-date" type="date" value="${defDate}"></div></div>
    <div class="field"><label>Where (optional)</label><input id="sp-place" placeholder="e.g. Chipotle" autocomplete="off"></div>
    ${places.length ? `<div class="placechips">${places.map(p => `<button type="button" data-action="spend-place" data-p="${esc(p)}">${esc(p)}</button>`).join('')}</div>` : ''}
    <button class="btn primary block" type="submit">Add</button></form></div>`;
  // running total chart
  if (list.length) {
    const W = 340, H = 150, P = { l: 44, r: 10, t: 10, b: 22 }, daily = Array(dim + 1).fill(0);
    list.forEach(e => (daily[+e.date.slice(8, 10)] += e.amount));
    const cum = []; let run = 0; for (let d = 1; d <= dayNow; d++) { run += daily[d]; cum.push({ d, v: run }); }
    const top = Math.max(budget, run, 1) * 1.1, X = d => P.l + ((d - 1) / Math.max(1, dim - 1)) * (W - P.l - P.r), Yv = v => P.t + (1 - v / top) * (H - P.t - P.b);
    const path = cum.map((p, i) => `${i ? 'L' : 'M'}${X(p.d)},${Yv(p.v)}`).join('');
    const bars = daily.map((v, d) => d && v ? `<rect x="${X(d) - 3}" y="${Yv(v)}" width="6" height="${H - P.b - Yv(v)}" rx="2" fill="var(--fat)" opacity=".75"/>` : '').join('');
    html += `<div class="card"><h2>Running total</h2><div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Fast food spending adding up through the month">
      <text x="${P.l - 6}" y="${Yv(0) + 4}" text-anchor="end">$0</text><text x="${P.l - 6}" y="${Yv(run) + 4}" text-anchor="end">${money(run).replace('.00', '')}</text>
      <line x1="${P.l}" x2="${W - P.r}" y1="${Yv(0)}" y2="${Yv(0)}" stroke="var(--line)"/>
      ${budget ? `<line x1="${P.l}" x2="${W - P.r}" y1="${Yv(budget)}" y2="${Yv(budget)}" stroke="var(--sugar)" stroke-dasharray="4 4" stroke-width="1.5"/>` : ''}
      ${bars}<path d="${path}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
      <text x="${P.l}" y="${H - 4}">${esc(monthLabel(m).split(' ')[0].slice(0, 3))} 1</text><text x="${W - P.r}" y="${H - 4}" text-anchor="end">${dim}</text></svg></div>
      <div class="legend"><span><i style="background:var(--accent)"></i>Month total so far</span><span><i style="background:var(--fat)"></i>Each day</span>${budget ? '<span><i style="background:var(--sugar)"></i>Budget</span>' : ''}</div></div>`;
  }
  // day by day list, newest first, with running month total
  const days = [...new Set(list.map(e => e.date))].sort();
  let run = 0; const running = {}; days.forEach(d => { run += list.filter(e => e.date === d).reduce((a, e) => a + e.amount, 0); running[d] = run; });
  html += `<div class="card"><h2>Day by day</h2>${days.length ? days.slice().reverse().map(d => {
    const items = list.filter(e => e.date === d), dt = items.reduce((a, e) => a + e.amount, 0);
    return `<div class="day-head"><b>${esc(dateLabel(d))}</b><span class="num"><b>${money(dt)}</b> <span class="muted small">· month ${money(running[d])}</span></span></div>
      <div class="list">${items.map(e => `<button class="item" data-action="edit-spend" data-id="${e.id}"><div class="main"><div class="title">${esc(e.place || 'Fast food')}</div></div><div class="right">${money(e.amount)}</div></button>`).join('')}</div>`;
  }).join('') : `<div class="empty">No fast food logged in ${esc(monthLabel(m))}.</div>`}</div>`;
  return html;
}
function openSpendEditor(id) {
  const e = (DB.spend || []).find(x => x.id === id); if (!e) return;
  openSheet(() => `<div class="grab"></div><div class="sheet-head"><h2>Edit purchase</h2><button class="iconbtn" data-action="close-sheet" aria-label="Close">${ICON.x}</button></div>
    <form data-action="spend-save" data-id="${e.id}"><div class="grid2"><div class="field"><label>Amount ($)</label><input id="se-amt" inputmode="decimal" value="${e.amount.toFixed(2)}"></div>
    <div class="field"><label>Date</label><input id="se-date" type="date" value="${e.date}"></div></div>
    <div class="field"><label>Where</label><input id="se-place" value="${esc(e.place || '')}"></div>
    <div class="btnrow"><button type="button" class="btn danger" data-action="delete-spend" data-id="${e.id}">Delete</button><button class="btn primary" type="submit">Save</button></div></form>`, { stack: true });
}
function parseMoney(v) { const n = parseFloat(String(v).replace(/[$,\s]/g, '')); return n > 0 ? Math.round(n * 100) / 100 : null; }

/* ---------- TASKS ---------- */
function tasksFor(k) { const wd = parseKey(k).getDay(); return (DB.tasks || []).filter(t => !t.days || !t.days.length || t.days.includes(wd)); }
function doneSet(k) { return new Set((DB.taskDone || {})[k] || []); }
function taskRow(t) {
  const done = doneSet(S.date).has(t.id);
  return `<button class="task ${done ? 'done' : ''}" data-action="toggle-task" data-id="${t.id}" role="checkbox" aria-checked="${done}"><span class="box">${ICON.check}</span><span class="label">${esc(t.text)}</span></button>`;
}
function taskStreak() {
  let n = 0;
  for (let i = 0; i < 400; i++) {
    const k = addDays(dkey(), -i), list = tasksFor(k); if (!list.length) continue;
    const d = doneSet(k), all = list.every(t => d.has(t.id));
    if (all) n++; else if (i === 0) continue; else break;
  }
  return n;
}
function viewTasks() {
  if (S.taskEdit) return viewTaskEdit();
  const list = tasksFor(S.date), d = doneSet(S.date), n = list.filter(t => d.has(t.id)).length, streak = taskStreak();
  let html = `<div class="card"><div class="meal-head"><h2 style="margin:0">${n} of ${list.length} done</h2>${streak ? `<span class="chip good">${streak} day${streak > 1 ? 's' : ''} in a row</span>` : ''}</div>
    <div class="bar" style="margin:10px 0 4px"><i style="width:${list.length ? n / list.length * 100 : 0}%;background-color:var(--accent)"></i></div>
    <div class="list">${list.map(taskRow).join('')}</div>
    ${!list.length ? '<div class="empty">No tasks for this day. Tap Edit list to add some.</div>' : ''}
    <button class="btn block" style="margin-top:12px" data-action="tasks-edit">Edit list</button></div>`;
  // last 7 days
  html += `<div class="card"><h2>Last 7 days</h2><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px">${[6, 5, 4, 3, 2, 1, 0].map(i => {
    const k = addDays(dkey(), -i), l = tasksFor(k), dd = doneSet(k), c = l.filter(t => dd.has(t.id)).length, full = l.length && c === l.length;
    return `<button class="tile" data-action="tasks-day" data-k="${k}" style="padding:8px 2px;${full ? 'background:rgba(62,224,143,.16)' : ''}"><b class="num" style="font-size:15px;${full ? 'color:var(--accent)' : ''}">${l.length ? c + '/' + l.length : '–'}</b><span>${DAYS[parseKey(k).getDay()]}</span></button>`;
  }).join('')}</div></div>`;
  return html;
}
function viewTaskEdit() {
  return `<div class="muted small" style="margin:4px 4px 10px">Changes apply to every day. Pick days to show a task only on those days; no days picked means every day.</div>
    ${(DB.tasks || []).map((t, i) => `<div class="card" style="padding:12px 14px"><div style="display:flex;gap:6px;align-items:center">
      <input data-tbind="${t.id}" value="${esc(t.text)}" aria-label="Task name" style="flex:1;min-width:0">
      <button class="iconbtn" data-action="task-move" data-i="${i}" data-d="-1" aria-label="Move up">${ICON.up}</button>
      <button class="iconbtn" data-action="task-move" data-i="${i}" data-d="1" aria-label="Move down">${ICON.down}</button>
      <button class="iconbtn" data-action="task-del" data-id="${t.id}" aria-label="Delete task" style="color:var(--danger)">${ICON.x}</button></div>
      <div class="daypick">${[1, 2, 3, 4, 5, 6, 0].map(d => `<button data-action="task-day" data-id="${t.id}" data-day="${d}" class="${(t.days || []).includes(d) ? 'on' : ''}">${DAYS[d].slice(0, 2)}</button>`).join('')}</div></div>`).join('')}
    <form data-action="task-add" class="card" style="display:flex;gap:8px"><input id="task-new" placeholder="New task, e.g. Drink 1 gallon of water"><button class="btn primary" type="submit">Add</button></form>
    <button class="btn block primary" data-action="tasks-done-edit">Done editing</button>`;
}

/* ---------- SETTINGS ---------- */
function openSettings() {
  const st = DB.settings;
  const f = (id, label, v, mode = 'decimal') => `<div class="field"><label>${label}</label><input id="set-${id}" inputmode="${mode}" value="${esc(v)}"></div>`;
  openSheet(() => `<div class="sheet-head"><button class="iconbtn" data-action="close-sheet">${ICON.x}</button><h2>Settings</h2><button class="btn sm primary" data-action="save-settings">Save</button></div>
    <div class="card" style="background:var(--card2)"><h2>Daily targets</h2>
      <div class="grid2">${f('kcal', 'Calories', st.kcal)}${f('maintenance', 'Maintenance kcal', st.maintenance)}${f('protein', 'Protein (g)', st.protein)}${f('carbs', 'Carbs (g)', st.carbs)}
      ${f('fat', 'Fat (g)', st.fat)}${f('sugar', 'Sugar limit (g)', st.sugar)}${f('fiber', 'Fiber (g)', st.fiber)}${f('goalWeight', 'Goal weight (lb)', st.goalWeight)}</div>
      <div class="muted small">${cutting() ? `Slight deficit to lean out: ${fmt(st.maintenance - st.kcal)} kcal under maintenance, high protein to keep muscle.` : 'Starting estimate for a lean bulk.'} Adjust by your weekly trend.</div>
      <button class="btn block" style="margin-top:10px" data-action="calc-open">Recalculate for me</button></div>
    <div class="card" style="background:var(--card2)"><h2>Food search</h2>
      ${f('usdaKey', 'USDA FoodData Central API key (free)', st.usdaKey, 'text')}
      <div class="muted small">Without a key, USDA allows about 30 searches an hour. A free key from api.data.gov raises that to 1,000.</div></div>
    <div class="card" style="background:var(--card2)"><h2>Your data</h2>
      <div class="muted small" style="margin-bottom:10px">Everything is stored only on this phone.${DB.lastBackup ? ` Last backup: ${new Date(DB.lastBackup).toLocaleDateString()}.` : ' No backup saved yet.'}</div>
      <div class="btnrow" style="margin-bottom:10px"><button class="btn" data-action="export-json">Backup (JSON)</button><button class="btn" data-action="export-csv">Export CSV</button></div>
      <label class="btn block" style="margin-bottom:10px">Restore from backup<input type="file" accept="application/json,.json" data-action="import-json" hidden></label>
      <button class="btn danger block" data-action="reset-all">Erase all data</button></div>
    <div class="muted small" style="padding:0 4px 10px">Journey to Jacked · Version ${APP_VERSION} · Food data from <a style="color:var(--accent)" href="https://fdc.nal.usda.gov/" target="_blank" rel="noopener">USDA FoodData Central</a> (public domain) and <a style="color:var(--accent)" href="https://world.openfoodfacts.org/" target="_blank" rel="noopener">Open Food Facts</a> (ODbL). Barcode scanning by ZXing (Apache 2.0). Calorie targets are estimates, not medical advice.</div>`, { full: true });
}
function openCalc() {
  openSheet(() => `<div class="grab"></div><div class="sheet-head"><h2>Recalculate targets</h2><button class="iconbtn" data-action="close-sheet">${ICON.x}</button></div>
    <form data-action="calc-submit"><div class="grid2">
      <div class="field"><label>Age</label><input id="c-age" inputmode="numeric" value="27"></div>
      <div class="field"><label>Sex</label><select id="c-sex"><option value="m">Male</option><option value="f">Female</option></select></div>
      <div class="field"><label>Height (in)</label><input id="c-ht" inputmode="decimal" value="69"></div>
      <div class="field"><label>Weight (lb)</label><input id="c-wt" inputmode="decimal" value="${r1(weightAvg(dkey()) || latestWeight() || 190)}"></div></div>
      <div class="field"><label>Activity</label><select id="c-act"><option value="1.375">Desk job, lift 3 to 4 days</option><option value="1.55" selected>Lift 4 to 5 days, some walking</option><option value="1.725">Lift 5 to 6 days, active job</option></select></div>
      <div class="field"><label>Goal</label><select id="c-goal"><option value="300">Lean bulk (+300 kcal)</option><option value="0">Maintain</option><option value="-400" selected>Lean out (−400 kcal)</option></select></div>
      <button class="btn primary block" type="submit">Use these targets</button></form>
    <div class="muted small" style="margin-top:10px">Mifflin-St Jeor estimate. Protein 1 g/lb when leaning out (0.9 otherwise), fat 25% of calories, carbs fill the rest.</div>`, { stack: true });
}
function calcTargets() {
  const v = id => parseFloat($('#c-' + id).value);
  const kg = v('wt') * 0.4536, cm = v('ht') * 2.54, age = v('age'), male = $('#c-sex').value === 'm';
  const bmr = 10 * kg + 6.25 * cm - 5 * age + (male ? 5 : -161);
  const maint = Math.round(bmr * v('act') / 10) * 10, kcal = Math.round((maint + v('goal')) / 50) * 50;
  const protein = Math.round(v('wt') * (v('goal') < 0 ? 1 : 0.9) / 5) * 5, fat = Math.round(kcal * 0.25 / 9 / 5) * 5;
  const carbs = Math.round((kcal - protein * 4 - fat * 9) / 4 / 5) * 5;
  Object.assign(DB.settings, { kcal, maintenance: maint, protein, fat, carbs, fiber: Math.round(kcal / 1000 * 14), sugar: Math.round(kcal * 0.1 / 4 / 5) * 5 });
  save(); closeSheet(); rerenderSheet(); render(); toast(`Targets set: ${fmt(kcal)} kcal`);
}

/* export / import */
async function shareOrDownload(name, text, type) {
  const blob = new Blob([text], { type });
  try {
    const file = new File([blob], name, { type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return true; }
  } catch (e) { if (e && e.name === 'AbortError') return false; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  return true;
}
async function exportJson() {
  const ok = await shareOrDownload(`j2j-backup-${dkey()}.json`, JSON.stringify(DB), 'application/json');
  if (ok) { DB.lastBackup = Date.now(); save(); toast('Backup saved'); render(); }
}
function csvCell(v) { v = String(v ?? ''); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
async function exportCsv() {
  const rows = [['type', 'date', 'meal_or_workout', 'item', 'amount', 'unit', 'kcal', 'protein_g', 'carbs_g', 'fat_g', 'sugar_g', 'fiber_g', 'set', 'weight_lb', 'reps']];
  Object.keys(DB.diary).sort().forEach(k => DB.diary[k].forEach(e => rows.push(['food', k, e.meal, e.name, r1(e.amount), e.unit, r0(e.n.kcal), r1(e.n.p), r1(e.n.c), r1(e.n.f), r1(e.n.s), r1(e.n.fi), '', '', ''])));
  DB.sessions.forEach(s => s.exercises.forEach(e => e.sets.forEach((x, i) => rows.push(['lift', s.date, s.name, e.name, '', '', '', '', '', '', '', '', i + 1, x.w, x.r]))));
  (DB.spend || []).slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(e => rows.push(['fast_food_spend', e.date, '', e.place || 'Fast food', r1(e.amount * 100) / 100, 'USD', '', '', '', '', '', '', '', '', '']));
  Object.keys(DB.weights).sort().forEach(k => rows.push(['weight', k, '', 'body weight', '', '', '', '', '', '', '', '', '', DB.weights[k], '']));
  await shareOrDownload(`j2j-export-${dkey()}.csv`, rows.map(r => r.map(csvCell).join(',')).join('\n'), 'text/csv');
}
function importJson(file) {
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const data = JSON.parse(rd.result);
      if (!data || !data.settings || !data.diary) throw new Error('bad');
      if (!confirm('Replace everything on this phone with this backup?')) return;
      DB = Object.assign(defaults(), data); save(); closeAllSheets(); render(); toast('Backup restored');
    } catch (e) { toast('That file is not a J2J backup.'); }
  };
  rd.readAsText(file);
}

/* ---------- sheets ---------- */
const sheets = [];
function openSheet(renderFn, opts = {}) {
  if (!opts.stack) closeAllSheets();
  const root = $('#sheet-root');
  const bd = document.createElement('div'); bd.className = 'backdrop'; bd.dataset.action = 'close-sheet';
  const sh = document.createElement('div'); sh.className = 'sheet' + (opts.full ? ' full' : '');
  root.append(bd, sh);
  sheets.push({ el: sh, bd, renderFn, opts });
  sh.innerHTML = renderFn();
  document.body.style.overflow = 'hidden';
}
function rerenderSheet() { const s = sheets[sheets.length - 1]; if (s) { const top = s.el.scrollTop; s.el.innerHTML = s.renderFn(); s.el.scrollTop = top; } }
function closeSheet() {
  const s = sheets.pop(); if (!s) return;
  s.opts.onClose && s.opts.onClose(); s.el.remove(); s.bd.remove();
  if (!sheets.length) document.body.style.overflow = '';
}
function closeAllSheets() { while (sheets.length) closeSheet(); }

function promptNumber(title, current, onSave, unit) {
  openSheet(() => `<div class="grab"></div><div class="sheet-head"><h2>${esc(title)}</h2><button class="iconbtn" data-action="close-sheet">${ICON.x}</button></div>
    <form data-action="num-submit"><div class="field"><label>${esc(unit)}</label><input id="numin" inputmode="decimal" value="${current != null ? esc(current) : ''}" autofocus></div>
    <div class="btnrow">${current != null && current !== '' ? '<button type="button" class="btn danger" data-action="num-clear">Clear</button>' : ''}<button class="btn primary" type="submit">Save</button></div></form>`, { stack: true });
  promptNumber.cb = onSave;
  setTimeout(() => { const i = $('#numin'); i && i.focus(); }, 80);
}

/* ---------- events ---------- */
const actions = {
  'date': el => { S.date = addDays(S.date, +el.dataset.d); render(); },
  'settings': () => openSettings(),
  'more-menu': () => {
    const tl = tasksFor(dkey()), td = doneSet(dkey()), mTot = spendIn(dkey().slice(0, 7)).reduce((a, e) => a + e.amount, 0);
    const item = (act, extra, icon, title, sub) => `<button class="menu-item" data-action="${act}" ${extra}><svg viewBox="0 0 24 24">${icon}</svg><span>${title}<span class="sub">${sub}</span></span></button>`;
    openSheet(() => `<div class="grab"></div><div class="sheet-head"><h2>More</h2><button class="iconbtn" data-action="close-sheet" aria-label="Close">${ICON.x}</button></div>
      ${item('go-tab', 'data-t="tasks"', '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>', 'Tasks', `${tl.filter(t => td.has(t.id)).length} of ${tl.length} done today`)}
      ${item('go-tab', 'data-t="spend"', '<path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/>', 'Fast food spending', `${money(mTot)} this month`)}
      ${item('go-tab', 'data-t="progress"', '<path d="M4 19h16M6 16l4-5 3 3 5-7"/>', 'Progress', 'Weight, calories and strength')}
      ${item('settings', '', '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>', 'Settings', 'Targets, backup and export')}`);
  },
  'go-tab': el => { closeAllSheets(); S.tab = el.dataset.t; S.taskEdit = false; if (S.tab === 'spend') S.month = dkey().slice(0, 7); render(); window.scrollTo(0, 0); },
  'toggle-task': el => { const k = S.date, arr = (DB.taskDone[k] = DB.taskDone[k] || []), i = arr.indexOf(el.dataset.id); if (i >= 0) arr.splice(i, 1); else arr.push(el.dataset.id); if (!arr.length) delete DB.taskDone[k]; save(); render(); },
  'tasks-edit': () => { S.taskEdit = true; render(); window.scrollTo(0, 0); },
  'tasks-done-edit': () => { DB.tasks = DB.tasks.filter(t => t.text.trim()); save(); S.taskEdit = false; render(); window.scrollTo(0, 0); },
  'tasks-day': el => { S.date = el.dataset.k; render(); window.scrollTo(0, 0); },
  'task-move': el => { const i = +el.dataset.i, j = i + +el.dataset.d, a = DB.tasks; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; save(); render(); },
  'task-del': el => { DB.tasks = DB.tasks.filter(t => t.id !== el.dataset.id); save(); render(); },
  'task-day': el => { const t = DB.tasks.find(x => x.id === el.dataset.id), d = +el.dataset.day; t.days = t.days || []; const i = t.days.indexOf(d); if (i >= 0) t.days.splice(i, 1); else t.days.push(d); save(); render(); },
  'month': el => { S.month = addMonths(S.month, +el.dataset.d); render(); },
  'spend-go': () => { closeAllSheets(); S.tab = 'spend'; S.month = dkey().slice(0, 7); render(); window.scrollTo(0, 0); setTimeout(() => { const i = $('#sp-amt'); i && i.focus(); }, 80); },
  'spend-place': el => { $('#sp-place').value = el.dataset.p; },
  'edit-spend': el => openSpendEditor(el.dataset.id),
  'delete-spend': el => { DB.spend = DB.spend.filter(e => e.id !== el.dataset.id); save(); closeAllSheets(); render(); toast('Removed'); },
  'spend-budget': () => promptNumber('Monthly fast food budget', DB.settings.spendBudget || '', v => { DB.settings.spendBudget = v || 0; }, 'Dollars per month'),
  'hide-tip': () => { try { localStorage.setItem('j2j:hideTip', '1'); } catch (e) {} render(); },
  'close-sheet': () => closeSheet(),
  'quick-add': () => openSheet(() => `<div class="grab"></div><div class="sheet-head"><h2>Log</h2><button class="iconbtn" data-action="close-sheet">${ICON.x}</button></div>
      <div class="list">
      <button class="item" data-action="add-food"><div class="main"><div class="title">Food</div><div class="sub">Search or quick add to ${guessMeal()}</div></div></button>
      <button class="item" data-action="scan"><div class="main"><div class="title">Scan a barcode</div><div class="sub">Packaged foods</div></div></button>
      <button class="item" data-action="spend-go"><div class="main"><div class="title">Fast food spending</div><div class="sub">Add what you spent</div></div></button>
      <button class="item" data-action="log-weight"><div class="main"><div class="title">Body weight</div><div class="sub">Best first thing in the morning</div></div></button>
      <button class="item" data-action="${DB.active ? 'resume-workout' : 'start-today'}"><div class="main"><div class="title">${DB.active ? 'Resume workout' : 'Start workout'}</div><div class="sub">${esc(DB.active ? DB.active.name : (routineFor(dkey()) || { name: 'Empty workout' }).name)}</div></div></button>
      </div>`),
  'add-food': el => { if (S.date !== dkey() && S.tab === 'today') {} openAddFood(el.dataset.meal); },
  'scan': () => openAddFood(guessMeal(), 'scan'),
  'af-tab': el => { const was = AF.tab; AF.tab = el.dataset.t; if (was === 'scan') stopScanner(); if (AF.tab !== 'search') AF.err = ''; if (AF.tab === 'search') AF.results = AF.results.filter(() => AF.q); rerenderSheet(); if (AF.tab === 'scan') startScanner(); },
  'pick-food': el => openFoodDetail(AF.results[+el.dataset.i]),
  'save-entry': () => saveEntry(),
  'edit-entry': el => { const e = dayEntries(S.date).find(x => x.id === el.dataset.id); if (!e) return;
    const f = DB.foods[e.foodKey] || { source: 'mine', name: e.name, brand: e.brand, per100: scale(e.n, 100 / e.grams), units: [{ label: e.unit, g: e.grams / e.amount }] };
    AF.meal = e.meal; openFoodDetail(f, e); },
  'delete-entry': () => { DB.diary[S.date] = dayEntries(S.date).filter(e => e.id !== FD.entryId); save(); closeAllSheets(); render(); toast('Removed'); },
  'copy-yesterday': el => { const y = dayEntries(addDays(S.date, -1)).filter(e => e.meal === el.dataset.meal);
    DB.diary[S.date] = dayEntries(S.date).concat(y.map(e => ({ ...e, id: uid() }))); save(); render(); toast(`Copied ${y.length} item${y.length > 1 ? 's' : ''}`); },
  'new-food': () => openFoodEditor({}),
  'edit-custom': () => FD.food.dish ? openDishEditor(FD.food) : openFoodEditor(FD.food),
  'new-dish': () => openDishEditor(null),
  'dish-add': el => openAddFood(null, el.dataset.t, 'dish'),
  'dish-del': el => { S.dish.items = S.dish.items.filter(x => x.id !== el.dataset.id); rerenderSheet(); },
  'save-dish': () => saveDish(),
  'delete-dish': () => { if (!confirm('Delete this dish from My foods?')) return; delete DB.foods[foodKey(S.dish.food)]; save(); closeAllSheets(); render(); toast('Dish deleted'); },
  'cf-lookup': () => fillFromBarcode($('#cf-code').value),
  'edit-exercise': () => promptNumber('Exercise calories', DB.exercise[S.date] ?? '', v => { if (v == null) delete DB.exercise[S.date]; else DB.exercise[S.date] = v; }, 'Calories burned'),
  'log-weight': el => { const k = (el && el.dataset.k) || S.date; promptNumber(`Weight, ${dateLabel(k)}`, DB.weights[k] ?? '', v => { if (v == null) delete DB.weights[k]; else DB.weights[k] = v; }, 'Pounds'); },
  'num-clear': () => { promptNumber.cb(null); save(); closeSheet(); rerenderSheet(); render(); },
  'start-routine': el => { closeAllSheets(); startRoutine(el.dataset.id); },
  'start-today': () => { closeAllSheets(); const r = routineFor(dkey()); startRoutine(r ? r.id : null); },
  'start-empty': () => startRoutine(null),
  'resume-workout': () => { closeAllSheets(); S.tab = 'workout'; render(); requestWake(); },
  'toggle-set': el => toggleSet(+el.dataset.ei, +el.dataset.si),
  'add-set': el => { const ex = DB.active.exercises[+el.dataset.ei]; const last = ex.sets[ex.sets.length - 1]; ex.sets.push({ w: last ? last.w : '', r: '', done: false }); save(); render(); },
  'remove-set': el => { const ex = DB.active.exercises[+el.dataset.ei]; if (ex.sets.length > 1) ex.sets.pop(); save(); render(); },
  'ex-menu': el => { const ei = +el.dataset.ei, ex = DB.active.exercises[ei];
    openSheet(() => `<div class="grab"></div><div class="sheet-head"><h2>${esc(ex.name)}</h2><button class="iconbtn" data-action="close-sheet">${ICON.x}</button></div>
      <div class="field"><label>Rest timer (seconds)</label><input inputmode="numeric" id="ex-rest" value="${ex.rest || 90}"></div>
      <div class="btnrow"><button class="btn danger" data-action="ex-remove" data-ei="${ei}">Remove exercise</button><button class="btn primary" data-action="ex-save" data-ei="${ei}">Save</button></div>`, { stack: true }); },
  'ex-remove': el => { DB.active.exercises.splice(+el.dataset.ei, 1); save(); closeSheet(); render(); },
  'ex-save': el => { DB.active.exercises[+el.dataset.ei].rest = parseInt($('#ex-rest').value) || 90; save(); closeSheet(); render(); },
  'rest-adj': el => { S.restEnd += +el.dataset.d * 1000; S.restTotal = Math.max(S.restTotal, Math.ceil((S.restEnd - Date.now()) / 1000)); renderRest(); },
  'rest-skip': () => { S.restEnd = 0; renderRest(); },
  'finish-workout': () => finishWorkout(),
  'discard-workout': () => { if (confirm('Discard this workout? Logged sets will be lost.')) { DB.active = null; S.restEnd = 0; save(); render(); } },
  'view-session': el => viewSessionDetail(el.dataset.id),
  'delete-session': el => { if (!confirm('Delete this workout from history?')) return; DB.sessions = DB.sessions.filter(s => s.id !== el.dataset.id); save(); closeAllSheets(); render(); },
  'new-routine': () => openRoutineEditor(null),
  'edit-routine': el => openRoutineEditor(el.dataset.id),
  'r-move': el => { const i = +el.dataset.i, j = i + +el.dataset.d, a = editingRoutine.exercises; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; rerenderSheet(); },
  'r-del': el => { editingRoutine.exercises.splice(+el.dataset.i, 1); rerenderSheet(); },
  'save-routine': () => { const r = editingRoutine; delete r.isNew; const i = DB.routines.findIndex(x => x.id === r.id); if (i >= 0) DB.routines[i] = r; else DB.routines.push(r); save(); closeSheet(); render(); toast('Routine saved'); },
  'delete-routine': () => { if (!confirm('Delete this routine?')) return; const id = editingRoutine.id; DB.routines = DB.routines.filter(r => r.id !== id); Object.keys(DB.schedule).forEach(d => { if (DB.schedule[d] === id) delete DB.schedule[d]; }); save(); closeSheet(); render(); },
  'pick-exercise': el => openExercisePicker(el.dataset.mode),
  'add-ex': el => addExercise(el.dataset.mode, el.dataset.name),
  'save-settings': () => { const st = DB.settings; ['kcal', 'maintenance', 'protein', 'carbs', 'fat', 'sugar', 'fiber', 'goalWeight'].forEach(k => { const v = parseFloat($('#set-' + k).value); if (v >= 0) st[k] = v; });
    st.usdaKey = $('#set-usdaKey').value.trim(); save(); closeSheet(); render(); toast('Settings saved'); },
  'calc-open': () => openCalc(),
  'export-json': () => exportJson(),
  'export-csv': () => exportCsv(),
  'reset-all': () => { if (confirm('Erase ALL food, weight and workout data on this phone? Save a backup first if unsure.') && confirm('Are you sure? This cannot be undone.')) { DB = defaults(); save(); closeAllSheets(); render(); toast('All data erased'); } },
};
document.addEventListener('click', e => {
  const tab = e.target.closest('[data-tab]');
  if (tab && tab.closest('.tabbar')) { S.tab = tab.dataset.tab;
    S.taskEdit = false; if (S.tab === 'food' || S.tab === 'today') {} closeAllSheets(); render(); window.scrollTo(0, 0); return; }
  const go = e.target.closest('[data-tab-go]');
  if (go) { S.tab = go.dataset.tabGo; render(); window.scrollTo(0, 0); return; }
  const el = e.target.closest('[data-action]');
  if (!el || el.tagName === 'FORM' || el.tagName === 'SELECT' || el.tagName === 'INPUT') return;
  const fn = actions[el.dataset.action]; if (fn) { e.preventDefault(); fn(el); }
});
document.addEventListener('submit', e => {
  const f = e.target; e.preventDefault();
  const a = f.dataset.action;
  if (a === 'do-search') { const q = $('#fq').value.trim(); if (q) { $('#fq').blur(); doSearch(q); } }
  else if (a === 'manual-code') { const c = $('#codein').value; stopScanner(); closeSheet(); lookupBarcode(c); }
  else if (a === 'quick-add-submit') {
    const v = id => parseFloat($('#qa-' + id).value) || 0;
    const n = { kcal: v('kcal'), p: v('p'), c: v('c'), f: v('f'), s: v('s'), fi: v('fi') };
    if (!n.kcal && !n.p && !n.c && !n.f) return toast('Enter calories or macros.');
    if (!n.kcal) n.kcal = n.p * 4 + n.c * 4 + n.f * 9;
    if (AF.target === 'dish' && S.dish) { S.dish.items.push({ id: uid(), name: $('#qa-name').value.trim() || 'Ingredient', brand: '', amount: 1, unit: 'entry', grams: 0, n }); backToDish(); return; }
    (DB.diary[S.date] = DB.diary[S.date] || []).push({ id: uid(), meal: AF.meal, name: $('#qa-name').value.trim() || 'Quick add', brand: '', amount: 1, unit: 'entry', grams: 100, foodKey: null, n });
    save(); closeAllSheets(); render(); toast(`Added to ${AF.meal}`);
  }
  else if (a === 'save-custom') saveCustomFood();
  else if (a === 'custom-ex') addExercise(f.dataset.mode, $('#cex').value);
  else if (a === 'num-submit') { const v = parseFloat($('#numin').value); if (!(v >= 0)) return toast('Enter a number.'); promptNumber.cb(v); save(); closeSheet(); rerenderSheet(); render(); }
  else if (a === 'calc-submit') calcTargets();
  else if (a === 'task-add') { const v = $('#task-new').value.trim(); if (!v) return; DB.tasks.push({ id: uid(), text: v, days: [] }); save(); render(); setTimeout(() => { const i = $('#task-new'); i && i.focus(); }, 50); }
  else if (a === 'spend-add') {
    const amt = parseMoney($('#sp-amt').value), date = $('#sp-date').value || dkey();
    if (!amt) return toast('Enter how much you spent.');
    (DB.spend = DB.spend || []).push({ id: uid(), date, amount: amt, place: $('#sp-place').value.trim() });
    S.month = date.slice(0, 7); save(); render(); toast(`Added ${money(amt)}`);
  }
  else if (a === 'spend-save') {
    const e = DB.spend.find(x => x.id === f.dataset.id), amt = parseMoney($('#se-amt').value);
    if (!e) return; if (!amt) return toast('Enter an amount.');
    e.amount = amt; e.date = $('#se-date').value || e.date; e.place = $('#se-place').value.trim(); save(); closeAllSheets(); render(); toast('Saved');
  }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.bind && DB.active) { const st = DB.active.exercises[+t.dataset.ei].sets[+t.dataset.si]; st[t.dataset.bind] = t.value; save(); }
  else if (t.dataset.dbind && S.dish) { S.dish[t.dataset.dbind] = t.value; if (t.dataset.dbind === 'servings') { const el = $('#dish-totals'); if (el) el.innerHTML = dishTotalsHtml(); } }
  else if (t.dataset.tbind) { const tk = DB.tasks.find(x => x.id === t.dataset.tbind); if (tk) { tk.text = t.value; save(); } }
  else if (t.dataset.rbind) { const k = t.dataset.rbind; if (k === 'name') editingRoutine.name = t.value; else { const ex = editingRoutine.exercises[+t.dataset.i]; ex[k] = k === 'reps' ? t.value : (parseInt(t.value) || 0); } }
  else if (t.dataset.action === 'fd-amt') { FD.amount = t.value; updateFdLive(); }
});
document.addEventListener('change', e => {
  const t = e.target, a = t.dataset.action;
  if (a === 'fd-unit') { const oldG = fdGrams(); FD.unit = +t.value; const g = FD.food.units[FD.unit].g; FD.amount = r1(oldG / g) || 1; $('#fd-amt').value = FD.amount; updateFdLive(); }
  else if (a === 'fd-meal') FD.meal = t.value;
  else if (a === 'af-meal') AF.meal = t.value;
  else if (a === 'sched') { if (t.value) DB.schedule[t.dataset.day] = t.value; else delete DB.schedule[t.dataset.day]; save(); }
  else if (a === 'import-json' && t.files[0]) importJson(t.files[0]);
  else if (a === 'cf-photo-barcode' && t.files[0]) { const f = t.files[0]; t.value = ''; cfMsg('Reading barcode\u2026'); decodePhoto(f, code => fillFromBarcode(code)); }
  else if (a === 'cf-photo-label' && t.files[0]) { const f = t.files[0]; t.value = ''; readLabelPhoto(f); }
  else if (a === 'photo-scan' && t.files[0]) { const f = t.files[0]; t.value = ''; decodePhoto(f); }
});

/* ---------- boot ---------- */
if (DB.active) S.tab = 'workout';
render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  // When a new version installs, reload once so the phone always runs the latest app.
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController && !reloading && !DB.active) { reloading = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
  }).catch(() => {});
}
