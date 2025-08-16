import { useEffect } from "react";

const OAuthCallbackPage: React.FC = () => {
  useEffect(() => {
    try {
      if ((window as any).__oauth_posted) return;

      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");

      // 기존 state / popup_oauth 확인
      let provider = params.get("state") ?? params.get("popup_oauth");

      // 만약 url path에 google 이 포함되어 있으면 강제로 provider를 google로 지정
      if (!provider) {
        if (window.location.href.includes("google")) {
          provider = "google";
        } else if (window.location.href.includes("kakao")) {
          provider = "kakao";
        }
      }

      if (!code) return;

      if (window.opener && !window.opener.closed) {
        window.opener.postMessage({ code, provider }, window.location.origin);
        (window as any).__oauth_posted = true;
        window.close();
      } 
    } catch (err) {
      console.error("OAuth callback 처리 중 에러:", err);
    }
  }, []); 

  return <div>로그인 중...</div>;
};

export default OAuthCallbackPage;