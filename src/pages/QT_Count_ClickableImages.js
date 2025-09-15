import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

/* Default tennis ball if no asset passed */
function TennisBall({ size = 96 }) {
  const r = size / 2;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="tennis ball"
    >
      <circle
        cx={r}
        cy={r}
        r={r}
        fill="#c7f15a"
        stroke="#9fdc2e"
        strokeWidth="2"
      />
      <path
        d={`M ${r * 0.05} ${r * 0.65} C ${r * 0.35} ${r * 0.3}, ${r * 0.65} ${
          r * 0.7
        }, ${size - r * 0.05} ${r * 0.35}`}
        stroke="#e6ffbe"
        strokeWidth={size * 0.09}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M ${r * 0.05} ${r * 0.85} C ${r * 0.35} ${r * 0.5}, ${r * 0.65} ${
          r * 0.9
        }, ${size - r * 0.05} ${r * 0.55}`}
        stroke="#e6ffbe"
        strokeWidth={size * 0.09}
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Count-click screen that can render different assets.
 *
 * Props:
 * - count: number (1..3)
 * - itemEmoji?: string (e.g., "🍎")
 * - itemSrc?: string (e.g., "/img/apple.png")
 * - itemSize?: number (default 96)
 * - questionA, questionB: strings
 * - options: ["1","2","3"]
 * - correctIndex: number
 * - nextPath, nextLabel
 */
export default function QTCountClickableImages({
  count = 3,
  itemEmoji,
  itemSrc,
  itemSize = 96,
  questionA = "Count the items. Tap each one to keep track as you count.",
  questionB = "How many are there?",
  options = ["1", "2", "3"],
  correctIndex = 2, // (count-1)
  nextPath = "/shapes",
  nextLabel = "Next",
}) {
  const [tapped, setTapped] = useState(() =>
    Array.from({ length: count }, () => false)
  );
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setTapped(Array.from({ length: count }, () => false));
    setSelected(null);
    setChecked(false);
    try {
      window.speechSynthesis?.cancel();
    } catch {}
  }, [count, itemEmoji, itemSrc, nextPath]);

  const speak = (txt) => {
    try {
      const u = new SpeechSynthesisUtterance(txt);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {}
  };

  const toggle = (i) =>
    setTapped((p) => {
      const c = [...p];
      c[i] = !c[i];
      return c;
    });
  const isCorrect = checked && selected === correctIndex;

  // renderer for a single item
  const Item = () => {
    if (itemSrc)
      return (
        <img
          className="countImg"
          src={itemSrc}
          alt=""
          style={{ width: itemSize, height: itemSize }}
        />
      );
    if (itemEmoji)
      return (
        <span className="countEmoji" style={{ fontSize: itemSize * 0.75 }}>
          {itemEmoji}
        </span>
      );
    return <TennisBall size={itemSize} />;
  };

  return (
    <main className="page">
      <section className="card">
        <div className="q-header">
          <button
            className="icon-btn"
            aria-label="Read question"
            onClick={() => speak(questionA)}
          >
            🔊
          </button>
          <h2 className="q-title">{questionA}</h2>
        </div>

        <div className="countRow">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              className={`countItem ${tapped[i] ? "counted" : ""}`}
              onClick={() => toggle(i)}
              aria-pressed={tapped[i]}
            >
              <Item />
            </button>
          ))}
        </div>

        <div className="q-header" style={{ marginTop: 8 }}>
          <button
            className="icon-btn"
            aria-label="Read question"
            onClick={() => speak(questionB)}
          >
            🔊
          </button>
          <h3 className="q-title" style={{ margin: 0 }}>
            {questionB}
          </h3>
        </div>

        <div className="numStrip" data-count={options.length}>
          {options.map((label, idx) => (
            <button
              key={label}
              className={[
                "numPill",
                selected === idx ? "selected" : "",
                checked && idx === correctIndex ? "correct" : "",
                checked && selected === idx && idx !== correctIndex
                  ? "wrong"
                  : "",
              ].join(" ")}
              onClick={() => setSelected(idx)}
              aria-pressed={selected === idx}
            >
              {label}
            </button>
          ))}
        </div>

        {!checked ? (
          <button
            className="submitBtn"
            onClick={() => setChecked(true)}
            disabled={selected === null}
          >
            Submit
          </button>
        ) : (
          <div className="feedbackRow">
            {isCorrect ? (
              <>
                <span className="ok">✅ Correct!</span>
                <button
                  className="primaryBtn"
                  onClick={() => navigate(nextPath)}
                >
                  {nextLabel}
                </button>
              </>
            ) : (
              <>
                <span className="bad">✖ Try again.</span>
                <button
                  className="secondaryBtn"
                  onClick={() => {
                    setChecked(false);
                    setSelected(null);
                  }}
                >
                  Reset
                </button>
              </>
            )}
          </div>
        )}

        <div className="footerLinks">
          <Link to="/shapes">⬅ Back to Shapes</Link>
        </div>
      </section>
    </main>
  );
}
