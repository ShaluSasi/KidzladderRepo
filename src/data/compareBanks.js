// src/data/compareBanks.js

/* ---------- E.1 helpers (Are there enough?) ---------- */
const PAIRS = [
  {
    topEmoji: "🖌️",
    topLabel: "paintbrush",
    bottomEmoji: "🥤",
    bottomLabel: "paint cup",
  },
  {
    topEmoji: "🍪",
    topLabel: "cookie",
    bottomEmoji: "🥛",
    bottomLabel: "glass",
  },
  {
    topEmoji: "🧼",
    topLabel: "bar of soap",
    bottomEmoji: "🧴",
    bottomLabel: "bottle",
  },
  {
    topEmoji: "✏️",
    topLabel: "pencil",
    bottomEmoji: "📒",
    bottomLabel: "notebook",
  },
];

const FEWER_EMOJI = [
  "🦴",
  "🐶",
  "🍓",
  "🚗",
  "🧸",
  "⭐",
  "🦋",
  "🍪",
  "🎈",
  "🧱",
];

const TEMPLATES = [
  "Are there enough {topPlural} for every {bottomSing}?",
  "Is there a {topSing} for each {bottomSing}?",
  "Do we have enough {topPlural} for each {bottomSing}?",
  "Is there one {topSing} for every {bottomSing}?",
];

function pluralize(noun) {
  const irregular = { glass: "glasses", brush: "brushes", box: "boxes" };
  if (irregular[noun]) return irregular[noun];
  if (
    noun.endsWith("ch") ||
    noun.endsWith("sh") ||
    noun.endsWith("x") ||
    noun.endsWith("s")
  )
    return noun + "es";
  if (noun.endsWith("y") && !"aeiou".includes(noun.at(-2) || "a"))
    return noun.slice(0, -1) + "ies";
  return noun + "s";
}
function makePrompt(tmpl, topSing, bottomSing) {
  return tmpl
    .replaceAll("{topSing}", topSing)
    .replaceAll("{bottomSing}", bottomSing)
    .replaceAll("{topPlural}", pluralize(topSing))
    .replaceAll("{bottomPlural}", pluralize(bottomSing));
}

/* ---------- E.2 helpers (More) ---------- */
const MORE_EMOJI = ["🐄", "💍", "🚗", "🍎", "⭐", "🦋", "🎈", "🧸", "🚀", "🍪"];

/* ---------- E.4 helpers (Mixed: more & fewer) ---------- */
const COMBO_EMOJI = [
  "🐱",
  "🐟",
  "🍓",
  "🚗",
  "🧸",
  "⭐",
  "🦋",
  "🍪",
  "🎈",
  "🧱",
  "🐮",
  "🔔",
];

function differentCounts(i) {
  // deterministic 1..5 values, not equal
  let a = ((i * 3) % 5) + 1;
  let b = (i % 5) + 1;
  if (a === b) b = (b % 5) + 1;
  return [a, b];
}

export const COMPARE_BANKS = {
  /* ========== E.1 — Are there enough? ========== */
  e1: Array.from({ length: 20 }).map((_, i) => {
    const topCount = (i % 5) + 1; // 1..5
    const bottomCount = ((i * 2) % 5) + 1; // 1..5
    const pair = PAIRS[i % PAIRS.length];
    const template = TEMPLATES[i % TEMPLATES.length];

    return {
      type: "enough",
      prompt: makePrompt(template, pair.topLabel, pair.bottomLabel),
      topCount,
      bottomCount,
      topEmoji: pair.topEmoji,
      bottomEmoji: pair.bottomEmoji,
      // requireExact: false, // set true if you later want strict 1-to-1
    };
  }),

  /* ========== E.2 — More ========== */
  e2: Array.from({ length: 20 }).map((_, i) => {
    let aCount = (i % 5) + 1; // 1..5
    let bCount = ((i * 2) % 5) + 1; // 1..5
    if (aCount === bCount) bCount = (bCount % 5) + 1; // avoid ties

    const aEmoji = MORE_EMOJI[i % MORE_EMOJI.length];
    const bEmoji = MORE_EMOJI[(i + 3) % MORE_EMOJI.length];

    return {
      type: "more",
      prompt: "Which group has more?",
      aCount,
      bCount,
      aEmoji,
      bEmoji,
    };
  }),

  /* ========== E.3 — Fewer ========== */
  e3: Array.from({ length: 20 }).map((_, i) => {
    let aCount = ((i * 2) % 5) + 1; // 1..5
    let bCount = (i % 5) + 1; // 1..5
    if (aCount === bCount) bCount = (bCount % 5) + 1; // avoid ties

    const aEmoji = FEWER_EMOJI[i % FEWER_EMOJI.length];
    const bEmoji = FEWER_EMOJI[(i + 4) % FEWER_EMOJI.length];

    return {
      type: "fewer",
      prompt: "Which group has fewer?",
      aCount,
      bCount,
      aEmoji,
      bEmoji,
    };
  }),

  /* ========== E.4 — Fewer and More (compare by counting) ========== */
  e4: Array.from({ length: 20 }).map((_, i) => {
    // Alternate: even -> more, odd -> fewer
    const mode = i % 2 === 0 ? "more" : "fewer";

    let [aCount, bCount] = differentCounts(i);
    // Enforce the intended relationship
    if (mode === "more" && aCount <= bCount) {
      [aCount, bCount] = [Math.max(aCount, bCount), Math.min(aCount, bCount)];
    }
    if (mode === "fewer" && aCount >= bCount) {
      [aCount, bCount] = [Math.min(aCount, bCount), Math.max(aCount, bCount)];
    }

    const aEmoji = COMBO_EMOJI[i % COMBO_EMOJI.length];
    const bEmoji = COMBO_EMOJI[(i + 5) % COMBO_EMOJI.length];

    return {
      type: mode, // "more" or "fewer"
      prompt: `Which group has ${mode}?`,
      aCount,
      bCount,
      aEmoji,
      bEmoji,
    };
  }),
};
