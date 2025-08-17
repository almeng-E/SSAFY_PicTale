import { useEffect } from "react";
import { EventSourcePolyfill } from "event-source-polyfill";
import { useNotification } from "../../contexts/NotificationProvider";

export const NoticeListener: React.FC = () => {
  const { addNotification } = useNotification();
  useEffect(() => {
    let sse: EventSourcePolyfill | null = null;
    const token = localStorage.getItem("accessToken");
    if (!token) return;
    const SERVER_URL = import.meta.env.VITE_SERVER_URL;
    sse = new EventSourcePolyfill(`${SERVER_URL}/sse/subscribe`, {
      headers: { Authorization: `Bearer ${token}` },
      withCredentials: true,
      heartbeatTimeout: 3600000, // 1시간
    });

    sse.addEventListener("notice", (event) => {
      addNotification(`${event.data}`);
    });

    return () => {
      sse?.close();
    };
  }, [addNotification]);

  return null;
};

export default NoticeListener;
