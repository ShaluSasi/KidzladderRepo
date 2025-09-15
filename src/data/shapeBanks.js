// src/data/shapeBanks.js

const COLORS = [
  "#ffd6a5",
  "#caffbf",
  "#bde0fe",
  "#ffc6ff",
  "#a0e7e5",
  "#f2d64b",
  "#e593e6",
  "#84c5f4",
];
const DISTRACTORS = ["square", "triangle", "rectangle", "circle"];

// Build N two-image questions where `rightShape` is correct.
const makeTwoSet = (
  rightShape,
  prompt = `Which shape is a ${rightShape}?`,
  n = 20
) => {
  const arr = [];
  for (let i = 0; i < n; i++) {
    // pick a wrong shape different from rightShape
    let wrongShape = DISTRACTORS[i % DISTRACTORS.length];
    if (wrongShape === rightShape)
      wrongShape = DISTRACTORS[(i + 1) % DISTRACTORS.length];

    const rightFirst = i % 2 === 0; // alternate position
    const c1 = COLORS[i % COLORS.length];
    const c2 = COLORS[(i + 1) % COLORS.length];

    arr.push({
      type: "two-image",
      prompt,
      options: [
        { shape: rightFirst ? rightShape : wrongShape, color: c1 },
        { shape: rightFirst ? wrongShape : rightShape, color: c2 },
      ],
      correctIndex: rightFirst ? 0 : 1,
    });
  }
  return arr;
};

// Build N single-image questions cycling through shapes
const makeSingleSet = (
  sequence = ["square", "circle", "triangle", "rectangle"],
  n = 20
) => {
  const arr = [];
  for (let i = 0; i < n; i++) {
    const shape = sequence[i % sequence.length];
    const wrong = sequence[(i + 1) % sequence.length]; // next one as distractor
    const correctFirst = i % 2 === 0;
    arr.push({
      type: "single",
      prompt: "What shape is this?",
      imageShape: shape,
      options: correctFirst ? [shape, wrong] : [wrong, shape],
      correctIndex: correctFirst ? 0 : 1,
    });
  }
  return arr;
};

export const SHAPE_BANKS = {
  // A.1 — single image (labels)
  a1: makeSingleSet(["square", "circle", "triangle", "rectangle"], 20),

  // A.2–A.5 — two-image sets (20 each)
  a2: makeTwoSet("circle", "Which shape is a circle?", 20),
  a3: makeTwoSet("square", "Which shape is a square?", 20),
  a4: makeTwoSet("triangle", "Which shape is a triangle?", 20),
  a5: makeTwoSet("rectangle", "Which shape is a rectangle?", 20),

  // A.6 — two-image mixed set (5 per shape)
  a6: [
    ...makeTwoSet("circle", "Tap the circle", 5),
    ...makeTwoSet("square", "Tap the square", 5),
    ...makeTwoSet("triangle", "Tap the triangle", 5),
    ...makeTwoSet("rectangle", "Tap the rectangle", 5),
  ],
};
