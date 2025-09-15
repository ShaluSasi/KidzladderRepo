// src/pages/QT_Count_OptionBox.js
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CountSvg from "../components/CountSvg";

export default function QTCountOptionBox({
  question = "How many objects are there?",
  count = 2,
  shape = "circle",
  color = "#f2d64b",
  options = ["1", "2", "3"],
  correctIndex = 1,
  nextPath = "/shapes",
  nextLabel = "Next",
}) {
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setSelected(null);
    setChecked(false);
    try {
      window.speechSynthesis?.cancel();
    } catch {}
  }, [question, count, shape, color, nextPath]);

  const speak = (text) => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {}
  };

  const isCorrect = checked && selected === correctIndex;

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

        {/* Bigger, centered dot(s) */}
        <div
          className="imagePanel"
          style={{ maxWidth: 640, marginInline: "auto" }}
        >
          {/* Wider SVG so a single dot doesn’t look tiny/left-aligned */}
          <CountSvg count={count} kind={shape} color={color} w={420} h={220} />
        </div>

        {/* Number bubbles (same style as your click-to-count screen) */}
        <div
          className="numStrip"
          data-count={options.length}
          style={{ marginTop: 8 }}
        >
          <button
            className="icon-btn"
            aria-label="Read options"
            onClick={() => speak(options.join(", "))}
          >
            🔊
          </button>
          {options.map((label, idx) => (
            <button
              key={`${label}-${idx}`}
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
