import { Routes, Route } from "react-router-dom";
import MyRoomPage from "../pages/my/MyRoomPage";
import MyProfilePage from "../pages/my/MyProfilePage";
import MyFeedsPage from "../pages/my/MyFeedsPage";
import MyBookmarksPage from "../pages/my/MyBookmarksPage";
import BookDetailPage from "../pages/books/BookDetailPageNew";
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
      <Route path="/book/:bookId" element={<BookDetailPage />} />
      {/* 추가적인 마이 페이지 라우트를 여기에 추가할 수 있습니다 */}
    </Routes>
  );
}
