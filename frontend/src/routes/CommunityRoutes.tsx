import { Routes, Route } from "react-router-dom";
import FeedsPage from "../pages/community/FeedsPage";
import UserFeedsPage from "../pages/community/UserFeedsPage";
import UserProfilePage from "../pages/community/UserProfilePage";

export default function CommunityRoutes() {
  return (
    <Routes>
      {/* 전체 커뮤니티 피드 */}
      <Route path="/feeds" element={<FeedsPage />} />

      {/* 특정 유저 피드 */}
      <Route path="/feeds/:nickname" element={<UserFeedsPage />} />

      {/* 유저 프로필 */}
      <Route path="/profile/:nickname" element={<UserProfilePage />} />
    </Routes>
  );
}
