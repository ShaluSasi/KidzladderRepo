import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function QT_AreThereEnough({
  question = "Are there enough paintbrushes for every paint cup?",
  topCount = 4,
  bottomCount = 5,
  topEmoji = "🖌️",
  bottomEmoji = "🥤",
  topSrc,
  bottomSrc,
  topShape = "rectangle",
  bottomShape = "circle",
  topColor = "#ef4444",
  bottomColor = "#22c55e",
  requireExact = false, // ← NEW: false = "enough", true = "exactly one each"
  nextPath = "/shapes",
  nextLabel = "Next",
}) {
  const [selected, setSelected] = useState(null); // 0 yes, 1 no
  const [checked, setChecked] = useState(false);
  const navigate = useNavigate();

  // Correctness rule
  const enough = topCount >= bottomCount;
  const exact = topCount === bottomCount;
  const correctYes = requireExact ? exact : enough;
  const correctIndex = correctYes ? 0 : 1;
  const isCorrect = checked && selected === correctIndex;

  useEffect(() => {
    setSelected(null);
    setChecked(false);
    try {
      window.speechSynthesis?.cancel();
    } catch {}
  }, [topCount, bottomCount, requireExact, nextPath]);

  const speak = (txt) => {
    try {
      const u = new SpeechSynthesisUtterance(txt);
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
    if (shape === "square")
      return (
        <svg width={size} height={size}>
          <rect width={size} height={size} rx="6" fill={color} />
        </svg>
      );
    if (shape === "rectangle")
      return (
        <svg width={size * 1.8} height={size}>
          <rect width={size * 1.8} height={size} rx="8" fill={color} />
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

  const Row = ({ n, emoji, src, shape, color }) => (
    <div className="countRow" style={{ justifyContent: "center" }}>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="countItem" style={{ cursor: "default" }}>
          <Item emoji={emoji} src={src} shape={shape} color={color} />
        </div>
      ))}
    </div>
  );

  return (
    <main className="page">
      <section className="card">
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

        <div className="imagePanel">
          <div style={{ width: "100%" }}>
            <Row
              n={topCount}
              emoji={topEmoji}
              src={topSrc}
              shape={topShape}
              color={topColor}
            />
            <Row
              n={bottomCount}
              emoji={bottomEmoji}
              src={bottomSrc}
              shape={bottomShape}
              color={bottomColor}
            />
          </div>
        </div>

        <div className="boxRow">
          <button
            className="icon-btn"
            aria-label="Read options"
            onClick={() => speak("yes, no")}
          >
            🔊
          </button>
          {["yes", "no"].map((label, idx) => (
            <button
              key={label}
              className={[
                "boxOption",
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
          <div className="feedbackRow" style={{ flexWrap: "wrap" }}>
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
                <span style={{ opacity: 0.8 }}>
                  {requireExact
                    ? `We need exactly the same number (${topCount} vs ${bottomCount}).`
                    : `We need at least as many on top as on bottom (${topCount} vs ${bottomCount}).`}
                </span>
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
