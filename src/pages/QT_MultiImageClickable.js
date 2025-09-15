import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ShapeSvg from "../components/ShapeSvg";

/**
 * Two-image picker.
 * Props:
 * - question: string
 * - options: [{shape: "circle"|"square"|"rectangle"|"triangle", color: "#hex"}, { ... }]
 * - correctIndex: 0 | 1
 * - nextPath: string  (absolute path like /practice/a2/5)
 * - nextLabel: string ("Next" | "Finish")
 */
export default function QT_MultiImageClickable({
  question = "Which shape is a circle?",
  options = [
    { shape: "square", color: "#a8a8ff" },
    { shape: "circle", color: "#e593e6" },
  ],
  correctIndex = 1,
  nextPath = "/shapes",
  nextLabel = "Next",
}) {
  const [selected, setSelected] = useState(null); // 0 or 1
  const [checked, setChecked] = useState(false);
  const navigate = useNavigate();

  // reset state whenever a new question arrives
  useEffect(() => {
    setSelected(null);
    setChecked(false);
    try {
      window.speechSynthesis?.cancel();
    } catch {}
  }, [question, correctIndex, nextPath, options]);

  const speak = (text) => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {}
  };

  const onSubmit = () => setChecked(true);
  const resetTryAgain = () => {
    setChecked(false);
    setSelected(null);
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

        <div className="optionGrid">
          {options.slice(0, 2).map((opt, idx) => (
            <button
              key={idx}
              className={[
                "option",
                selected === idx ? "selected" : "",
                checked && idx === correctIndex ? "correct" : "",
                checked && selected === idx && idx !== correctIndex
                  ? "wrong"
                  : "",
              ].join(" ")}
              onClick={() => setSelected(idx)}
              aria-label={opt.shape}
            >
              <ShapeSvg kind={opt.shape} color={opt.color} />
            </button>
          ))}
        </div>

        {!checked ? (
          <button
            className="submitBtn"
            onClick={onSubmit}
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
                <button className="secondaryBtn" onClick={resetTryAgain}>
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
