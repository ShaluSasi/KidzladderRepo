import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import TenFrameSvg from "../components/TenFrameSvg";

function TrashIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#6b8c3d" d="M3 6h18v2H3z" />
      <path fill="#6b8c3d" d="M8 6V4h8v2h2v2H6V6h2zm2 0h4V6h-4z" />
      <path fill="#6b8c3d" d="M7 8h10l-1 12H8L7 8z" opacity=".8" />
    </svg>
  );
}

export default function QTTenFrameBuild({
  target = 2, // 1..3 for this chapter
  color = "#8d7cf6",
  prompt = `Put ${2} dots on the frame.`,
  nextPath = "/shapes",
  nextLabel = "Next",
}) {
  const [placed, setPlaced] = useState(0);
  const [checked, setChecked] = useState(false);
  const navigate = useNavigate();

  // keep prompt in sync with target if caller doesn't pass a custom one
  const question = prompt.includes("${")
    ? `Put ${target} dots on the frame.`
    : prompt;

  useEffect(() => {
    setPlaced(0);
    setChecked(false);
    try {
      window.speechSynthesis?.cancel();
    } catch {}
  }, [target, color, nextPath, prompt]);

  const speak = (txt) => {
    try {
      const u = new SpeechSynthesisUtterance(txt);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {}
  };

  const addOne = () => setPlaced((p) => Math.min(10, p + 1));
  const removeOne = () => setPlaced((p) => Math.max(0, p - 1));
  const isCorrect = checked && placed === target;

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

        {/* Ten frame */}
        <div
          className="imagePanel"
          style={{ maxWidth: 640, marginInline: "auto" }}
        >
          <TenFrameSvg count={placed} dotColor={color} w={420} />
        </div>

        {/* Controls: Add 1 / Remove 1 */}
        <div className="actionRow">
          <button
            className="actionCard add"
            onClick={addOne}
            aria-label="Add one dot"
          >
            <span className="bigN">1</span>
            <svg width="28" height="28" role="img" aria-label="dot">
              <circle cx="14" cy="14" r="12" fill={color} />
            </svg>
          </button>

          <button
            className="actionCard remove"
            onClick={removeOne}
            aria-label="Remove one dot"
            disabled={placed === 0}
          >
            <span className="bigN">1</span>
            <TrashIcon />
          </button>
        </div>

        {/* Submit / Feedback */}
        {!checked ? (
          <button
            className="submitBtn"
            onClick={() => setChecked(true)}
            disabled={placed === 0}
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
                    setPlaced(0);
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
