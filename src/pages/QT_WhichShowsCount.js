// src/pages/QT_WhichShowsCount.js
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function QTWhichShowsCount({
  target = 3, // number asked for (1..3)
  counts = [3, 2], // the two option counts, e.g., [3,2]
  itemEmoji = "🍓", // or provide itemSrc="/img/strawberry.png"
  itemSrc,
  shape = "circle", // fallback if no emoji/src
  color = "#8d7cf6",
  question, // if undefined -> auto "Which shows {target}?"
  nextPath = "/shapes",
  nextLabel = "Next",
}) {
  const [selected, setSelected] = useState(null); // 0 or 1
  const [checked, setChecked] = useState(false);
  const navigate = useNavigate();

  const correctIndex = counts.findIndex((n) => n === target);
  const qText = question || `Which shows ${target}?`;

  useEffect(() => {
    setSelected(null);
    setChecked(false);
    try {
      window.speechSynthesis?.cancel();
    } catch {}
  }, [target, counts, itemEmoji, itemSrc, nextPath]);

  const speak = (txt) => {
    try {
      const u = new SpeechSynthesisUtterance(txt);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {}
  };

  const isCorrect = checked && selected === correctIndex;

  const Item = ({ size = 42 }) => {
    if (itemSrc)
      return (
        <img
          src={itemSrc}
          alt=""
          style={{ width: size, height: size, objectFit: "contain" }}
        />
      );
    if (itemEmoji)
      return (
        <span style={{ fontSize: size * 0.9, lineHeight: 1 }}>{itemEmoji}</span>
      );
    if (shape === "square")
      return (
        <svg width={size} height={size}>
          <rect width={size} height={size} fill={color} rx="4" />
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
    if (shape === "rectangle")
      return (
        <svg width={size * 1.6} height={size}>
          <rect width={size * 1.6} height={size} fill={color} rx="4" />
        </svg>
      );
    return (
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={size / 2} fill={color} />
      </svg>
    );
  };

  const OptionBox = ({ n }) => (
    <div
      style={{
        width: 220,
        height: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        flexWrap: "wrap",
      }}
    >
      {Array.from({ length: n }).map((_, i) => (
        <Item key={i} />
      ))}
    </div>
  );

  return (
    <main className="page">
      <section className="card">
        {/* Question */}
        <div className="q-header">
          <button
            className="icon-btn"
            aria-label="Read question"
            onClick={() => speak(qText)}
          >
            🔊
          </button>
          <h2 className="q-title">{qText}</h2>
        </div>

        {/* Two option panels */}
        <div className="optionGrid">
          {[0, 1].map((i) => (
            <button
              key={i}
              className={[
                "option",
                selected === i ? "selected" : "",
                checked && i === correctIndex ? "correct" : "",
                checked && selected === i && i !== correctIndex ? "wrong" : "",
              ].join(" ")}
              onClick={() => setSelected(i)}
              aria-pressed={selected === i}
            >
              <OptionBox n={counts[i]} />
            </button>
          ))}
        </div>

        {/* Submit / feedback */}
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
