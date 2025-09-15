// src/data/count5Banks.js
const EMOJI = ["🍓", "🍎", "⭐", "⚽", "🦋", "🍌"]; // rotate any you like
const SHAPES = ["circle", "square", "triangle", "rectangle"];
const COLORS = ["#f2d64b", "#84c5f4", "#ffc857", "#7bd389", "#f59e0b"];
const DOT_PURPLE = "#8d7cf6";

export const COUNT5_BANKS = {
  // C.1 – click to count (1..5)
  c1: Array.from({ length: 20 }).map((_, i) => {
    const count = (i % 5) + 1;
    return {
      type: "count-click",
      promptA: "Count the items. Click each one to keep track as you count.",
      promptB: "How many are there?",
      count,
      options: ["1", "2", "3", "4", "5"],
      correctIndex: count - 1,
      emoji: EMOJI[i % EMOJI.length],
      // src: "/img/strawberry.png", // use images instead of emoji if you want
    };
  }),

  // C.2 – count objects (simple shapes)
  c2: Array.from({ length: 20 }).map((_, i) => {
    const count = (i % 5) + 1;
    const shapeIdx = Math.floor(i / 5) % SHAPES.length; // << decoupled from count
    const colorIdx = i % COLORS.length;
    return {
      type: "count",
      prompt: "How many objects are there?",
      count,
      shape: SHAPES[shapeIdx],
      color: COLORS[colorIdx],
      options: ["1", "2", "3", "4", "5"],
      correctIndex: count - 1,
    };
  }),

  // C.3 – count dots
  c3: Array.from({ length: 20 }).map((_, i) => ({
    type: "count",
    prompt: "How many dots are there?",
    count: (i % 5) + 1,
    shape: "circle",
    color: DOT_PURPLE,
    options: ["1", "2", "3", "4", "5"],
    correctIndex: i % 5,
  })),

  // C.4 – count shapes (mix)
  c4: Array.from({ length: 20 }).map((_, i) => {
    const count = (i % 5) + 1;
    const shapeIdx = Math.floor(i / 5) % SHAPES.length; // << decoupled
    const colorIdx = (i + 1) % COLORS.length;
    return {
      type: "count",
      prompt: "How many shapes are there?",
      count,
      shape: SHAPES[shapeIdx],
      color: COLORS[colorIdx],
      options: ["1", "2", "3", "4", "5"],
      correctIndex: count - 1,
    };
  }),

  // C.5 – count on ten frames (1..5)
  c5: Array.from({ length: 20 }).map((_, i) => ({
    type: "tenframe",
    prompt: "How many dots are on the frame?",
    count: (i % 5) + 1,
    color: DOT_PURPLE,
    options: ["1", "2", "3", "4", "5"],
    correctIndex: i % 5,
  })),

  // C.6 – show numbers on ten frames (build)
  c6: Array.from({ length: 20 }).map((_, i) => {
    const target = (i % 5) + 1;
    return {
      type: "tenframe-build",
      prompt: `Put ${target} dots on the frame.`,
      target,
      color: DOT_PURPLE,
    };
  }),

  // C.7 – represent numbers (two image boxes)
  c7: Array.from({ length: 20 }).map((_, i) => {
    const target = (i % 5) + 1;
    // choose a different number 1..5
    const other = ((target + 1 + (i % 4)) % 5) + 1;
    const correctOnLeft = i % 2 === 0;
    const counts = correctOnLeft ? [target, other] : [other, target];
    return {
      type: "which-shows",
      prompt: `Which shows ${target}?`,
      target,
      counts,
      emoji: EMOJI[i % EMOJI.length],
    };
  }),
};
