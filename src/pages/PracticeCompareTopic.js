import { useParams, Link } from "react-router-dom";
import { COMPARE_BANKS } from "../data/compareBanks";
import AreThereEnough from "./QT_AreThereEnough";
import WhichGroupMore from "./QT_WhichGroupMore";
import WhichGroupFewer from "./QT_WhichGroupFewer";
export default function PracticeCompareTopic() {
  const { topicId, n } = useParams();
  const bank = COMPARE_BANKS[topicId] ?? COMPARE_BANKS.e1;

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
    ? `/practice-compare/${topicId}/end`
    : `/practice-compare/${topicId}/${idx + 2}`;
  const nextLabel = isLast ? "Finish" : "Next";
  const key = `${topicId}-${idx}`;

  if (q.type === "enough") {
    return (
      <AreThereEnough
        key={key}
        question={q.prompt}
        topCount={q.topCount}
        bottomCount={q.bottomCount}
        topEmoji={q.topEmoji}
        bottomEmoji={q.bottomEmoji}
        requireExact={q.requireExact === true}
        nextPath={nextPath}
        nextLabel={nextLabel}
      />
    );
  }

  if (q.type === "more") {
    return (
      <WhichGroupMore
        key={key}
        question={q.prompt}
        aCount={q.aCount}
        bCount={q.bCount}
        aEmoji={q.aEmoji}
        bEmoji={q.bEmoji}
        aSrc={q.aSrc}
        bSrc={q.bSrc}
        aShape={q.aShape}
        bShape={q.bShape}
        aColor={q.aColor}
        bColor={q.bColor}
        nextPath={nextPath}
        nextLabel={nextLabel}
      />
    );
  }
  if (q.type === "fewer") {
    return (
      <WhichGroupFewer
        key={key}
        question={q.prompt}
        aCount={q.aCount}
        bCount={q.bCount}
        aEmoji={q.aEmoji}
        bEmoji={q.bEmoji}
        aSrc={q.aSrc}
        bSrc={q.bSrc}
        aShape={q.aShape}
        bShape={q.bShape}
        aColor={q.aColor}
        bColor={q.bColor}
        nextPath={nextPath}
        nextLabel={nextLabel}
      />
    );
  }
  return null;
}
