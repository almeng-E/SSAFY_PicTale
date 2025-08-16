import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const OAuthCallbackPage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    alert("OAuthCallbackPage 실행됨");
    console.log("window.opener:", window.opener); // ← 여기서 확인

    const params = new URLSearchParams(location.search);
    const code = params.get("code");

    const provider = location.pathname.includes("google") ? "google" : "kakao";

    if (code && window.opener) {
      window.opener.postMessage({ code, provider }, window.location.origin);
      setTimeout(() => window.close(), 500);
    }
  }, [location]);

  return <div>로그인 중...</div>;
};

export default OAuthCallbackPage;
