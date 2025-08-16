import { useEffect } from "react";
import { EventSourcePolyfill } from "event-source-polyfill";
import { useNotification } from "../../contexts/NotificationProvider";

export const NoticeListener: React.FC = () => {
  const { addNotification } = useNotification();
  useEffect(() => {
    let sse: EventSourcePolyfill | null = null;
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    sse = new EventSourcePolyfill("http://i13b210.p.ssafy.io:8082/api/v1/sse/subscribe", {
      headers: { Authorization: `Bearer ${token}` },
      withCredentials: true,
    });

    // 연결됐을 때 알림 → 한 번만 띄우고 싶으면 주석 처리 가능
    sse.onopen = () => {
      console.log("📡 SSE 연결 성공");
      // addNotification("📡 알림 서비스가 시작되었어요!");
    };

    sse.addEventListener("notice", (event) => {
      addNotification(`🎉 ${event.data}`);
    });

    return () => {
      sse?.close();
    };
  }, [addNotification]);

  return null;
};

export default NoticeListener;
