import { BrowserRouter, Routes, Route } from "react-router-dom";

import { TestPagesRoutes, OnboardingRoutes, RootRoutes } from "./routes";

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
      </Routes>
    </BrowserRouter>
  );
}

export default App;
