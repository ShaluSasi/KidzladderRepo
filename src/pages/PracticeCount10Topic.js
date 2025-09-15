// src/pages/PracticeCount10Topic.js
import { useParams, Link } from "react-router-dom";
import { COUNT10_BANKS } from "../data/count10Banks";
import QTCountOptionBox from "./QT_Count_OptionBox";
import QTCountClickableImages from "./QT_Count_ClickableImages";
import QTTenFrameCount from "./QT_TenFrame_Count";
import QTTenFrameBuild from "./QT_TenFrame_Build";
import QTWhichShowsCount from "./QT_WhichShowsCount";

export default function PracticeCount10Topic() {
  const { topicId, n } = useParams();
  const bank = COUNT10_BANKS[topicId] ?? COUNT10_BANKS.d1;

  const idx = parseInt(n, 10) - 1;
  const total = Math.min(20, bank.length);

  if (Number.isNaN(idx) || idx < 0 || idx >= total) {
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
    ? `/practice-count10/${topicId}/end`
    : `/practice-count10/${topicId}/${idx + 2}`;
  const nextLabel = isLast ? "Finish" : "Next";
  const questionKey = `${topicId}-${idx}`;

  if (q.type === "count-click") {
    return (
      <QTCountClickableImages
        key={questionKey}
        count={q.count}
        questionA={q.promptA}
        questionB={q.promptB}
        options={q.options}
        correctIndex={q.correctIndex}
        nextPath={nextPath}
        nextLabel={nextLabel}
        itemEmoji={q.emoji ?? q.itemEmoji}
        itemSrc={q.src ?? q.itemSrc}
      />
    );
  }

  if (q.type === "tenframe") {
    return (
      <QTTenFrameCount
        key={questionKey}
        question={q.prompt}
        count={q.count}
        color={q.color}
        options={q.options}
        correctIndex={q.correctIndex}
        nextPath={nextPath}
        nextLabel={nextLabel}
      />
    );
  }

  if (q.type === "tenframe-build") {
    return (
      <QTTenFrameBuild
        key={questionKey}
        prompt={q.prompt}
        target={q.target}
        color={q.color}
        nextPath={nextPath}
        nextLabel={nextLabel}
      />
    );
  }

  if (q.type === "which-shows") {
    return (
      <QTWhichShowsCount
        key={questionKey}
        target={q.target}
        counts={q.counts}
        question={q.prompt}
        itemEmoji={q.emoji ?? q.itemEmoji}
        itemSrc={q.src ?? q.itemSrc}
        nextPath={nextPath}
        nextLabel={nextLabel}
      />
    );
  }

  return (
    <QTCountOptionBox
      key={questionKey}
      question={q.prompt || "How many?"}
      count={q.count}
      shape={q.shape}
      color={q.color}
      options={q.options}
      correctIndex={q.correctIndex}
      nextPath={nextPath}
      nextLabel={nextLabel}
    />
  );
}
