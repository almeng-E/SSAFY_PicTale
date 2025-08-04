import { BrowserRouter, Routes, Route } from "react-router-dom";

<<<<<<< HEAD
import Home from "./pages/TEST_PAGES/Home";
import Focus from "./pages/TEST_PAGES/Focus";
import Center from "./pages/TEST_PAGES/Center";
import BlankPage from "./pages/TEST_PAGES/BlankPage";
import IconLabelTestPage from "./pages/TEST_PAGES/IconLabelTestPage"
=======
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
>>>>>>> 332a416b575a2fb5ab20b4198d70f11558ba47d4

function App() {
  return (
    <BrowserRouter>
      <Routes>
<<<<<<< HEAD
        <Route path="/test-page/home" element={<Home />} />
        <Route path="/test-page/focus" element={<Focus />} />
        <Route path="/test-page/center" element={<Center />} />
        <Route path="/test-page/blank" element={<BlankPage />} />
         <Route path="/test/icon-label" element={<IconLabelTestPage />} />
=======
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
>>>>>>> 332a416b575a2fb5ab20b4198d70f11558ba47d4
      </Routes>
    </BrowserRouter>
  );
}

export default App;
