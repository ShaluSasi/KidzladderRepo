import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import TenFrameSvg from "../components/TenFrameSvg";

export default function QTTenFrameCount({
  question = "How many dots are on the frame?",
  count = 1, // 1..3 for this chapter
  color = "#8d7cf6",
  options = ["1", "2", "3"],
  correctIndex = 0,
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
  }, [question, count, color, nextPath]);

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

        <div
          className="imagePanel"
          style={{ maxWidth: 640, marginInline: "auto" }}
        >
          <TenFrameSvg count={count} dotColor={color} w={420} />
        </div>

        <div className="numStrip" data-count={options.length}>
          <button
            className="icon-btn"
            aria-label="Read options"
            onClick={() => speak(options.join(", "))}
          >
            🔊
          </button>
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
