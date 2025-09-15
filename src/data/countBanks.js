// src/data/countBanks.js

// B.1 uses emoji in the click-to-count screen
const EMOJI = ["🍎", "⭐", "⚽", "🦋", "🍌"];

// Some helpers for the non-click sets
const SHAPES = ["circle", "square", "triangle", "rectangle"];
const COLORS = ["#f2d64b", "#84c5f4", "#ffc857", "#7bd389"];
const DOT_PURPLE = "#8d7cf6";
const FRUITS = ["🍓", "🍎", "🍌", "⭐"];
export const COUNT_BANKS = {
  // B.1 — Learn to count (click each item)
  b1: Array.from({ length: 20 }).map((_, i) => {
    const count = (i % 3) + 1; // 1..3
    return {
      type: "count-click",
      promptA: "Count the items. Click each one to keep track as you count.",
      promptB: "How many are there?",
      count,
      options: ["1", "2", "3"],
      correctIndex: count - 1, // 0..2
      emoji: EMOJI[i % EMOJI.length], // shown by QT_Count_ClickableImages
      // src: "/img/apple.png",          // (optional) use images instead of emoji
    };
  }),

  // B.2 — Count objects (simple shapes, no clicking)
  b2: Array.from({ length: 20 }).map((_, i) => ({
    type: "count",
    prompt: "How many objects are there?",
    count: (i % 3) + 1,
    shape: SHAPES[i % SHAPES.length],
    color: COLORS[i % COLORS.length],
    options: ["1", "2", "3"],
    correctIndex: i % 3,
  })),

  // B.3 — Count dots (purple circles), per your screenshot
  b3: Array.from({ length: 20 }).map((_, i) => ({
    type: "count",
    prompt: "How many dots are there?",
    count: (i % 3) + 1,
    shape: "circle",
    color: DOT_PURPLE,
    options: ["1", "2", "3"],
    correctIndex: i % 3,
  })),

  // B.4 — Count shapes (mix of shapes & colors)
  b4: Array.from({ length: 20 }).map((_, i) => ({
    type: "count",
    prompt: "How many shapes are there?",
    count: (i % 3) + 1,
    shape: SHAPES[(i * 2) % SHAPES.length],
    color: COLORS[(i + 1) % COLORS.length],
    options: ["1", "2", "3"],
    correctIndex: i % 3,
  })),
  b5: Array.from({ length: 20 }).map((_, i) => ({
    type: "tenframe",
    prompt: "How many dots are on the frame?",
    count: (i % 3) + 1,
    color: DOT_PURPLE,
    options: ["1", "2", "3"],
    correctIndex: i % 3,
  })),
  b6: Array.from({ length: 20 }).map((_, i) => {
    const target = (i % 3) + 1; // 1..3
    return {
      type: "tenframe-build",
      prompt: `Put ${target} dots on the frame.`,
      target,
      color: DOT_PURPLE,
    };
  }),
  b7: Array.from({ length: 20 }).map((_, i) => {
    const target = (i % 3) + 1; // 1..3
    // Alternate which side is correct
    const correctOnLeft = i % 2 === 0;
    const other = target === 1 ? 2 : target === 2 ? 3 : 1;
    const counts = correctOnLeft ? [target, other] : [other, target];
    return {
      type: "which-shows",
      target,
      counts,
      prompt: `Which shows ${target}?`,
      emoji: FRUITS[i % FRUITS.length], // or use src: "/img/strawberry.png"
    };
  }),
};
