import GlobalAudioPlayer from "./components/layouts/GlobalAudioPlayer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BookProvider } from "./contexts/BookProvider";
import { SelectionProvider } from "./contexts/SelectionProvider";
import { AudioProvider } from "./contexts/AudioContext";
import { NotificationProvider } from "./contexts/NotificationProvider";
import { AuthProvider } from "./contexts/AuthContext";
import OAuthCallbackPage from "./pages/onboarding/Oauth-callback";
import { NoticesProvider } from './contexts/NoticesContext';

import {
  OnboardingRoutes,
  RootRoutes,
  MyRoutes,
  DrawRoutes,
  StoryRoutes,
  ParentModeRoutes,
  CommunityRoutes,
  UserManagementRoutes,
} from "./routes";
import BookRoutes from "./routes/BookRoutes";
import NotFound from "./pages/error/NotFound";
import NoticeListener from "./components/notice/NoticeListener";

function App() {
  return (
    <NotificationProvider>
    <AuthProvider>
    <BrowserRouter>
      <NoticeListener/>
        <AudioProvider>
          <SelectionProvider>
            <BookProvider>
              <GlobalAudioPlayer />
              <NoticesProvider>
              <Routes>
                {/* 루트 라우트 (기본 페이지, 리다이렉트 등) */}
                <Route path="/" element={<RootRoutes />} />

                <Route path="/onboarding/oauth-callback" element={<OAuthCallbackPage />} />
                <Route path="/onboarding/kakao-callback" element={<OAuthCallbackPage />} />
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

                {/* 사용자 관리 페이지들 */}
                <Route
                  path="/user-management/*"
                  element={<UserManagementRoutes />}
                />

                {/* 책 상세페이지들 */}
                <Route path="/book/*" element={<BookRoutes />} />
                
                {/* 에러 페이지 */}
                <Route path="*" element={<NotFound />} />
              </Routes>
              </NoticesProvider>
            </BookProvider>
          </SelectionProvider>
        </AudioProvider>
    </BrowserRouter>
    </AuthProvider>
    </NotificationProvider>
  );
}

export default App;
