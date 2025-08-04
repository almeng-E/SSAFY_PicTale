import { Routes, Route } from "react-router-dom";
import { useParams } from "react-router-dom";
import FeedsPage from "../pages/community/FeedsPage";
import UserFeedsPage from "../pages/community/UserFeedsPage";
import UserProfilePage from "../pages/community/UserProfilePage";

export default function CommunityRoutes() {
  return (
    <Routes>
      {/* 전체 커뮤니티 피드 */}
      <Route path="/feeds" element={<FeedsPage />} />

      {/* 특정 유저 피드 */}
      <Route path="/feeds/:userId" element={<UserFeedsPageWrapper />} />

      {/* 유저 프로필 */}
      <Route path="/profile/:userId" element={<UserProfilePageWrapper />} />
    </Routes>
  );
}

// URL 파라미터를 받아서 컴포넌트에 전달하는 래퍼들
function UserFeedsPageWrapper() {
  const { userId } = useParams<{ userId: string }>();
  return <UserFeedsPage nickname={userId} />;
}

function UserProfilePageWrapper() {
  const { userId } = useParams<{ userId: string }>();
  return <UserProfilePage nickname={userId} />;
}
