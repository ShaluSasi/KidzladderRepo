// src/pages/PracticeCountTopic.js
import { useParams, Link } from "react-router-dom";
import { COUNT_BANKS } from "../data/countBanks";
import QTCountOptionBox from "./QT_Count_OptionBox";
import QTCountClickableImages from "./QT_Count_ClickableImages";
import QTTenFrameCount from "./QT_TenFrame_Count";
import QTTenFrameBuild from "./QT_TenFrame_Build";
import QTWhichShowsCount from "./QT_WhichShowsCount";

export default function PracticeCountTopic() {
  const { topicId, n } = useParams();

  // Pick the question bank for this topic (default to B.1 if unknown)
  const bank = COUNT_BANKS[topicId] ?? COUNT_BANKS.b1;

  // 1-based index in the URL -> 0-based array index
  const idx = parseInt(n, 10) - 1;
  const total = Math.min(20, bank.length); // cap to 20 questions

  // Finish screen (non-numeric n like "end", out of range, etc.)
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
    ? `/practice-count/${topicId}/end`
    : `/practice-count/${topicId}/${idx + 2}`;
  const nextLabel = isLast ? "Finish" : "Next";
  const questionKey = `${topicId}-${idx}`; // force remount per question

  // A) Interactive "click the images" counting screen (B.1)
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
        // support either field names from your bank
        itemEmoji={q.emoji ?? q.itemEmoji}
        itemSrc={q.src ?? q.itemSrc}
      />
    );
  }

  // B) Ten-frame counting screen (B.5)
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

  // C) Ten-frame build screen (B.6)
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

  // D) Which-shows (two image boxes) screen (B.7)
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

  // E) Simple count question with number option boxes (B.2/B.3/B.4 or fallback)
  // (expects: q.prompt, q.count, q.shape, q.color, q.options, q.correctIndex)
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
