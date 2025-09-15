// src/data/count10Banks.js
const EMOJI = ["🍓", "🍎", "⭐", "⚽", "🦋", "🍌", "🍇", "🍒"]; // rotate as you like
const SHAPES = ["circle", "square", "triangle", "rectangle"];
const COLORS = [
  "#f2d64b",
  "#84c5f4",
  "#ffc857",
  "#7bd389",
  "#f59e0b",
  "#e57373",
];
const DOT_PURPLE = "#8d7cf6";
const OPT10 = Array.from({ length: 10 }, (_, i) => String(i + 1));

export const COUNT10_BANKS = {
  // D.1 — click-to-count (1..10)
  d1: Array.from({ length: 20 }).map((_, i) => {
    const count = (i % 10) + 1;
    return {
      type: "count-click",
      promptA: "Count the items. Click each one to keep track as you count.",
      promptB: "How many are there?",
      count,
      options: OPT10,
      correctIndex: count - 1,
      emoji: EMOJI[i % EMOJI.length],
      // src: "/img/strawberry.png", // optional image instead of emoji
    };
  }),

  // D.2 — count objects (simple shapes 1..10)
  d2: Array.from({ length: 20 }).map((_, i) => {
    const count = (i % 10) + 1;
    // Keep the same shape for each block of 10, vary colors
    const shapeIdx = Math.floor(i / 10) % SHAPES.length;
    return {
      type: "count",
      prompt: "How many objects are there?",
      count,
      shape: SHAPES[shapeIdx],
      color: COLORS[i % COLORS.length],
      options: OPT10,
      correctIndex: count - 1,
    };
  }),

  // D.3 — count dots (purple)
  d3: Array.from({ length: 20 }).map((_, i) => ({
    type: "count",
    prompt: "How many dots are there?",
    count: (i % 10) + 1,
    shape: "circle",
    color: DOT_PURPLE,
    options: OPT10,
    correctIndex: i % 10,
  })),

  // D.4 — count shapes (mix)
  d4: Array.from({ length: 20 }).map((_, i) => {
    const count = (i % 10) + 1;
    const shapeIdx = Math.floor(i / 10) % SHAPES.length;
    return {
      type: "count",
      prompt: "How many shapes are there?",
      count,
      shape: SHAPES[shapeIdx],
      color: COLORS[(i + 1) % COLORS.length],
      options: OPT10,
      correctIndex: count - 1,
    };
  }),

  // D.5 — count on ten frames (1..10)
  d5: Array.from({ length: 20 }).map((_, i) => ({
    type: "tenframe",
    prompt: "How many dots are on the frame?",
    count: (i % 10) + 1,
    color: DOT_PURPLE,
    options: OPT10,
    correctIndex: i % 10,
  })),

  // D.6 — build the number on the ten frame (1..10)
  d6: Array.from({ length: 20 }).map((_, i) => {
    const target = (i % 10) + 1;
    return {
      type: "tenframe-build",
      prompt: `Put ${target} dots on the frame.`,
      target,
      color: DOT_PURPLE,
    };
  }),

  // D.7 — represent numbers (two image boxes)
  d7: Array.from({ length: 20 }).map((_, i) => {
    const target = (i % 10) + 1;
    // choose a different number 1..10
    const other = ((target + 2 + (i % 7)) % 10) + 1; // guaranteed ≠ target
    const correctOnLeft = i % 2 === 0;
    const counts = correctOnLeft ? [target, other] : [other, target];
    return {
      type: "which-shows",
      prompt: `Which shows ${target}?`,
      target,
      counts,
      emoji: EMOJI[i % EMOJI.length], // or src: "/img/strawberry.png"
    };
  }),
};
