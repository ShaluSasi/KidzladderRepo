// src/pages/ChapterPage.js
import { Link } from "react-router-dom";
import { topics as shapeTopics } from "../topics";
import { countTopics } from "../topics_count";
import { count5Topics } from "../topics_count5";
import { count10Topics } from "../topics_count10";
import { compareTopics } from "../topics_compare";
export default function ChapterPage() {
  const toShapesPractice = (id) => `/practice/${id}/1`;
  const toCountPractice = (id) => `/practice-count/${id}/1`;
  const toCount5Practice = (id) => `/practice-count5/${id}/1`;
  const toCount10Practice = (id) => `/practice-count10/${id}/1`;
  const toComparePractice = (id) => `/practice-compare/${id}/1`;
  return (
    <main className="page">
      <section className="card">
        <h1 className="title">Shapes</h1>
        <ol className="topics">
          {shapeTopics.map((t) => (
            <li key={t.id}>
              <span className="code">{t.code}</span>
              <Link className="topic-link" to={toShapesPractice(t.id)}>
                {t.title}
              </Link>
            </li>
          ))}
        </ol>

        <h1 className="title" style={{ marginTop: 20 }}>
          Count to 3
        </h1>
        <ol className="topics">
          {countTopics.map((t) => (
            <li key={t.id}>
              <span className="code">{t.code}</span>
              <Link className="topic-link" to={toCountPractice(t.id)}>
                {t.title}
              </Link>
            </li>
          ))}
        </ol>
        <h1 className="title" style={{ marginTop: 20 }}>
          Count to 5
        </h1>
        <ol className="topics">
          {count5Topics.map((t) => (
            <li key={t.id}>
              <span className="code">{t.code}</span>
              <Link className="topic-link" to={toCount5Practice(t.id)}>
                {t.title}
              </Link>
            </li>
          ))}
        </ol>
        <h1 className="title" style={{ marginTop: 20 }}>
          Count to 10
        </h1>
        <ol className="topics">
          {count10Topics.map((t) => (
            <li key={t.id}>
              <span className="code">{t.code}</span>
              <Link className="topic-link" to={toCount10Practice(t.id)}>
                {t.title}
              </Link>
            </li>
          ))}
        </ol>
        <h1 className="title" style={{ marginTop: 20 }}>
          Comparing
        </h1>
        <ol className="topics">
          {compareTopics.map((t) => (
            <li key={t.id}>
              <span className="code">{t.code}</span>
              <Link className="topic-link" to={toComparePractice(t.id)}>
                {t.title}
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
