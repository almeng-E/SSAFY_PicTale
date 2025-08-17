import { Routes, Route, Navigate } from "react-router-dom";

// 추후 메인 페이지나 기본 라우팅을 위한 파일
export default function RootRoutes() {
  return (
    <Routes>
      {/* 기본 경로를 내 방으로 리다이렉트 (필요에 따라 수정) */}
      <Route path="/" element={<Navigate to="/onboarding/welcome" replace />} />
    </Routes>
  );
}
