// src/pages/Practice_Topic.js  (or PracticeTopic.js if you renamed)
import { useParams, Link } from "react-router-dom";
import { SHAPE_BANKS } from "../data/shapeBanks";
import QTMultiimageClickable from "./QT_MultiImageClickable";
import QTSingleImageOptionBox from "./QT_SingleImage_OptionBox";

export default function PracticeTopic() {
  const { topicId, n } = useParams();
  const bank = SHAPE_BANKS[topicId] ?? SHAPE_BANKS.a6;

  const idx = parseInt(n, 10) - 1;
  const total = Math.min(20, bank.length);

  if (Number.isNaN(idx) || idx >= total || idx < 0) {
    return (
      <main className="page">
        <section className="card">
          <h1 className="title">Great job!</h1>
          <p>
            You’ve completed {total} questions for{" "}
            <strong>{(topicId || "").toUpperCase()}</strong>.
          </p>
          <div style={{ marginTop: 12 }}>
            <Link to="/shapes">⬅ Back to Shapes</Link>
          </div>
        </section>
      </main>
    );
  }

  const q = bank[idx];
  const isLast = idx + 1 >= total;
  const nextPath = isLast
    ? `/practice/${topicId}/end`
    : `/practice/${topicId}/${idx + 2}`;
  const nextLabel = isLast ? "Finish" : "Next";

  // 🔑 KEY makes React remount on every question change
  const questionKey = `${topicId}-${idx}`;

  if (q.type === "two-image") {
    return (
      <QTMultiimageClickable
        key={questionKey}
        question={q.prompt}
        options={q.options}
        correctIndex={q.correctIndex}
        nextPath={nextPath}
        nextLabel={nextLabel}
      />
    );
  }
  return (
    <QTSingleImageOptionBox
      key={questionKey}
      question={q.prompt}
      imageShape={q.imageShape}
      options={q.options}
      correctIndex={q.correctIndex}
      nextPath={nextPath}
      nextLabel={nextLabel}
    />
  );
}
