import { BrowserRouter, Routes, Route } from "react-router-dom";

import {
  TestPagesRoutes,
  OnboardingRoutes,
  RootRoutes,
  MyRoutes,
  DrawRoutes,
  StoryRoutes,
  ParentModeRoutes,
  CommunityRoutes,
} from "./routes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 루트 라우트 (기본 페이지, 리다이렉트 등) */}
        <Route path="/*" element={<RootRoutes />} />
        {/* 테스트 페이지들 */}
        <Route path="/test-page/*" element={<TestPagesRoutes />} />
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

        {/* 기타 페이지들 */}
        {/* 여기에 다른 페이지 라우트를 추가할 수 있습니다 */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
