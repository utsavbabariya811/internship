# Stopwatch Web Application

A precision stopwatch web app with lap tracking, built using pure **HTML**, **CSS**, and **JavaScript** — zero dependencies, zero frameworks.

---

## 🚀 Features

### Core Stopwatch Functions
- **Start** — Begins the timer from zero (or resumes after reset)
- **Pause / Resume** — Freezes the timer and resumes from the same point
- **Reset** — Clears the timer and all recorded laps back to zero
- **Lap** — Records the current lap time while the timer keeps running

### Lap Tracking
- Displays each lap time individually in a scrollable list
- **🟢 Best Lap** — Highlighted in green (fastest lap)
- **🔴 Slowest Lap** — Highlighted in red (slowest lap)
- **Delta (+/-)** — Shows how each lap compares to the previous one
- **Average Lap Time** — Displayed in the lap section header
- Newest laps appear at the top of the list

### UI & Interactions
- Pulsing **green dot** indicator when running
- **Yellow dot** indicator when paused
- Timer display **glows cyan** while actively running
- Animated scan line beneath the timer when running
- Buttons intelligently **enable / disable** based on current state
- Smooth **slide-in animation** for each new lap entry

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Custom properties, Grid, animations, transitions
- **Vanilla JavaScript** — `setInterval`, DOM manipulation, array methods

---

## 📁 Project Structure

```
stopwatch.html   ← Single file (HTML + CSS + JS all-in-one)
README.md        ← This file
```

---

## ▶️ How to Run

No installations or build tools needed.

1. Download `stopwatch.html`
2. Open it in any modern browser (Chrome, Firefox, Edge, Safari)
3. Done — it works instantly!

---

## 🧠 JavaScript Concepts Used

### 1. Start — setInterval Timer
```js
function startStop() {
  startTime = Date.now() - elapsed;
  timerID   = setInterval(tick, 10); // updates every 10ms
  running   = true;
}
```

### 2. Tick — Live Time Display
```js
function tick() {
  elapsed = Date.now() - startTime;
  // formats ms → MM:SS.cs and updates the DOM
}
```

### 3. Pause — clearInterval
```js
function pauseResume() {
  if (running) {
    clearInterval(timerID); // freeze
  } else {
    startTime = Date.now() - elapsed; // resume from same point
    timerID   = setInterval(tick, 10);
  }
}
```

### 4. Lap Recording
```js
function recordLap() {
  const lapTime = elapsed - laps.reduce((a, l) => a + l.raw, 0);
  laps.push({ raw: lapTime, total: elapsed });
  renderLaps();
}
```

### 5. Best / Worst Lap Detection
```js
const minRaw = Math.min(...laps.map(l => l.raw)); // best
const maxRaw = Math.max(...laps.map(l => l.raw)); // worst
```

### 6. Delta Calculation
```js
const delta = i > 0 ? lap.raw - laps[i - 1].raw : null;
// Positive = slower than previous, Negative = faster
```

### 7. Reset — Full State Clear
```js
function resetWatch() {
  clearInterval(timerID);
  elapsed = 0;
  laps    = [];
  // reset all UI elements
}
```

---

## 🎨 Color Palette

| Variable | Color | Usage |
|---|---|---|
| `--cyan` | `#00d2ff` | Primary accent — running state, lap button |
| `--green` | `#00ff9d` | Best lap, start button |
| `--red` | `#ff4d6d` | Worst lap, reset button |
| `--yellow` | `#ffd166` | Paused state, pause button |
| `--bg` | `#060a12` | Deep dark base background |
| `--text` | `#e8f4f8` | Primary text |
| `--muted` | `#4a6a7a` | Secondary / inactive text |

---

## ⏱️ Time Format

```
MM : SS . cs
│     │    └── Centiseconds (1/100th of a second)
│     └─────── Seconds (00–59)
└───────────── Minutes (00–99)

Example: 01:23.45 = 1 minute, 23 seconds, 45 centiseconds
```

---

## 🖥️ Button States

| State | Start | Pause | Lap | Reset |
|---|---|---|---|---|
| Initial | ✅ Enabled | ❌ Disabled | ❌ Disabled | ❌ Disabled |
| Running | ❌ Disabled | ✅ Enabled | ✅ Enabled | ✅ Enabled |
| Paused | ❌ Disabled | ✅ Resume | ✅ Enabled | ✅ Enabled |
| Reset | ✅ Enabled | ❌ Disabled | ❌ Disabled | ❌ Disabled |

---

## 📝 Notes

- Timer updates every **10 milliseconds** for centisecond precision
- `Date.now()` is used instead of incrementing a counter, ensuring **accurate time** even if the browser tab loses focus
- All lap logic is stored in a JavaScript array and re-rendered on every lap update
- The app is entirely **single-file** with no external dependencies

---

*Built with HTML · CSS · JavaScript*
