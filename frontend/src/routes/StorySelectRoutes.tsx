import { Routes, Route } from "react-router-dom";
import SelectSubjectPage from "../pages/story/select/SelectSubjectPage";
import SelectCharacterPage from "../pages/story/select/SelectCharacterPage";
import SelectTimezonePage from "../pages/story/select/SelectTimezonePage";
import SelectEmotionPage from "../pages/story/select/SelectEmotionPage";
import SelectObjectPage from "../pages/story/select/SelectObjectPage";
import SelectActionPage from "../pages/story/select/SelectActionPage";

export default function MakeStoryRoutes() {
  return (
    <Routes>
      <Route path="/subject" element={<SelectSubjectPage />} />
      <Route path="/character" element={<SelectCharacterPage />} />
      <Route path="/timezone" element={<SelectTimezonePage />} />
      <Route path="/emotion" element={<SelectEmotionPage />} />
      <Route path="/object" element={<SelectObjectPage />} />
      <Route path="/action" element={<SelectActionPage />} />
      {/* 추가적인 스토리 만들기 페이지 라우트를 여기에 추가할 수 있습니다 */}
    </Routes>
  );
}
