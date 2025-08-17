// components/common/NotificationProvider.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Notification {
  id: number;
  message: string;
}

interface NotificationContextType {
  addNotification: (message: string) => void;
  removeNotification: (id: number) => void;
  notifications: Notification[];
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = (message: string) => {
    const id = Date.now();
    const newNotification = { id, message };
    
    setNotifications(prev => [...prev, newNotification]);
    
    // 5초 후 자동으로 알림 제거
    setTimeout(() => {
      setNotifications(prev => prev.filter(notif => notif.id !== id));
    }, 5000);
  };

  const removeNotification = (id: number) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  return (
    <NotificationContext.Provider value={{ addNotification, removeNotification, notifications }}>
      {children}
      <NotificationContainer notifications={notifications} removeNotification={removeNotification} />
    </NotificationContext.Provider>
  );
};

// 알림 컨테이너 컴포넌트
interface NotificationContainerProps {
  notifications: Notification[];
  removeNotification: (id: number) => void;
}

const NotificationContainer: React.FC<NotificationContainerProps> = ({ 
  notifications, 
  removeNotification 
}) => {
  if (notifications.length === 0) return null;

  return (
    <>
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          maxWidth: "500px",
        }}
      >
        {notifications.map((notification) => (
          <div
            key={notification.id}
            style={{
              background: "linear-gradient(135deg, #B568D5CC 0%, #E6B3FF 100%)",
              color: "white",
              padding: "18px 24px",
              borderRadius: "25px",
              boxShadow: "0 8px 25px rgba(181, 104, 213, 0.3)",
              border: "2px solid rgba(255, 255, 255, 0.3)",
              backdropFilter: "blur(10px)",
              fontSize: "18px",
              fontWeight: "600",
              position: "relative",
              animation: "slideInRight 0.5s ease-out",
              cursor: "pointer",
              transition: "all 0.3s ease",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
            onClick={() => removeNotification(notification.id)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateX(-5px) scale(1.02)";
              e.currentTarget.style.boxShadow = "0 12px 30px rgba(181, 104, 213, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateX(0) scale(1)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(181, 104, 213, 0.3)";
            }}
          >
            {/* 메시지 텍스트 */}
            <div style={{ paddingRight: "40px" }}>
              {notification.message}
            </div>

            {/* 닫기 버튼 */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeNotification(notification.id);
              }}
              style={{
                position: "absolute",
                top: "8px",
                right: "12px",
                background: "rgba(255, 255, 255, 0.2)",
                border: "none",
                borderRadius: "50%",
                width: "24px",
                height: "24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                fontSize: "14px",
                color: "white",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.3)";
                e.currentTarget.style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              ✕
            </button>

            {/* 진행 바 */}
            <div
              style={{
                position: "absolute",
                bottom: "0",
                left: "0",
                height: "3px",
                background: "rgba(255, 255, 255, 0.5)",
                borderRadius: "0 0 25px 25px",
                animation: "progressBar 5s linear",
              }}
            />

            {/* 반짝이는 효과 */}
            <div
              style={{
                position: "absolute",
                top: "12px",
                left: "15px",
                fontSize: "12px",
                animation: "sparkle 2s infinite",
              }}
            >
              ✨
            </div>
          </div>
        ))}
      </div>

      {/* CSS 애니메이션 */}
      <style>
        {`
          @keyframes slideInRight {
            from {
              opacity: 0;
              transform: translateX(100%);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes progressBar {
            from {
              width: 100%;
            }
            to {
              width: 0%;
            }
          }
          
          @keyframes sparkle {
            0%, 100% {
              opacity: 1;
              transform: scale(1);
            }
            50% {
              opacity: 0.7;
              transform: scale(1.2);
            }
          }
        `}
      </style>
    </>
  );
};

// 커스텀 훅
export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};