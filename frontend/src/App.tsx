import GlobalAudioPlayer from "./components/layouts/GlobalAudioPlayer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, useEffect, useRef, useState } from "react";
import { BookProvider } from "./contexts/BookProvider";
import { SelectionProvider } from "./contexts/SelectionProvider";
import { AudioProvider } from "./contexts/AudioContext";
import { NotificationProvider } from "./contexts/NotificationProvider";
import { AuthProvider } from "./contexts/AuthContext";
import OAuthCallbackPage from "./pages/onboarding/Oauth-callback";
import { NoticesProvider } from './contexts/NoticesContext';

import { LoadingProvider, useLoading } from "./contexts/LoadingContext";
import { loadingManager } from "./utils/loadingManager";
import LoadingSpinner from "./components/ui/LoadingSpinner";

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

// 전역 오버레이 컴포넌트
function GlobalLoadingOverlay() {
  const { active, show, hide } = useLoading();

  useEffect(() => {
    const unsub = loadingManager.subscribe((type) => {
      if (type === "show") show();
      else hide();
    });
    return () => { unsub(); };
  }, [show, hide]);

  const DELAY_MS = 300;       // 0.3초 이상 걸리면 그때 보여줌
  const MIN_VISIBLE_MS = 750; // 최소 0.75초는 보여줌 (깜빡임 방지)

  const [visible, setVisible] = useState(false);
  const shownAtRef = useRef<number | null>(null);
  const showTimer  = useRef<number | null>(null);
  const hideTimer  = useRef<number | null>(null);

  useEffect(() => {
    if (active > 0) {
      if (visible || showTimer.current) return;
      showTimer.current = window.setTimeout(() => {
        setVisible(true);
        shownAtRef.current = Date.now();
        showTimer.current = null;
      }, DELAY_MS);
    } else {
      if (showTimer.current) {
        clearTimeout(showTimer.current);
        showTimer.current = null;
      }
      if (visible) {
        const elapsed = Date.now() - (shownAtRef.current ?? Date.now());
        const remain = Math.max(0, MIN_VISIBLE_MS - elapsed);
        if (hideTimer.current) clearTimeout(hideTimer.current);
        hideTimer.current = window.setTimeout(() => {
          setVisible(false);
          shownAtRef.current = null;
          hideTimer.current = null;
        }, remain);
      }
    }
    return () => {
      if (showTimer.current) { clearTimeout(showTimer.current); showTimer.current = null; }
      if (hideTimer.current) { clearTimeout(hideTimer.current); hideTimer.current = null; }
    };
  }, [active, visible]);

  return visible ? (
    <LoadingSpinner
      full
      label="페이지 로딩 중"
      scale={1.35}
      showFace={false}
    />
  ) : null;
}

function App() {
  return (
    // 최상단에 로딩 컨텍스트
    <LoadingProvider>
      <NotificationProvider>
        <AuthProvider>
          <BrowserRouter>
            <NoticeListener />
            {/* 전역 로딩 오버레이 마운트 (어디서든 axios 호출 시 표시) */}
            <GlobalLoadingOverlay />
            <AudioProvider>
              <SelectionProvider>
                <BookProvider>
                  <GlobalAudioPlayer />
                  <NoticesProvider>
                    {/* 라우트를 Suspense로 감싸서 코드 스플리팅/지연 로딩 시 스피너 */}
                    <Suspense fallback={<LoadingSpinner full label="페이지 불러오는 중..." scale={1.35} />}>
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
                        <Route path="/user-management/*" element={<UserManagementRoutes />} />
                        {/* 책 상세페이지들 */}
                        <Route path="/book/*" element={<BookRoutes />} />
                        {/* 에러 페이지 */}
                        <Route path="*" element={<NotFound />} />
                      </Routes>
                    </Suspense>
                  </NoticesProvider>
                </BookProvider>
              </SelectionProvider>
            </AudioProvider>
          </BrowserRouter>
        </AuthProvider>
      </NotificationProvider>
    </LoadingProvider>
  );
}

export default App;