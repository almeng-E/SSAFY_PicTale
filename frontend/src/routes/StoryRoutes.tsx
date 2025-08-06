import { Routes, Route } from "react-router-dom";
import { SelectionProvider } from "../contexts/SelectionProvider";
import { BookProvider } from "../contexts/BookProvider";

// 페이지 imports
import SelectSubjectPage from "../pages/story/select/SelectSubjectPage";
import SelectBackgroundPage from "../pages/story/select/SelectBackgroundPage";
import SelectTimelinePage from "../pages/story/select/SelectTimelinePage";
import SelectCharacterPage from "../pages/story/select/SelectCharacterPage";
import SelectObjectPage from "../pages/story/select/SelectObjectPage";
import SelectEmotionPage from "../pages/story/select/SelectEmotionPage";
import SelectActionPage from "../pages/story/select/SelectActionPage";
import CreateScenarioPage from "../pages/story/create/CreateScenarioPage";
import CreateCoverPage from "../pages/story/create/CreateCoverPage";

const StoryRoutes = () => {
  return (
    <SelectionProvider>
      <BookProvider>
        <Routes>
          {/* 선택 페이지들 */}
          <Route path="/select/subject" element={<SelectSubjectPage />} />
          <Route path="/select/background" element={<SelectBackgroundPage />} />
          <Route path="/select/timeline" element={<SelectTimelinePage />} />
          <Route path="/select/character" element={<SelectCharacterPage />} />
          <Route path="/select/object" element={<SelectObjectPage />} />
          <Route path="/select/emotion" element={<SelectEmotionPage />} />
          <Route path="/select/action" element={<SelectActionPage />} />

          {/* 생성 페이지들 */}
          <Route path="/create" element={<CreateScenarioPage />} />
          <Route path="/create/cover" element={<CreateCoverPage />} />
        </Routes>
      </BookProvider>
    </SelectionProvider>
  );
};

export default StoryRoutes;
