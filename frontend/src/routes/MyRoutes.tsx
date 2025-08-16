import { Routes, Route } from "react-router-dom";
import MyRoomPage from "../pages/my/MyRoomPage";
import MyProfilePage from "../pages/my/MyProfilePage";
import MyFeedsPage from "../pages/my/MyFeedsPage";
import MyBookmarksPage from "../pages/my/MyBookmarksPage";
import { MyProfileProvider } from "../contexts/MyProfileProvider.tsx";

export default function MyRoutes() {
  return (
    <Routes>
      <Route path="/room" element={<MyRoomPage />} />
      <Route
        path="/profile"
        element={
          <MyProfileProvider>
            <MyProfilePage />
          </MyProfileProvider>
        }
      />
      <Route path="/feeds" element={<MyFeedsPage />} />
      <Route path="/bookmarks" element={<MyBookmarksPage />} />
      {/** 책 상세 라우팅은 전역 BookRoutes에서 처리합니다. */}
      {/* 추가적인 마이 페이지 라우트를 여기에 추가할 수 있습니다 */}
    </Routes>
  );
}
