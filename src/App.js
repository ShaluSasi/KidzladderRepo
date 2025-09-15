import { Routes, Route, Navigate } from "react-router-dom";
import ChapterPage from "./pages/ChapterPage";
import Topic from "./pages/Topic";
import PracticeTopic from "./pages/PracticeTopic";
import PracticeCountTopic from "./pages/PracticeCountTopic";
import PracticeCount5Topic from "./pages/PracticeCount5Topic";
import PracticeCount10Topic from "./pages/PracticeCount10Topic";
import PracticeCompareTopic from "./pages/PracticeCompareTopic";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/shapes" replace />} />
      <Route path="/shapes" element={<ChapterPage />} />
      <Route path="/shapes/:id" element={<Topic />} />

      {/* Generic per-topic practice runner */}
      <Route path="/practice/:topicId/:n" element={<PracticeTopic />} />
      <Route
        path="/practice-count/:topicId/:n"
        element={<PracticeCountTopic />}
      />
      <Route
        path="/practice-count5/:topicId/:n"
        element={<PracticeCount5Topic />}
      />
      <Route
        path="/practice-count10/:topicId/:n"
        element={<PracticeCount10Topic />}
      />
      <Route
        path="/practice-compare/:topicId/:n"
        element={<PracticeCompareTopic />}
      />
      <Route path="*" element={<Navigate to="/shapes" replace />} />
    </Routes>
  );
}
