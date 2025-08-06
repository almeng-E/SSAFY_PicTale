import GlobalAudioPlayer from "./components/layouts/GlobalAudioPlayer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  OnboardingRoutes,
  RootRoutes,
  MyRoutes,
  DrawRoutes,
  StoryRoutes,
  ParentModeRoutes,
  CommunityRoutes,
} from "./routes";
import { SelectionProvider } from "./contexts/SelectionProvider";
import { BookProvider } from "./contexts/BookProvider";

function App() {
  return (
    <BrowserRouter>
      <SelectionProvider>
        <BookProvider>
          <GlobalAudioPlayer />
          <Routes>
            {/* 루트 라우트 (기본 페이지, 리다이렉트 등) */}
            <Route path="/*" element={<RootRoutes />} />

            {/* 온보딩 페이지들 */}
            <Route path="/onboarding/*" element={<OnboardingRoutes />} />
            {/* 마이 페이지들 */}
            <Route path="/my/*" element={<MyRoutes />} />
            {/* 드로잉 관련 페이지들 */}
            <Route path="/draw/*" element={<DrawRoutes />} />
            {/* 스토리 만들기 관련 페이지들 */}
            <Route path="/story/*" element={<StoryRoutes />} />
            {/* 부모 모드 페이지들 */}
            <Route path="/parent-mode/*" element={<ParentModeRoutes />} />
            {/* 커뮤니티 페이지들 */}
            <Route path="/community/*" element={<CommunityRoutes />} />
          </Routes>
        </BookProvider>
      </SelectionProvider>
    </BrowserRouter>
  );
}

export default App;
