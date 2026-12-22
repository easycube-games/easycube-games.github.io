/* Postcard Logic Daily — Zero-dependency Web Daily engine (Killer 6x6 & Kakuro 5x5) */
(function () {
  "use strict";

  const STORAGE_LANG = "easycube.language";
  const STORAGE_PREFS = "postcardlogic.daily.prefs.v1";
  const STORAGE_STATE = "postcardlogic.daily.state.v1";
  const STORAGE_STREAK = "postcardlogic.daily.streak.v1";
  const STORAGE_METRICS = "postcardlogic.daily.events.v1";
  const MAX_FREE_HINTS = 2;
  const POSTCARD_IMAGES = [
    "postcards/pc_01_alpine_train.jpg",
    "postcards/pc_02_coastal_harbor.jpg",
    "postcards/pc_03_vintage_cafe.jpg"
  ];

  const WARMUP_PUZZLES = {
    killer: {
      id: "W_KILLER_4", day: 0, mode: "killer", label: "Killer 4×4", size: 4, maxDigit: 4, boxRows: 2, boxCols: 2,
      cages: [
        { id: "C1", sum: 4, cells: [[0, 0]] },
        { id: "C2", sum: 5, cells: [[3, 0], [3, 1]] },
        { id: "C3", sum: 6, cells: [[1, 0], [1, 1], [2, 0]] },
        { id: "C4", sum: 3, cells: [[2, 1]] },
        { id: "C5", sum: 5, cells: [[0, 1], [0, 2]] },
        { id: "C6", sum: 3, cells: [[0, 3], [1, 3]] },
        { id: "C7", sum: 5, cells: [[1, 2], [2, 2]] },
        { id: "C8", sum: 5, cells: [[3, 2], [3, 3]] },
        { id: "C9", sum: 4, cells: [[2, 3]] }
      ],
      solution: [[4, 2, 3, 1], [3, 1, 4, 2], [2, 3, 1, 4], [1, 4, 2, 3]],
      calibration: { medianSec: 65, sigma: 0.42 }, postcardIndex: 0
    },
    kakuro: {
      id: "W_KAKURO_4", day: 0, mode: "kakuro", label: "Kakuro 4×4", rows: 5, cols: 5, maxDigit: 9,
      grid: ["#####", "##..#", "##...", "#....", "#..##"],
      runs: [
        { id: "H1", dir: "H", cr: 1, cc: 1, sum: 6, cells: [[1, 2], [1, 3]] },
        { id: "H2", dir: "H", cr: 2, cc: 1, sum: 23, cells: [[2, 2], [2, 3], [2, 4]] },
        { id: "H3", dir: "H", cr: 3, cc: 0, sum: 17, cells: [[3, 1], [3, 2], [3, 3], [3, 4]] },
        { id: "H4", dir: "H", cr: 4, cc: 0, sum: 3, cells: [[4, 1], [4, 2]] },
        { id: "V5", dir: "V", cr: 2, cc: 1, sum: 4, cells: [[3, 1], [4, 1]] },
        { id: "V6", dir: "V", cr: 0, cc: 2, sum: 13, cells: [[1, 2], [2, 2], [3, 2], [4, 2]] },
        { id: "V7", dir: "V", cr: 0, cc: 3, sum: 16, cells: [[1, 3], [2, 3], [3, 3]] },
        { id: "V8", dir: "V", cr: 1, cc: 4, sum: 16, cells: [[2, 4], [3, 4]] }
      ],
      solution: { "1,2": 4, "1,3": 2, "2,2": 6, "2,3": 8, "2,4": 9, "3,1": 3, "3,2": 1, "3,3": 6, "3,4": 7, "4,1": 1, "4,2": 2 },
      calibration: { medianSec: 75, sigma: 0.45 }, postcardIndex: 2
    }
  };

  /* ---------------- I18N ---------------- */
  const SUPPORTED_LANGS = Object.keys(window.DAILY_I18N || { "en-US": {} });
  let currentLang = detectLanguage();

  function normalizeLang(raw) {
    if (!raw) return null;
    if (SUPPORTED_LANGS.includes(raw)) return raw;
    const prefix = raw.toLowerCase().split("-")[0];
    const match = SUPPORTED_LANGS.find((l) => l.toLowerCase().startsWith(prefix));
    return match || null;
  }

  function detectLanguage() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = normalizeLang(params.get("lang"));
    if (fromUrl) return fromUrl;
    try {
      const saved = normalizeLang(localStorage.getItem(STORAGE_LANG));
      if (saved) return saved;
    } catch (_) {}
    const navList = navigator.languages || [navigator.language || "en-US"];
    for (const candidate of navList) {
      const found = normalizeLang(candidate);
      if (found) return found;
    }
    return "en-US";
  }

  function t(key, vars) {
    const dict = (window.DAILY_I18N && window.DAILY_I18N[currentLang]) || {};
    const fallback = (window.DAILY_I18N && window.DAILY_I18N["en-US"]) || {};
    let str = dict[key] !== undefined ? dict[key] : fallback[key];
    if (typeof str !== "string") return str !== undefined ? str : key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replaceAll(`{${k}}`, String(v));
      }
    }
    return str;
  }

  function getPostcardMeta(idx) {
    const dict = (window.DAILY_I18N && window.DAILY_I18N[currentLang]) || {};
    const fallback = (window.DAILY_I18N && window.DAILY_I18N["en-US"]) || {};
    const list = dict.postcards || fallback.postcards || [];
    return list[idx % list.length] || { title: "Vintage Postcard", note: "" };
  }

  /* ---------------- ANALYTICS HOOK ---------------- */
  function trackEvent(name, params) {
    const payload = { event: name, ts: Date.now(), lang: currentLang, ...(params || {}) };
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_METRICS) || "[]");
      raw.push(payload);
      localStorage.setItem(STORAGE_METRICS, JSON.stringify(raw.slice(-100)));
    } catch (_) {}
    if (typeof window.gtag === "function") {
      try { window.gtag("event", name, params || {}); } catch (_) {}
    }
    if (typeof window.plausible === "function") {
      try { window.plausible(name, { props: params || {} }); } catch (_) {}
    }
  }

  /* ---------------- SUM COMBINATIONS ---------------- */
  const sumTableCache = {};
  function getSumCombos(len, targetSum, maxDigit) {
    const key = `${maxDigit}:${len}:${targetSum}`;
    if (sumTableCache[key]) return sumTableCache[key];
    const out = [];
    function dfs(start, remLen, remSum, acc) {
      if (remLen === 0) {
        if (remSum === 0) out.push(acc.slice());
        return;
      }
      for (let d = start; d <= maxDigit; d++) {
        if (d > remSum) break;
        acc.push(d);
        dfs(d + 1, remLen - 1, remSum - d, acc);
        acc.pop();
      }
    }
    dfs(1, len, targetSum, []);
    sumTableCache[key] = out;
    return out;
  }

  /* ---------------- PERCENTILE MATH (LOG-NORMAL CDF) ---------------- */
  function erf(x) {
    const sign = x < 0 ? -1 : 1;
    const ax = Math.abs(x);
    const tVal = 1 / (1 + 0.3275911 * ax);
    const y = 1 - (((((1.061405429 * tVal - 1.453152027) * tVal) + 1.421413741) * tVal - 0.284496736) * tVal + 0.254829592) * tVal * Math.exp(-ax * ax);
    return sign * y;
  }

  function computeSpeedPercentile(activeSeconds, calibration) {
    const sec = Math.max(15, activeSeconds || 120);
    const median = (calibration && calibration.medianSec) || 160;
    const sigma = (calibration && calibration.sigma) || 0.43;
    const z = (Math.log(sec) - Math.log(median)) / (sigma * Math.SQRT2);
    const cdf = 0.5 * (1 + erf(z));
    const fasterPct = Math.round(100 * (1 - cdf));
    return Math.max(5, Math.min(99, fasterPct));
  }

  /* ---------------- DATE & DAY INDEX ---------------- */
  function localDateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function daysBetween(isoA, isoB) {
    const [ya, ma, da] = isoA.split("-").map(Number);
    const [yb, mb, db] = isoB.split("-").map(Number);
    const ua = Date.UTC(ya, ma - 1, da);
    const ub = Date.UTC(yb, mb - 1, db);
    return Math.floor((ub - ua) / 86400000);
  }

  /* ---------------- STATE ---------------- */
  let poolData = null;
  let puzzle = null;
  let dayNumber = 1;
  let todayIso = localDateKey(new Date());
  let isPreviewDay = false;

  let prefs = {
    largePrint: false,
    highContrast: false,
    showHelper: true,
    includeSpeed: true,
    notified: false,
    coachDismissed: false
  };

  let activeTab = "daily"; // "daily" | "wkiller" | "wkakuro"
  let coachStepCount = 0;  // 0, 1, 2 = active guided moves; 3 = done banner
  let coachTarget = null;  // { cell, digit, text }

  let state = {
    puzzleId: "",
    values: {},      // "r,c" -> int (1..maxDigit)
    notes: {},       // "r,c" -> int[]
    crossed: {},     // "groupId:1+2+3" -> true
    undoStack: [],
    hintsUsed: 0,
    mistakesByGroup: {}, // groupId -> true
    hintsByGroup: {},    // groupId -> true
    solved: false,
    activeSeconds: 0,
    startedTracked: false
  };

  let selectedCell = null; // "r,c"
  let notesMode = false;
  let activeHint = null;
  let timerInterval = null;
  let countdownInterval = null;

  /* ---------------- PREFS & PERSISTENCE ---------------- */
  function loadPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_PREFS) || "{}");
      prefs = { ...prefs, ...saved };
    } catch (_) {}
  }

  function savePrefs() {
    try { localStorage.setItem(STORAGE_PREFS, JSON.stringify(prefs)); } catch (_) {}
  }

  function saveState() {
    if (!puzzle) return;
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_STATE) || "{}");
      all[puzzle.id] = state;
      localStorage.setItem(STORAGE_STATE, JSON.stringify(all));
    } catch (_) {}
  }

  function loadStateForPuzzle(p) {
    const fresh = {
      puzzleId: p.id,
      values: {},
      notes: {},
      crossed: {},
      undoStack: [],
      hintsUsed: 0,
      mistakesByGroup: {},
      hintsByGroup: {},
      solved: false,
      activeSeconds: 0,
      startedTracked: false
    };
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_STATE) || "{}");
      if (all[p.id] && all[p.id].puzzleId === p.id) {
        return { ...fresh, ...all[p.id] };
      }
    } catch (_) {}
    return fresh;
  }

  function loadStreak() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_STREAK) || '{"count":0,"lastDate":""}');
    } catch (_) {
      return { count: 0, lastDate: "" };
    }
  }

  function recordDailyWinInStreak() {
    if (isPreviewDay) return loadStreak().count;
    const s = loadStreak();
    if (s.lastDate === todayIso) return s.count;
    const diff = s.lastDate ? daysBetween(s.lastDate, todayIso) : 999;
    const next = {
      count: diff === 1 ? s.count + 1 : 1,
      lastDate: todayIso
    };
    try { localStorage.setItem(STORAGE_STREAK, JSON.stringify(next)); } catch (_) {}
    return next.count;
  }

  /* ---------------- URL SNAPSHOT (#s=...) ---------------- */
  function encodeSnapshot() {
    const payload = { id: puzzle.id, v: state.values };
    const b64 = btoa(JSON.stringify(payload)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return b64;
  }

  function tryLoadSnapshotFromHash() {
    const hash = window.location.hash || "";
    const match = hash.match(/s=([A-Za-z0-9_-]+)/);
    if (!match) return;
    try {
      let b64 = match[1].replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const decoded = JSON.parse(atob(b64));
      if (decoded && decoded.id === puzzle.id && decoded.v && typeof decoded.v === "object") {
        state.values = { ...decoded.v };
      }
    } catch (_) {}
  }

  /* ---------------- PUZZLE HELPERS ---------------- */
  function cellKey(r, c) { return `${r},${c}`; }

  function solutionValue(r, c) {
    if (puzzle.mode === "killer") return puzzle.solution[r][c];
    return puzzle.solution[cellKey(r, c)];
  }

  function allPlayableKeys() {
    if (puzzle.mode === "killer") {
      const keys = [];
      for (let r = 0; r < puzzle.size; r++) {
        for (let c = 0; c < puzzle.size; c++) keys.push(cellKey(r, c));
      }
      return keys;
    }
    const keys = [];
    for (let r = 0; r < puzzle.rows; r++) {
      for (let c = 0; c < puzzle.cols; c++) {
        if (puzzle.grid[r][c] === ".") keys.push(cellKey(r, c));
      }
    }
    return keys;
  }

  function getCellGroups(key) {
    const [r, c] = key.split(",").map(Number);
    if (puzzle.mode === "killer") {
      const cage = puzzle.cages.find((cg) => cg.cells.some(([rr, cc]) => rr === r && cc === c));
      return cage ? [{ type: "cage", id: cage.id, sum: cage.sum, cells: cage.cells }] : [];
    }
    return puzzle.runs
      .filter((run) => run.cells.some(([rr, cc]) => rr === r && cc === c))
      .map((run) => ({ type: run.dir === "H" ? "across" : "down", id: run.id, sum: run.sum, cells: run.cells }));
  }

  function getKillerCageIndexMap() {
    const map = {};
    if (puzzle.mode !== "killer") return map;
    puzzle.cages.forEach((cg, idx) => {
      cg.cells.forEach(([r, c]) => { map[cellKey(r, c)] = idx; });
    });
    return map;
  }

  const UNIQUE_CAGE_PALETTE = [
    "#FCE2CC", "#D7ECFA", "#D7F0DF", "#E9DDF7",
    "#FAF0C2", "#FADCE3", "#D2EFEA", "#E6F2CC",
    "#DCE2FA", "#F6DFD2", "#D5EAF0", "#F3E0F2",
    "#F5E8C8", "#DCF0D0", "#E3E6F8", "#FCE7D6"
  ];

  function hexToRgb(hex) {
    const v = parseInt(hex.slice(1), 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  }

  function hslToHex(h, s, l) {
    const a = s * Math.min(l, 1 - l);
    const f = (n) => {
      const k = (n + h * 12) % 12;
      const c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * c).toString(16).padStart(2, "0");
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  }

  function colorDistHex(a, b) {
    const [r1, g1, b1] = hexToRgb(a);
    const [r2, g2, b2] = hexToRgb(b);
    const dr = (r1 - r2) / 255, dg = (g1 - g2) / 255, db = (b1 - b2) / 255;
    return Math.sqrt(2.2 * dr * dr + 4.0 * dg * dg + 3.0 * db * db);
  }

  function computeCageColors() {
    const colors = {};
    if (puzzle.mode !== "killer") return colors;
    const count = puzzle.cages.length;
    const pool = [];
    const seen = new Set();
    for (let i = 0; i < Math.min(count, UNIQUE_CAGE_PALETTE.length); i++) {
      pool.push(UNIQUE_CAGE_PALETTE[i]);
      seen.add(UNIQUE_CAGE_PALETTE[i].toUpperCase());
    }
    const golden = 0.61803398875;
    let step = 0;
    while (pool.length < count && step < 300) {
      const h = (0.07 + step * golden) % 1;
      const tier = step % 3;
      const s = tier === 0 ? 0.62 : (tier === 1 ? 0.45 : 0.72);
      const l = tier === 0 ? 0.90 : (tier === 1 ? 0.87 : 0.92);
      const hex = hslToHex(h, s, l).toUpperCase();
      if (!seen.has(hex)) { seen.add(hex); pool.push(hex); }
      step++;
    }

    const cellToCage = getKillerCageIndexMap();
    const adj = puzzle.cages.map(() => new Set());
    puzzle.cages.forEach((cg, idx) => {
      cg.cells.forEach(([r, c]) => {
        [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([dr, dc]) => {
          const nb = cellToCage[cellKey(r + dr, c + dc)];
          if (nb !== undefined && nb !== idx) adj[idx].add(nb);
        });
      });
    });

    const order = puzzle.cages.map((_, i) => i).sort((a, b) => (adj[b].size - adj[a].size) || (a - b));
    const usedPool = new Array(pool.length).fill(false);
    order.forEach((cgIdx) => {
      let bestPi = -1, bestScore = -1;
      for (let pi = 0; pi < pool.length; pi++) {
        if (usedPool[pi]) continue;
        let minD = 999, anyNb = false;
        adj[cgIdx].forEach((nb) => {
          if (colors[nb]) {
            anyNb = true;
            const d = colorDistHex(pool[pi], colors[nb]);
            if (d < minD) minD = d;
          }
        });
        const score = anyNb ? minD : (1000 - pi);
        if (score > bestScore) { bestScore = score; bestPi = pi; }
      }
      if (bestPi < 0) bestPi = 0;
      usedPool[bestPi] = true;
      colors[cgIdx] = pool[bestPi];
    });
    return colors;
  }

  function getConflictingKeys() {
    const errors = new Set();
    if (puzzle.mode === "killer") {
      const n = puzzle.size;
      const checkGroup = (cells) => {
        const seen = {};
        cells.forEach(([r, c]) => {
          const k = cellKey(r, c);
          const v = state.values[k];
          if (!v) return;
          if (seen[v]) {
            errors.add(k);
            errors.add(seen[v]);
          } else {
            seen[v] = k;
          }
        });
      };
      for (let r = 0; r < n; r++) checkGroup(Array.from({ length: n }, (_, c) => [r, c]));
      for (let c = 0; c < n; c++) checkGroup(Array.from({ length: n }, (_, r) => [r, c]));
      const br = puzzle.boxRows, bc = puzzle.boxCols;
      for (let r0 = 0; r0 < n; r0 += br) {
        for (let c0 = 0; c0 < n; c0 += bc) {
          const cells = [];
          for (let dr = 0; dr < br; dr++) for (let dc = 0; dc < bc; dc++) cells.push([r0 + dr, c0 + dc]);
          checkGroup(cells);
        }
      }
      puzzle.cages.forEach((cg) => {
        checkGroup(cg.cells);
        let sum = 0, filled = 0;
        cg.cells.forEach(([r, c]) => {
          const v = state.values[cellKey(r, c)];
          if (v) { sum += v; filled++; }
        });
        if ((filled === cg.cells.length && sum !== cg.sum) || sum > cg.sum) {
          cg.cells.forEach(([r, c]) => {
            if (state.values[cellKey(r, c)]) errors.add(cellKey(r, c));
          });
        }
      });
    } else {
      puzzle.runs.forEach((run) => {
        const seen = {};
        let sum = 0, filled = 0;
        run.cells.forEach(([r, c]) => {
          const k = cellKey(r, c);
          const v = state.values[k];
          if (!v) return;
          sum += v;
          filled++;
          if (seen[v]) {
            errors.add(k);
            errors.add(seen[v]);
          } else {
            seen[v] = k;
          }
        });
        if ((filled === run.cells.length && sum !== run.sum) || sum > run.sum) {
          run.cells.forEach(([r, c]) => {
            if (state.values[cellKey(r, c)]) errors.add(cellKey(r, c));
          });
        }
      });
    }
    return errors;
  }

  function getWrongAgainstSolutionKeys() {
    const wrong = [];
    allPlayableKeys().forEach((k) => {
      const v = state.values[k];
      if (v) {
        const [r, c] = k.split(",").map(Number);
        if (v !== solutionValue(r, c)) wrong.push(k);
      }
    });
    return wrong;
  }

  function isPuzzleSolved() {
    const keys = allPlayableKeys();
    for (const k of keys) {
      const [r, c] = k.split(",").map(Number);
      if (state.values[k] !== solutionValue(r, c)) return false;
    }
    return true;
  }

  /* ---------------- HUMAN LOGICAL HINTS ---------------- */
  function findHumanHint() {
    // 1. Free mistake cleanup first!
    const wrong = getWrongAgainstSolutionKeys();
    if (wrong.length > 0) {
      return { type: "mistakes", cells: wrong };
    }

    const keys = allPlayableKeys();
    const emptyKeys = keys.filter((k) => !state.values[k]);
    if (emptyKeys.length === 0) return null;

    if (puzzle.mode === "killer") {
      // Single-cell cage
      for (const cg of puzzle.cages) {
        if (cg.cells.length === 1) {
          const k = cellKey(cg.cells[0][0], cg.cells[0][1]);
          if (!state.values[k]) {
            return {
              type: "step",
              cell: k,
              digit: cg.sum,
              groupCells: cg.cells,
              groupId: cg.id,
              text: t("hintSingleCage", { sum: cg.sum, digit: cg.sum })
            };
          }
        }
      }
      // Last empty in cage
      for (const cg of puzzle.cages) {
        const open = cg.cells.filter(([r, c]) => !state.values[cellKey(r, c)]);
        if (open.length === 1) {
          const [r, c] = open[0];
          const d = solutionValue(r, c);
          return {
            type: "step",
            cell: cellKey(r, c),
            digit: d,
            groupCells: cg.cells,
            groupId: cg.id,
            text: t("hintLastInCage", { sum: cg.sum, digit: d })
          };
        }
      }
      // Last empty in row/col/box
      const n = puzzle.size;
      const houses = [];
      for (let r = 0; r < n; r++) houses.push({ name: t("houseRow"), cells: Array.from({ length: n }, (_, c) => [r, c]) });
      for (let c = 0; c < n; c++) houses.push({ name: t("houseCol"), cells: Array.from({ length: n }, (_, r) => [r, c]) });
      for (let r0 = 0; r0 < n; r0 += puzzle.boxRows) {
        for (let c0 = 0; c0 < n; c0 += puzzle.boxCols) {
          const cells = [];
          for (let dr = 0; dr < puzzle.boxRows; dr++) for (let dc = 0; dc < puzzle.boxCols; dc++) cells.push([r0 + dr, c0 + dc]);
          houses.push({ name: t("houseBox"), cells });
        }
      }
      for (const h of houses) {
        const open = h.cells.filter(([r, c]) => !state.values[cellKey(r, c)]);
        if (open.length === 1) {
          const [r, c] = open[0];
          const k = cellKey(r, c);
          const d = solutionValue(r, c);
          const cg = getCellGroups(k)[0];
          return {
            type: "step",
            cell: k,
            digit: d,
            groupCells: h.cells,
            groupId: cg ? cg.id : "",
            text: t("hintLastInHouse", { house: h.name, digit: d })
          };
        }
      }
      // Rule of 21 Innie
      for (const h of houses) {
        const hSet = new Set(h.cells.map(([r, c]) => cellKey(r, c)));
        const inside = puzzle.cages.filter((cg) => cg.cells.every(([r, c]) => hSet.has(cellKey(r, c))));
        const cov = new Set();
        inside.forEach((cg) => cg.cells.forEach(([r, c]) => cov.add(cellKey(r, c))));
        const unk = h.cells.filter(([r, c]) => !cov.has(cellKey(r, c)) && !state.values[cellKey(r, c)]);
        if (unk.length === 1) {
          const [r, c] = unk[0];
          const k = cellKey(r, c);
          const d = solutionValue(r, c);
          const cg = getCellGroups(k)[0];
          return {
            type: "step",
            cell: k,
            digit: d,
            groupCells: h.cells,
            groupId: cg ? cg.id : "",
            text: t("hintRule21", { digit: d })
          };
        }
      }
      // Fallback: pick most constrained empty cell (smallest cage)
      const bestCg = puzzle.cages
        .filter((cg) => cg.cells.some(([r, c]) => !state.values[cellKey(r, c)]))
        .sort((a, b) => a.cells.length - b.cells.length)[0];
      const [r, c] = bestCg.cells.find(([rr, cc]) => !state.values[cellKey(rr, cc)]);
      const d = solutionValue(r, c);
      return {
        type: "step",
        cell: cellKey(r, c),
        digit: d,
        groupCells: bestCg.cells,
        groupId: bestCg.id,
        text: t("hintCrossCombo", { sum: bestCg.sum, digit: d })
      };
    } else {
      // Kakuro: Last empty in run
      for (const run of puzzle.runs) {
        const open = run.cells.filter(([r, c]) => !state.values[cellKey(r, c)]);
        if (open.length === 1) {
          const [r, c] = open[0];
          const d = solutionValue(r, c);
          return {
            type: "step",
            cell: cellKey(r, c),
            digit: d,
            groupCells: run.cells,
            groupId: run.id,
            text: t("hintLastInRun", { dir: run.dir === "H" ? t("dirH") : t("dirV"), sum: run.sum, digit: d })
          };
        }
      }
      // Direct combo intersection
      for (const k of emptyKeys) {
        const groups = getCellGroups(k);
        if (groups.length === 2) {
          const sets = groups.map((g) => {
            const used = new Set();
            let rem = g.sum;
            let openCnt = 0;
            g.cells.forEach(([r, c]) => {
              const v = state.values[cellKey(r, c)];
              if (v) { used.add(v); rem -= v; } else openCnt++;
            });
            const allowed = new Set();
            getSumCombos(openCnt, rem, 9).forEach((cb) => {
              if (!cb.some((x) => used.has(x))) cb.forEach((x) => allowed.add(x));
            });
            return allowed;
          });
          const inter = [...sets[0]].filter((x) => sets[1].has(x));
          if (inter.length === 1) {
            return {
              type: "step",
              cell: k,
              digit: inter[0],
              groupCells: [...groups[0].cells, ...groups[1].cells],
              groupId: groups[0].id,
              text: t("hintCrossCombo", { sum: `${groups[0].sum} / ${groups[1].sum}`, digit: inter[0] })
            };
          }
        }
      }
      // Fallback: shortest open run
      const bestRun = puzzle.runs
        .filter((run) => run.cells.some(([r, c]) => !state.values[cellKey(r, c)]))
        .sort((a, b) => a.cells.length - b.cells.length)[0];
      const [r, c] = bestRun.cells.find(([rr, cc]) => !state.values[cellKey(rr, cc)]);
      const d = solutionValue(r, c);
      return {
        type: "step",
        cell: cellKey(r, c),
        digit: d,
        groupCells: bestRun.cells,
        groupId: bestRun.id,
        text: t("hintFallback", { digit: d })
      };
    }
  }

  /* ---------------- ACTIONS ---------------- */
  function pushUndoSnapshot() {
    state.undoStack.push({
      values: { ...state.values },
      notes: JSON.parse(JSON.stringify(state.notes))
    });
    if (state.undoStack.length > 120) state.undoStack.shift();
  }

  function ensureStartedTracked() {
    if (!state.startedTracked) {
      state.startedTracked = true;
      trackEvent("daily_started", { puzzleId: puzzle.id, mode: puzzle.mode, day: dayNumber });
    }
  }

  function setDigit(digit) {
    if (!selectedCell || state.solved) return;
    ensureStartedTracked();
    activeHint = null;
    pushUndoSnapshot();

    if (notesMode) {
      if (state.values[selectedCell]) return;
      const cur = new Set(state.notes[selectedCell] || []);
      if (cur.has(digit)) cur.delete(digit);
      else cur.add(digit);
      state.notes[selectedCell] = [...cur].sort((a, b) => a - b);
    } else {
      if (state.values[selectedCell] === digit) {
        delete state.values[selectedCell];
      } else {
        state.values[selectedCell] = digit;
        delete state.notes[selectedCell];
        autoCleanPeerNotes(selectedCell, digit);
        // Track soft mistake for spoiler-free emoji grid
        const [r, c] = selectedCell.split(",").map(Number);
        if (digit !== solutionValue(r, c)) {
          getCellGroups(selectedCell).forEach((g) => { state.mistakesByGroup[g.id] = true; });
        } else if (coachTarget && selectedCell === coachTarget.cell && digit === coachTarget.digit && coachStepCount < 3) {
          coachStepCount++;
          computeCoachStep(true);
        }
      }
    }

    if (isPuzzleSolved()) {
      handleVictory();
    } else {
      saveState();
      renderAll();
    }
  }

  function autoCleanPeerNotes(key, digit) {
    const [r, c] = key.split(",").map(Number);
    const peers = new Set();
    if (puzzle.mode === "killer") {
      const n = puzzle.size;
      for (let i = 0; i < n; i++) {
        peers.add(cellKey(r, i));
        peers.add(cellKey(i, c));
      }
      const r0 = Math.floor(r / puzzle.boxRows) * puzzle.boxRows;
      const c0 = Math.floor(c / puzzle.boxCols) * puzzle.boxCols;
      for (let dr = 0; dr < puzzle.boxRows; dr++) {
        for (let dc = 0; dc < puzzle.boxCols; dc++) peers.add(cellKey(r0 + dr, c0 + dc));
      }
    }
    getCellGroups(key).forEach((g) => g.cells.forEach(([rr, cc]) => peers.add(cellKey(rr, cc))));
    peers.forEach((pk) => {
      if (state.notes[pk]) {
        state.notes[pk] = state.notes[pk].filter((x) => x !== digit);
      }
    });
  }

  function eraseCell() {
    if (!selectedCell || state.solved) return;
    if (!state.values[selectedCell] && !(state.notes[selectedCell] && state.notes[selectedCell].length)) return;
    activeHint = null;
    pushUndoSnapshot();
    delete state.values[selectedCell];
    delete state.notes[selectedCell];
    saveState();
    renderAll();
  }

  function undoMove() {
    if (state.solved || state.undoStack.length === 0) return;
    activeHint = null;
    const prev = state.undoStack.pop();
    state.values = prev.values;
    state.notes = prev.notes;
    saveState();
    renderAll();
  }

  function requestHint() {
    if (state.solved) return;
    const hint = findHumanHint();
    if (!hint) return;
    if (hint.type === "step" && state.hintsUsed >= MAX_FREE_HINTS) {
      showToast(t("hintNoneLeft"));
      return;
    }
    activeHint = hint;
    if (hint.type === "step") {
      selectedCell = hint.cell;
    }
    renderAll();
  }

  function applyActiveHint() {
    if (!activeHint) return;
    pushUndoSnapshot();
    if (activeHint.type === "mistakes") {
      activeHint.cells.forEach((k) => delete state.values[k]);
      activeHint = null;
      saveState();
      renderAll();
      return;
    }
    const { cell, digit, groupId } = activeHint;
    state.hintsUsed++;
    if (groupId) state.hintsByGroup[groupId] = true;
    state.values[cell] = digit;
    delete state.notes[cell];
    autoCleanPeerNotes(cell, digit);
    activeHint = null;
    trackEvent("daily_hint_applied", { puzzleId: puzzle.id, hintsUsed: state.hintsUsed });
    if (isPuzzleSolved()) {
      handleVictory();
    } else {
      saveState();
      renderAll();
    }
  }

  function handleVictory() {
    state.solved = true;
    activeHint = null;
    stopSilentClock();
    const streak = recordDailyWinInStreak();
    saveState();
    const pct = computeSpeedPercentile(state.activeSeconds, puzzle.calibration);
    trackEvent("daily_completed", {
      puzzleId: puzzle.id,
      mode: puzzle.mode,
      hintsUsed: state.hintsUsed,
      activeSeconds: state.activeSeconds,
      percentile: pct,
      streak
    });
    renderAll();
    const vc = document.getElementById("victory-card");
    if (vc) vc.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ---------------- SILENT BACKGROUND CLOCK (NO TIMER ON SCREEN!) ---------------- */
  function startSilentClock() {
    stopSilentClock();
    timerInterval = setInterval(() => {
      if (!state.solved && document.visibilityState === "visible") {
        state.activeSeconds += 1;
        if (state.activeSeconds % 10 === 0) saveState();
      }
    }, 1000);
  }

  function stopSilentClock() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  /* ---------------- SPOILER-FREE SHARE CARD & CANVAS IMAGE ---------------- */
  function buildEmojiGrid() {
    const groups = puzzle.mode === "killer" ? puzzle.cages : puzzle.runs;
    const tiles = groups.map((g) => {
      if (state.hintsByGroup[g.id]) return "💡";
      if (state.mistakesByGroup[g.id]) return "🟨";
      return "🟩";
    });
    const perRow = tiles.length <= 10 ? 5 : 6;
    const rows = [];
    for (let i = 0; i < tiles.length; i += perRow) {
      rows.push(tiles.slice(i, i + perRow).join(""));
    }
    return rows.join("\n");
  }

  function buildShareText() {
    const pct = computeSpeedPercentile(state.activeSeconds, puzzle.calibration);
    const streak = loadStreak().count || 1;
    const numStr = String(dayNumber).padStart(3, "0");
    const line1 = `✉️ Postcard Logic #${numStr} · ${puzzle.label}`;
    const line2 = prefs.includeSpeed
      ? `⚡ ${t("fasterThan", { pct })} · ${t("calmlySolved", { hints: state.hintsUsed })} · 🔥 ${streak}`
      : `🌿 ${t("calmlySolved", { hints: state.hintsUsed })} · 🔥 ${streak}`;
    const grid = buildEmojiGrid();
    const url = `https://easycube-games.github.io/daily/?utm_source=share&utm_medium=daily_card&utm_campaign=d${numStr}`;
    return `${line1}\n${line2}\n${grid}\n${url}`;
  }

  async function shareResult() {
    const text = buildShareText();
    trackEvent("share_clicked", { puzzleId: puzzle.id, includeSpeed: prefs.includeSpeed });
    if (navigator.share) {
      try {
        await navigator.share({ title: "Postcard Logic Daily", text });
        return;
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast(t("copiedToast"));
    } catch (_) {
      window.prompt("Copy result:", text);
    }
  }

  function downloadPostcardPng() {
    trackEvent("share_image_clicked", { puzzleId: puzzle.id });
    const img = document.getElementById("victory-postcard-img");
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1320;
    const ctx = canvas.getContext("2d");

    // Warm cream paper card
    ctx.fillStyle = "#f7f1e3";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#d8ccb4";
    ctx.lineWidth = 8;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    // Draw watercolor artwork
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, 72, 72, 936, 624);
    }

    // Stamp badge
    ctx.fillStyle = "#fffbf2";
    ctx.fillRect(710, 96, 270, 56);
    ctx.strokeStyle = "#c45d3e";
    ctx.lineWidth = 3;
    ctx.strokeRect(710, 96, 270, 56);
    ctx.fillStyle = "#9f462c";
    ctx.font = "bold 24px Georgia, serif";
    ctx.fillText(`DAILY #${String(dayNumber).padStart(3, "0")}`, 742, 133);

    const pc = getPostcardMeta(puzzle.postcardIndex || 0);
    ctx.fillStyle = "#1f2d3d";
    ctx.font = "bold 44px Georgia, serif";
    ctx.fillText(pc.title, 72, 770);

    ctx.fillStyle = "#4f7f69";
    ctx.font = "bold 30px -apple-system, sans-serif";
    const pct = computeSpeedPercentile(state.activeSeconds, puzzle.calibration);
    const statLine = prefs.includeSpeed
      ? `${puzzle.label}  ·  ${t("fasterThan", { pct })}  ·  ${t("calmlySolved", { hints: state.hintsUsed })}`
      : `${puzzle.label}  ·  ${t("calmlySolved", { hints: state.hintsUsed })}`;
    ctx.fillText(statLine, 72, 828);

    // Emoji grid lines
    const lines = buildEmojiGrid().split("\n");
    ctx.font = "54px -apple-system, sans-serif";
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, 72, 935 + idx * 72);
    });

    // Footer URL
    ctx.fillStyle = "#566370";
    ctx.font = "bold 28px -apple-system, sans-serif";
    ctx.fillText("easycube-games.github.io/daily", 72, 1235);

    const a = document.createElement("a");
    a.download = `postcard-logic-daily-${String(dayNumber).padStart(3, "0")}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  }

  /* ---------------- RENDERING ---------------- */
  function applyPrefsToDom() {
    document.documentElement.dataset.large = prefs.largePrint ? "true" : "false";
    document.documentElement.dataset.theme = prefs.highContrast ? "hc" : "paper";
    document.getElementById("btn-large").setAttribute("aria-pressed", String(prefs.largePrint));
    document.getElementById("btn-contrast").setAttribute("aria-pressed", String(prefs.highContrast));
  }

  function renderStaticTexts() {
    document.title = t("pageTitle");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      el.textContent = t(k);
    });
    const langSel = document.getElementById("lang-select");
    if (langSel) langSel.value = currentLang;
  }

  function renderHeader() {
    const numStr = String(dayNumber).padStart(3, "0");
    document.getElementById("puzzle-num-badge").textContent = `#${numStr} · ${puzzle.label}`;
    const streak = loadStreak().count;
    const streakEl = document.getElementById("header-streak");
    streakEl.textContent = streak > 0 ? `🔥 ${t("streakLabel", { n: streak })}` : "";
  }

  function renderBoard() {
    const board = document.getElementById("grid-board");
    board.innerHTML = "";
    const errors = getConflictingKeys();

    const hintGroupSet = new Set(
      activeHint && activeHint.groupCells ? activeHint.groupCells.map(([r, c]) => cellKey(r, c)) : []
    );
    const hintErrorSet = new Set(activeHint && activeHint.type === "mistakes" ? activeHint.cells : []);

    if (puzzle.mode === "killer") {
      const n = puzzle.size;
      board.className = "grid-board killer-board";
      board.style.gridTemplateColumns = `repeat(${n}, 1fr)`;
      const cageIndexMap = getKillerCageIndexMap();
      const cageColors = computeCageColors();
      const selectedVal = selectedCell ? state.values[selectedCell] : 0;
      const selParts = selectedCell ? selectedCell.split(",").map(Number) : null;

      // Top-left cell of each cage holds its sum label
      const sumAnchor = {};
      puzzle.cages.forEach((cg) => {
        const topLeft = [...cg.cells].sort((a, b) => (a[0] - b[0]) || (a[1] - b[1]))[0];
        sumAnchor[cellKey(topLeft[0], topLeft[1])] = cg.sum;
      });

      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const k = cellKey(r, c);
          const cgIdx = cageIndexMap[k];
          const cageHex = cageColors[cgIdx];
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "cell killer-cell";
          btn.style.background = cageHex;
          btn.dataset.cell = k;
          btn.setAttribute("aria-label", `Row ${r + 1} Col ${c + 1}`);

          if ((c + 1) % puzzle.boxCols === 0 && c < n - 1) btn.classList.add("box-right");
          if ((r + 1) % puzzle.boxRows === 0 && r < n - 1) btn.classList.add("box-bottom");

          // Inset dashed cage border edges
          const inset = document.createElement("span");
          inset.className = "cage-inset";
          if (selectedCell && cageIndexMap[selectedCell] === cgIdx) inset.classList.add("is-active-cage");
          if (cageIndexMap[cellKey(r - 1, c)] !== cgIdx) inset.classList.add("ct");
          if (cageIndexMap[cellKey(r + 1, c)] !== cgIdx) inset.classList.add("cb");
          if (cageIndexMap[cellKey(r, c - 1)] !== cgIdx) inset.classList.add("cl");
          if (cageIndexMap[cellKey(r, c + 1)] !== cgIdx) inset.classList.add("cr");
          btn.appendChild(inset);

          if (sumAnchor[k] !== undefined) {
            const sumEl = document.createElement("span");
            sumEl.className = "cage-sum";
            sumEl.style.background = cageHex;
            sumEl.textContent = String(sumAnchor[k]);
            btn.appendChild(sumEl);
          }

          if (selectedCell === k) btn.classList.add("is-selected");
          if (coachTarget && coachTarget.cell === k && !prefs.coachDismissed && !state.solved) btn.classList.add("is-coach-target");
          if (hintGroupSet.has(k)) btn.classList.add("is-hint-group");
          if (activeHint && activeHint.type === "step" && activeHint.cell === k) btn.classList.add("is-hint-target");
          if (errors.has(k) || hintErrorSet.has(k)) btn.classList.add("is-error");

          const val = state.values[k];
          if (val) {
            const span = document.createElement("span");
            span.className = "cell-val";
            span.textContent = String(val);
            btn.appendChild(span);
            if (selectedVal && selectedVal === val) btn.classList.add("is-same-digit");
          } else if (state.notes[k] && state.notes[k].length) {
            const notesEl = document.createElement("span");
            notesEl.className = "cell-notes";
            for (let d = 1; d <= n; d++) {
              const s = document.createElement("span");
              s.textContent = state.notes[k].includes(d) ? String(d) : "";
              notesEl.appendChild(s);
            }
            btn.appendChild(notesEl);
          }

          btn.addEventListener("click", () => {
            selectedCell = k;
            renderAll();
          });
          board.appendChild(btn);
        }
      }
    } else {
      // KAKURO
      board.className = "grid-board kakuro-board";
      board.style.gridTemplateColumns = `repeat(${puzzle.cols}, 1fr)`;
      const clueMap = {};
      puzzle.runs.forEach((run) => {
        const ck = cellKey(run.cr, run.cc);
        if (!clueMap[ck]) clueMap[ck] = {};
        clueMap[ck][run.dir] = run.sum;
      });
      const activeRunIds = new Set(selectedCell ? getCellGroups(selectedCell).map((g) => g.id) : []);
      const activePeerSet = new Set();
      if (selectedCell) {
        getCellGroups(selectedCell).forEach((g) => g.cells.forEach(([rr, cc]) => activePeerSet.add(cellKey(rr, cc))));
      }
      const selectedVal = selectedCell ? state.values[selectedCell] : 0;

      for (let r = 0; r < puzzle.rows; r++) {
        for (let c = 0; c < puzzle.cols; c++) {
          const k = cellKey(r, c);
          if (puzzle.grid[r][c] === "#") {
            const div = document.createElement("div");
            const cl = clueMap[k];
            div.className = cl ? "cell-solid cell-clue" : "cell-solid";
            if (cl) {
              if (cl.H !== undefined) {
                const s = document.createElement("span");
                s.className = "clue-across";
                s.textContent = String(cl.H);
                div.appendChild(s);
              }
              if (cl.V !== undefined) {
                const s = document.createElement("span");
                s.className = "clue-down";
                s.textContent = String(cl.V);
                div.appendChild(s);
              }
              const touchesActive = puzzle.runs.some((run) => run.cr === r && run.cc === c && activeRunIds.has(run.id));
              if (touchesActive) div.classList.add("is-active-clue");
            }
            board.appendChild(div);
          } else {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "cell";
            btn.dataset.cell = k;
            btn.setAttribute("aria-label", `Row ${r} Col ${c}`);

            if (activePeerSet.has(k)) btn.classList.add("is-peer");
            if (selectedCell === k) btn.classList.add("is-selected");
            if (coachTarget && coachTarget.cell === k && !prefs.coachDismissed && !state.solved) btn.classList.add("is-coach-target");
            if (hintGroupSet.has(k)) btn.classList.add("is-hint-group");
            if (activeHint && activeHint.type === "step" && activeHint.cell === k) btn.classList.add("is-hint-target");
            if (errors.has(k) || hintErrorSet.has(k)) btn.classList.add("is-error");

            const val = state.values[k];
            if (val) {
              const span = document.createElement("span");
              span.className = "cell-val";
              span.textContent = String(val);
              btn.appendChild(span);
              if (selectedVal && selectedVal === val) btn.classList.add("is-same-digit");
            } else if (state.notes[k] && state.notes[k].length) {
              const notesEl = document.createElement("span");
              notesEl.className = "cell-notes";
              for (let d = 1; d <= 9; d++) {
                const s = document.createElement("span");
                s.textContent = state.notes[k].includes(d) ? String(d) : "";
                notesEl.appendChild(s);
              }
              btn.appendChild(notesEl);
            }

            btn.addEventListener("click", () => {
              selectedCell = k;
              renderAll();
            });
            board.appendChild(btn);
          }
        }
      }
    }
  }

  function renderSumHelper() {
    const body = document.getElementById("helper-body");
    const toggleBtn = document.getElementById("btn-helper-toggle");
    toggleBtn.textContent = prefs.showHelper ? t("sumHelperHide") : t("sumHelperShow");
    body.style.display = prefs.showHelper ? "block" : "none";
    if (!prefs.showHelper) return;

    body.innerHTML = "";
    if (!selectedCell) {
      const p = document.createElement("div");
      p.className = "helper-group-title";
      p.textContent = t("noCellSelected");
      body.appendChild(p);
      return;
    }

    const groups = getCellGroups(selectedCell);
    groups.forEach((g) => {
      const row = document.createElement("div");
      row.className = "helper-group-row";

      const placedDigits = [];
      g.cells.forEach(([r, c]) => {
        const v = state.values[cellKey(r, c)];
        if (v) placedDigits.push(v);
      });
      const remSum = g.sum - placedDigits.reduce((a, b) => a + b, 0);

      const title = document.createElement("div");
      title.className = "helper-group-title";
      const labelKey = g.type === "cage" ? "cageLabel" : (g.type === "across" ? "acrossLabel" : "downLabel");
      let txt = t(labelKey, { sum: g.sum, len: g.cells.length });
      if (placedDigits.length > 0 && placedDigits.length < g.cells.length) {
        txt += ` · ${t("remainingLabel", { rem: remSum })}`;
      }
      title.textContent = txt;
      row.appendChild(title);

      const combos = getSumCombos(g.cells.length, g.sum, puzzle.maxDigit);
      const chipsWrap = document.createElement("div");
      chipsWrap.className = "combo-chips";

      combos.forEach((cb) => {
        const label = cb.join("+");
        const cKey = `${g.id}:${label}`;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "combo-chip";
        chip.textContent = label;
        const possible = placedDigits.every((d) => cb.includes(d));
        if (!possible) chip.classList.add("is-impossible");
        if (state.crossed[cKey]) chip.classList.add("is-crossed");
        chip.title = t("tapToCross");
        chip.addEventListener("click", () => {
          state.crossed[cKey] = !state.crossed[cKey];
          saveState();
          renderSumHelper();
        });
        chipsWrap.appendChild(chip);
      });

      row.appendChild(chipsWrap);
      body.appendChild(row);
    });
  }

  function renderHintBanner() {
    const banner = document.getElementById("hint-banner");
    const textEl = document.getElementById("hint-text");
    const applyBtn = document.getElementById("btn-hint-apply");
    if (!activeHint) {
      banner.classList.remove("is-open");
      return;
    }
    banner.classList.add("is-open");
    if (activeHint.type === "mistakes") {
      textEl.textContent = t("hintFreeMistakes");
      applyBtn.textContent = t("hintClearMistakes");
    } else {
      textEl.textContent = activeHint.text;
      applyBtn.textContent = t("hintApply");
    }
  }

  function renderControls() {
    const notesBtn = document.getElementById("btn-notes");
    notesBtn.setAttribute("aria-pressed", String(notesMode));
    const remHints = Math.max(0, MAX_FREE_HINTS - state.hintsUsed);
    document.getElementById("hint-count").textContent = `${remHints}/${MAX_FREE_HINTS}`;

    const pad = document.getElementById("numpad");
    pad.innerHTML = "";
    const maxD = puzzle.maxDigit;
    pad.className = maxD <= 6 ? "numpad cols-6" : "numpad cols-5";
    if (maxD === 4) pad.style.gridTemplateColumns = "repeat(4, 1fr)";
    else pad.style.gridTemplateColumns = "";

    // Count placed occurrences for Killer
    const counts = {};
    if (puzzle.mode === "killer") {
      Object.values(state.values).forEach((v) => { counts[v] = (counts[v] || 0) + 1; });
    }

    for (let d = 1; d <= maxD; d++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "num-btn";
      const rem = puzzle.mode === "killer" ? Math.max(0, puzzle.size - (counts[d] || 0)) : null;
      if (rem === 0) btn.classList.add("is-done");
      if (coachTarget && coachTarget.digit === d && !prefs.coachDismissed && !state.solved) {
        btn.classList.add("is-coach-num");
      }
      btn.innerHTML = `<span>${d}</span>${rem !== null ? `<span class="num-rem">${rem}</span>` : ""}`;
      btn.addEventListener("click", () => setDigit(d));
      pad.appendChild(btn);
    }

    if (maxD === 9) {
      const eraseBtn = document.createElement("button");
      eraseBtn.type = "button";
      eraseBtn.className = "num-btn";
      eraseBtn.style.fontSize = "16px";
      eraseBtn.textContent = "⌫";
      eraseBtn.setAttribute("aria-label", t("erase"));
      eraseBtn.addEventListener("click", eraseCell);
      pad.appendChild(eraseBtn);
    }
  }

  function renderVictory() {
    const card = document.getElementById("victory-card");
    if (!state.solved) {
      card.classList.remove("is-open");
      return;
    }
    card.classList.add("is-open");
    const pcIdx = puzzle.postcardIndex || 0;
    const pc = getPostcardMeta(pcIdx);
    const img = document.getElementById("victory-postcard-img");
    img.src = POSTCARD_IMAGES[pcIdx % POSTCARD_IMAGES.length];
    img.alt = pc.title;
    document.getElementById("postmark-label").textContent = `DAILY #${String(dayNumber).padStart(3, "0")}`;
    document.getElementById("victory-postcard-title").textContent = pc.title;
    document.getElementById("victory-postcard-note").textContent = pc.note;

    const pct = computeSpeedPercentile(state.activeSeconds, puzzle.calibration);
    const streak = loadStreak().count || 1;
    const stats = document.getElementById("victory-stats");
    stats.innerHTML = "";
    const pills = [
      prefs.includeSpeed ? { text: `⚡ ${t("fasterThan", { pct })}`, accent: true } : null,
      { text: `🌿 ${t("calmlySolved", { hints: state.hintsUsed })}` },
      { text: `🔥 ${t("streakLabel", { n: streak })}` }
    ].filter(Boolean);
    pills.forEach((p) => {
      const el = document.createElement("span");
      el.className = p.accent ? "stat-pill accent" : "stat-pill";
      el.textContent = p.text;
      stats.appendChild(el);
    });

    document.getElementById("emoji-preview").textContent = buildShareText();
    document.getElementById("toggle-speed").checked = prefs.includeSpeed;

    const nextModeLabel = puzzle.mode === "killer" ? "Kakuro 5×5" : "Killer 6×6";
    document.getElementById("btn-try-next").textContent = t("tryOtherMode", { mode: nextModeLabel });

    const notifyBtn = document.getElementById("btn-notify-app");
    if (prefs.notified) {
      notifyBtn.textContent = t("ctaAppDone");
      notifyBtn.disabled = true;
    } else {
      notifyBtn.textContent = t("ctaAppBtn");
      notifyBtn.disabled = false;
    }
  }

  function updateCountdown() {
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const diff = Math.max(0, Math.floor((tomorrow - now) / 1000));
    const h = String(Math.floor(diff / 3600)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    const s = String(diff % 60).padStart(2, "0");
    const el = document.getElementById("next-countdown");
    if (el) el.textContent = t("nextPuzzleIn", { time: `${h}:${m}:${s}` });
  }

  function renderRulesModal() {
    const list = document.getElementById("rules-list");
    list.innerHTML = "";
    const keys = puzzle.mode === "killer"
      ? ["rulesKiller1", "rulesKiller2", "rulesKiller3"]
      : ["rulesKakuro1", "rulesKakuro2", "rulesKakuro3"];
    keys.forEach((k) => {
      const li = document.createElement("li");
      li.textContent = t(k);
      list.appendChild(li);
    });
  }

  /* ---------------- INTERACTIVE 3-STEP LIVE COACH ---------------- */
  function computeCoachStep(autoSelect) {
    if (!puzzle || state.solved || prefs.coachDismissed || coachStepCount >= 3) {
      coachTarget = null;
      return;
    }
    const hint = findHumanHint();
    if (!hint || hint.type !== "step") {
      coachTarget = null;
      return;
    }
    let text = hint.text;
    if (puzzle.mode === "killer") {
      const cg = puzzle.cages.find((c) => c.id === hint.groupId);
      if (cg && cg.cells.length === 1) {
        text = t("coachKillerSingle", { sum: cg.sum, digit: hint.digit });
      } else if (cg && cg.cells.filter(([r, c]) => !state.values[cellKey(r, c)]).length === 1) {
        text = t("coachKillerCage", { sum: cg.sum, digit: hint.digit });
      } else {
        text = t("coachKillerGeneral", { max: puzzle.maxDigit, digit: hint.digit });
      }
    } else {
      text = coachStepCount === 0
        ? t("coachKakuroSingle", { digit: hint.digit })
        : t("coachKakuroGeneral", { digit: hint.digit });
    }
    coachTarget = { cell: hint.cell, digit: hint.digit, text };
    if (autoSelect) selectedCell = hint.cell;
  }

  function renderCoachBar() {
    const bar = document.getElementById("coach-bar");
    const titleEl = document.getElementById("coach-title");
    const textEl = document.getElementById("coach-text");
    if (!bar) return;

    // Update mode tabs active state
    const tabMap = { daily: "tab-daily", wkiller: "tab-wkiller", wkakuro: "tab-wkakuro" };
    Object.entries(tabMap).forEach(([k, id]) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("is-active", activeTab === k);
    });

    if (prefs.coachDismissed || state.solved) {
      bar.classList.remove("is-open");
      return;
    }

    if (coachStepCount >= 3) {
      bar.classList.add("is-open", "is-done");
      titleEl.textContent = "✓ " + t("coachTitle", { step: 3 });
      textEl.textContent = t("coachDone");
      return;
    }

    if (!coachTarget) computeCoachStep(false);
    if (!coachTarget) {
      bar.classList.remove("is-open");
      return;
    }

    bar.classList.add("is-open");
    bar.classList.remove("is-done");
    titleEl.textContent = t("coachTitle", { step: coachStepCount + 1 });
    textEl.textContent = coachTarget.text;
  }

  function renderAll() {
    applyPrefsToDom();
    renderStaticTexts();
    renderHeader();
    renderCoachBar();
    renderBoard();
    renderSumHelper();
    renderHintBanner();
    renderControls();
    renderVictory();
    renderRulesModal();
  }

  /* ---------------- TOAST ---------------- */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-open");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-open"), 2800);
  }

  /* ---------------- WIRE EVENTS ---------------- */
  function bindEvents() {
    document.getElementById("lang-select").addEventListener("change", (e) => {
      currentLang = e.target.value;
      try { localStorage.setItem(STORAGE_LANG, currentLang); } catch (_) {}
      renderAll();
    });

    document.getElementById("btn-large").addEventListener("click", () => {
      prefs.largePrint = !prefs.largePrint;
      savePrefs();
      renderAll();
    });

    document.getElementById("btn-contrast").addEventListener("click", () => {
      prefs.highContrast = !prefs.highContrast;
      savePrefs();
      renderAll();
    });

    document.getElementById("btn-helper-toggle").addEventListener("click", () => {
      prefs.showHelper = !prefs.showHelper;
      savePrefs();
      renderSumHelper();
    });

    document.getElementById("btn-notes").addEventListener("click", () => {
      notesMode = !notesMode;
      renderControls();
    });

    document.getElementById("btn-undo").addEventListener("click", undoMove);
    document.getElementById("btn-erase").addEventListener("click", eraseCell);
    document.getElementById("btn-hint").addEventListener("click", requestHint);
    document.getElementById("btn-hint-apply").addEventListener("click", applyActiveHint);
    document.getElementById("btn-hint-dismiss").addEventListener("click", () => {
      activeHint = null;
      renderAll();
    });

    document.getElementById("btn-ask-friend").addEventListener("click", async () => {
      const snap = encodeSnapshot();
      const base = `${window.location.origin}${window.location.pathname}?day=${dayNumber}`;
      const url = `${base}#s=${snap}`;
      trackEvent("ask_friend_clicked", { puzzleId: puzzle.id });
      try {
        await navigator.clipboard.writeText(url);
        showToast(t("friendLinkCopied"));
      } catch (_) {
        window.prompt("Share board link:", url);
      }
    });

    document.getElementById("toggle-speed").addEventListener("change", (e) => {
      prefs.includeSpeed = e.target.checked;
      savePrefs();
      renderVictory();
    });

    document.getElementById("btn-share-result").addEventListener("click", shareResult);
    document.getElementById("btn-save-image").addEventListener("click", downloadPostcardPng);

    document.getElementById("btn-try-next").addEventListener("click", () => {
      const nextDay = (dayNumber % poolData.count) + 1;
      isPreviewDay = true;
      loadPuzzleByDay(nextDay);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("btn-notify-app").addEventListener("click", () => {
      prefs.notified = true;
      savePrefs();
      trackEvent("cta_notify_clicked", { puzzleId: puzzle.id, day: dayNumber });
      renderVictory();
      showToast(t("ctaAppDone"));
    });

    document.querySelectorAll("[data-track-link]").forEach((link) => {
      link.addEventListener("click", () => {
        trackEvent(link.getAttribute("data-track-link"), { puzzleId: puzzle ? puzzle.id : "" });
      });
    });

    // Rules modal
    const modal = document.getElementById("rules-modal");
    document.getElementById("btn-rules").addEventListener("click", () => modal.classList.add("is-open"));
    document.getElementById("btn-rules-close").addEventListener("click", () => modal.classList.remove("is-open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("is-open"); });

    // Live Coach dismiss & Mode tabs (Daily / 30s Killer 4x4 / 30s Kakuro 4x4)
    document.getElementById("btn-coach-skip").addEventListener("click", () => {
      prefs.coachDismissed = true;
      coachTarget = null;
      savePrefs();
      renderAll();
    });
    document.getElementById("tab-daily").addEventListener("click", () => {
      activeTab = "daily";
      isPreviewDay = false;
      const diff = daysBetween(poolData.epochLocalDate, todayIso);
      loadPuzzleByDay(Math.max(1, diff + 1));
    });
    document.getElementById("tab-wkiller").addEventListener("click", () => {
      activeTab = "wkiller";
      isPreviewDay = true;
      loadCustomPuzzle(WARMUP_PUZZLES.killer);
    });
    document.getElementById("tab-wkakuro").addEventListener("click", () => {
      activeTab = "wkakuro";
      isPreviewDay = true;
      loadCustomPuzzle(WARMUP_PUZZLES.kakuro);
    });

    // Keyboard support for desktop players
    window.addEventListener("keydown", (e) => {
      if (modal.classList.contains("is-open")) {
        if (e.key === "Escape") modal.classList.remove("is-open");
        return;
      }
      if (!puzzle || state.solved) return;
      if (e.key >= "1" && e.key <= String(puzzle.maxDigit)) {
        setDigit(Number(e.key));
      } else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
        eraseCell();
      } else if (e.key === "n" || e.key === "N") {
        notesMode = !notesMode;
        renderControls();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        undoMove();
      } else if (e.key === "h" || e.key === "H") {
        requestHint();
      }
    });
  }

  function loadCustomPuzzle(p) {
    dayNumber = 0;
    puzzle = p;
    state = loadStateForPuzzle(puzzle);
    const keys = allPlayableKeys();
    selectedCell = keys[0] || null;
    activeHint = null;
    notesMode = false;
    prefs.coachDismissed = false;
    coachStepCount = 0;
    coachTarget = null;
    computeCoachStep(true);
    renderAll();
    if (!state.solved) startSilentClock();
  }

  function loadPuzzleByDay(dNum) {
    dayNumber = dNum;
    const idx = ((dNum - 1) % poolData.count + poolData.count) % poolData.count;
    puzzle = poolData.puzzles[idx];
    state = loadStateForPuzzle(puzzle);
    tryLoadSnapshotFromHash();
    const keys = allPlayableKeys();
    selectedCell = keys[0] || null;
    activeHint = null;
    notesMode = false;
    coachStepCount = Object.keys(state.values).length >= 3 ? 3 : Object.keys(state.values).length;
    coachTarget = null;
    computeCoachStep(true);
    renderAll();
    if (!state.solved) startSilentClock();
  }

  async function init() {
    loadPrefs();
    bindEvents();
    try {
      const resp = await fetch("puzzles.json", { cache: "no-cache" });
      poolData = await resp.json();
    } catch (err) {
      document.getElementById("grid-board").textContent = "Failed to load daily puzzle.";
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const forcedDay = parseInt(params.get("day") || "", 10);
    if (!Number.isNaN(forcedDay) && forcedDay >= 1) {
      isPreviewDay = true;
      loadPuzzleByDay(forcedDay);
    } else {
      const diff = daysBetween(poolData.epochLocalDate, todayIso);
      const computedDay = Math.max(1, diff + 1);
      loadPuzzleByDay(computedDay);
    }

    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
  }

  window.addEventListener("DOMContentLoaded", init);
})();
