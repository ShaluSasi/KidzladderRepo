import { useParams, Link } from "react-router-dom";
import { topics } from "../topics";

export default function Topic() {
  const { id } = useParams();
  const idx = topics.findIndex((t) => t.id === id);
  const topic = topics[idx];

  if (!topic) {
    return (
      <main className="page">
        <section className="card">
          <h2>Not found</h2>
          <p>
            <Link to="/shapes">Back to Shapes</Link>
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <section className="card">
        <h1 className="title">
          {topic.code} — {topic.title}
        </h1>
        <p>
          This is a placeholder screen for <strong>{topic.title}</strong>.
        </p>

        <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
          <Link to="/shapes">⬅ Back to Shapes</Link>
        </div>
      </section>
    </main>
  );
}
