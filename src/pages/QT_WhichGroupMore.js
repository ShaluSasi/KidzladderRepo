import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

/**
 * Which group has more?
 *
 * Props:
 *  - question: string
 *  - aCount, bCount: numbers (>=1)
 *  - aEmoji / bEmoji (or aSrc/bSrc, or aShape+bShape with colors)
 *  - nextPath, nextLabel
 */
export default function QT_WhichGroupMore({
  question = "Which group has more?",
  aCount = 2,
  bCount = 1,
  aEmoji = "🐄",
  bEmoji = "💍",
  aSrc,
  bSrc,
  aShape = "circle",
  bShape = "circle",
  aColor = "#84c5f4",
  bColor = "#84c5f4",
  nextPath = "/shapes",
  nextLabel = "Next",
}) {
  const [selected, setSelected] = useState(null); // 0 = left, 1 = right
  const [checked, setChecked] = useState(false);
  const navigate = useNavigate();

  const correctIndex = aCount > bCount ? 0 : 1;
  const isCorrect = checked && selected === correctIndex;

  const speak = (text) => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {}
  };

  const Item = ({ emoji, src, shape, color, size = 64 }) => {
    if (src)
      return (
        <img
          src={src}
          alt=""
          style={{ width: size, height: size, objectFit: "contain" }}
        />
      );
    if (emoji)
      return (
        <span className="countEmoji" style={{ fontSize: size * 0.9 }}>
          {emoji}
        </span>
      );
    // simple shapes as fallback
    if (shape === "square")
      return (
        <svg width={size} height={size}>
          <rect width={size} height={size} rx="6" fill={color} />
        </svg>
      );
    if (shape === "rectangle")
      return (
        <svg width={size * 1.6} height={size}>
          <rect width={size * 1.6} height={size} rx="8" fill={color} />
        </svg>
      );
    if (shape === "triangle")
      return (
        <svg width={size} height={size}>
          <polygon
            points={`${size / 2},0 0,${size} ${size},${size}`}
            fill={color}
          />
        </svg>
      );
    return (
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={size / 2} fill={color} />
      </svg>
    );
  };

  const GroupBox = ({ count, emoji, src, shape, color, idx }) => (
    <button
      className={[
        "option",
        selected === idx ? "selected" : "",
        checked && idx === correctIndex ? "correct" : "",
        checked && selected === idx && idx !== correctIndex ? "wrong" : "",
      ].join(" ")}
      onClick={() => setSelected(idx)}
      aria-pressed={selected === idx}
      aria-label={idx === 0 ? "Left group" : "Right group"}
    >
      <div className="countRow" style={{ justifyContent: "center" }}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="countItem" style={{ cursor: "default" }}>
            <Item emoji={emoji} src={src} shape={shape} color={color} />
          </div>
        ))}
      </div>
    </button>
  );

  return (
    <main className="page">
      <section className="card">
        {/* Question */}
        <div className="q-header">
          <button
            className="icon-btn"
            aria-label="Read question"
            onClick={() => speak(question)}
          >
            🔊
          </button>
          <h2 className="q-title">{question}</h2>
        </div>

        {/* Two groups */}
        <div className="optionGrid">
          <GroupBox
            count={aCount}
            emoji={aEmoji}
            src={aSrc}
            shape={aShape}
            color={aColor}
            idx={0}
          />
          <GroupBox
            count={bCount}
            emoji={bEmoji}
            src={bSrc}
            shape={bShape}
            color={bColor}
            idx={1}
          />
        </div>

        {/* Submit / Feedback */}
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
                    setSelected(null);
                    setChecked(false);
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
