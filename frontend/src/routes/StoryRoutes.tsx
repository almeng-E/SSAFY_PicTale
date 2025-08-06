import { Routes, Route } from "react-router-dom";
import SelectSubjectPage from "../pages/story/select/SelectSubjectPage";
import SelectCharacterPage from "../pages/story/select/SelectCharacterPage";
import SelectTimelinePage from "../pages/story/select/SelectTimelinePage";
import SelectEmotionPage from "../pages/story/select/SelectEmotionPage";
import SelectObjectPage from "../pages/story/select/SelectObjectPage";
import SelectActionPage from "../pages/story/select/SelectActionPage";
import SelectBackgroundPage from "../pages/story/select/SelectBackgroundPage";

import CreateScenarioPage from "../pages/story/create/CreateScenarioPage";
import CreateBookProgressPage from "../pages/story/create/CreateBookProgressPage";
import CreateBookCoverPage from "../pages/story/create/CreateCoverPage";

export default function StoryRoutes() {
  return (
    <Routes>
      {/* 스토리 만들기 페이지들 */}
      <Route path="/select/subject" element={<SelectSubjectPage />} />
      <Route path="/select/character" element={<SelectCharacterPage />} />
      <Route path="/select/timeline" element={<SelectTimelinePage />} />
      <Route path="/select/emotion" element={<SelectEmotionPage />} />
      <Route path="/select/object" element={<SelectObjectPage />} />
      <Route path="/select/action" element={<SelectActionPage />} />
      <Route path="/select/background" element={<SelectBackgroundPage />} />

      {/* 스토리 생성 관련 페이지들 */}

      {/* 생성 관련 페이지들 */}
      <Route path="/create" element={<CreateScenarioPage />} />
      <Route path="/create/progress" element={<CreateBookProgressPage />} />
      <Route path="/create/cover" element={<CreateBookCoverPage />} />
    </Routes>
  );
}
