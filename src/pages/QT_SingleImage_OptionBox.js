// src/pages/QT_SingleImage_OptionBox.js
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ShapeSvg from "../components/ShapeSvg";

/**
 * Single-image question with text option boxes.
 *
 * Props (all optional):
 * - question: string
 * - imageSrc: string (if omitted, uses `imageShape` via ShapeSvg)
 * - imageShape: "circle" | "square" | "rectangle" | "triangle"
 * - options: string[] (e.g., ["circle","square"])
 * - correctIndex: number (index in `options`)
 * - nextPath: string (absolute route to go after Correct -> Next)
 * - nextLabel: string ("Next" | "Finish")
 */
export default function QTSingleImageOptionBox({
  question = "What shape is this?",
  imageSrc,
  imageShape = "square",
  options = ["circle", "square"],
  correctIndex = 1,
  nextPath = "/shapes",
  nextLabel = "Next",
}) {
  const [selected, setSelected] = useState(null); // index
  const [checked, setChecked] = useState(false);
  const navigate = useNavigate();

  // Reset local state whenever a new question arrives
  useEffect(() => {
    setSelected(null);
    setChecked(false);
    try {
      window.speechSynthesis?.cancel();
    } catch {}
  }, [question, imageSrc, imageShape, correctIndex, nextPath, options]);

  const speak = (text) => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {}
  };

  const onSubmit = () => setChecked(true);
  const tryAgain = () => {
    setChecked(false);
    setSelected(null);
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

        {/* Image panel */}
        <div className="imagePanel" aria-label="Question image">
          {imageSrc ? (
            <img src={imageSrc} alt="Question prompt" />
          ) : (
            <ShapeSvg kind={imageShape} color="#f2d64b" w={260} h={260} />
          )}
        </div>

        {/* Options */}
        <div className="boxRow">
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

        {/* Submit / Feedback */}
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
                <button className="secondaryBtn" onClick={tryAgain}>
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
