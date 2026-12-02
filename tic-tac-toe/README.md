# Tic-Tac-Toe Web Application

An interactive Tic-Tac-Toe game with two-player and AI opponent modes, built using pure **HTML**, **CSS**, and **JavaScript** — zero dependencies, zero frameworks.

---

## 🎮 Game Modes

| Mode | Description |
|---|---|
| 👥 **Two Players** | Local multiplayer — two humans play on the same device |
| 🤖 **vs AI (Easy)** | AI picks a random available cell |
| 🧠 **vs AI (Hard)** | AI uses the **Minimax algorithm** — truly unbeatable |

---

## 🚀 Features

### Gameplay
- Turn-based play between **X** and **O**
- Win detection across all **8 possible winning lines** (3 rows, 3 columns, 2 diagonals)
- **Draw detection** when all 9 cells are filled with no winner
- Winning cells highlighted in **gold** with a pulse animation
- **Ghost preview** — hovering over an empty cell shows your symbol before clicking

### Score Tracking
- Tracks **X wins**, **O wins**, and **Draws** across multiple rounds
- **New Game** — starts a fresh round while keeping the scores
- **Reset Scores** — clears all scores and starts from scratch

### AI Opponent
- **Easy Mode** — AI selects a random empty cell
- **Hard Mode** — AI uses the Minimax algorithm (cannot be beaten, only drawn)
- "AI thinking…" animated indicator plays for 0.45s to simulate thinking

### UI & Interactions
- Active player's score card gets a **glowing bottom border** indicator
- X symbols render in **red glow**, O symbols in **teal glow**
- Symbols animate in with a **spring pop** effect on placement
- Smooth hover and active states on all buttons and cells
- Fully **responsive** — works on mobile and desktop

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Custom properties, Grid, keyframe animations, transitions
- **Vanilla JavaScript** — Game logic, Minimax AI, DOM manipulation

---

## 📁 Project Structure

```
tictactoe.html   ← Single file (HTML + CSS + JS all-in-one)
README.md        ← This file
```

---

## ▶️ How to Run

No installations or build tools needed.

1. Download `tictactoe.html`
2. Open it in any modern browser (Chrome, Firefox, Edge, Safari)
3. Select a game mode and start playing!

---

## 🧠 JavaScript Concepts Used

### 1. Board State as an Array
```js
let board = Array(9).fill(null);
// null = empty, 'X' = X placed, 'O' = O placed
```

### 2. Win Detection — Check all 8 lines
```js
const WIN_LINES = [
  [0,1,2],[3,4,5],[6,7,8],  // rows
  [0,3,6],[1,4,7],[2,5,8],  // columns
  [0,4,8],[2,4,6]           // diagonals
];

function checkWin(b) {
  for (const [a, c, d] of WIN_LINES) {
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return [a, c, d];
  }
  return null;
}
```

### 3. Turn Switching
```js
current = current === 'X' ? 'O' : 'X';
```

### 4. Draw Detection
```js
if (board.every(Boolean)) {
  // all 9 cells filled, no winner = draw
}
```

### 5. Easy AI — Random Move
```js
function randomMove() {
  const empties = board.map((v, i) => v ? -1 : i).filter(i => i !== -1);
  return empties[Math.floor(Math.random() * empties.length)];
}
```

### 6. Hard AI — Minimax Algorithm
```js
function minimax(board, depth, isMaximizing) {
  // Base cases: win, loss, or draw
  const win = checkWin(board);
  if (win) return isMaximizing ? -10 + depth : 10 - depth;
  if (board.every(Boolean)) return 0;

  if (isMaximizing) {
    // AI tries to maximize its score (O)
    let best = -Infinity;
    board.forEach((v, i) => {
      if (v) return;
      board[i] = 'O';
      best = Math.max(best, minimax(board, depth + 1, false));
      board[i] = null;
    });
    return best;
  } else {
    // Player tries to minimize AI's score (X)
    let best = Infinity;
    board.forEach((v, i) => {
      if (v) return;
      board[i] = 'X';
      best = Math.min(best, minimax(board, depth + 1, true));
      board[i] = null;
    });
    return best;
  }
}
```

### 7. Best Move Selection
```js
function bestMove() {
  let best = -Infinity, move = -1;
  board.forEach((val, i) => {
    if (val) return;
    board[i] = 'O';
    const score = minimax(board, 0, false);
    board[i] = null;
    if (score > best) { best = score; move = i; }
  });
  return move;
}
```

---

## 🏆 Minimax Algorithm — How It Works

Minimax is a recursive decision-making algorithm used in two-player games.

```
AI's Goal:  Maximize its own score (pick the best possible move)
Human Goal: Minimize the AI's score (play optimally)

Scoring:
  AI wins  →  +10 (minus depth, so faster wins score higher)
  AI loses →  -10 (plus depth, so slower losses score higher)
  Draw     →   0
```

The AI simulates **every possible game outcome** from the current board state, assigns a score to each, and picks the move with the highest score. This makes it **impossible to beat** in Hard mode — the best result a human can achieve is a draw.

---

## 🎨 Color Palette

| Variable | Color | Usage |
|---|---|---|
| `--x-color` | `#ff6b6b` | X symbol — red glow |
| `--o-color` | `#4ecdc4` | O symbol — teal glow |
| `--accent` | `#ffd93d` | Winning highlight — gold |
| `--bg` | `#0a0a0f` | Deep dark base background |
| `--surface` | `#12121a` | Cards and cells background |
| `--muted` | `#555566` | Inactive text and icons |

---

## 🗂️ Board Cell Index Reference

```
 0 | 1 | 2
-----------
 3 | 4 | 5
-----------
 6 | 7 | 8
```

Cell `4` (center) is statistically the strongest opening move.

---

## 🖥️ Button Reference

| Button | Action |
|---|---|
| **▶ New Game** | Resets the board, keeps current scores |
| **↺ Reset Scores** | Clears all scores and resets the board |
| **Mode buttons** | Switch between Two Players / Easy AI / Hard AI |

---

## 📝 Notes

- In **Hard mode**, the AI is truly unbeatable — the best outcome for a human is a draw
- The AI delay is set to **450ms** intentionally to feel more natural
- All game state is stored in a simple 9-element JavaScript array
- The app is entirely **single-file** with no external dependencies

---

*Built with HTML · CSS · JavaScript*
