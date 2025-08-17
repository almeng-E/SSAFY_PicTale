import React, { createContext, useContext, ReactNode } from 'react';
import { useNotices } from '../hooks/useNotice';
import type { Notice } from '../hooks/useNotice';

interface NoticesContextType {
  notices: Notice[];
  loading: boolean;
  error: string | null;
  fetchNotices: (token?: string) => Promise<void>;
  removeNotice: (noticeId: number, token?: string) => Promise<void>; // 🔥 수정
  clearError: () => void;
  // 유틸리티 함수들
  isFriendRequest: (noticeText: string) => boolean;
  formatTime: (timeString: string) => string;
}

const NoticesContext = createContext<NoticesContextType | undefined>(undefined);

interface NoticesProviderProps {
  children: ReactNode;
}

export const NoticesProvider: React.FC<NoticesProviderProps> = ({ children }) => {
  const noticesHook = useNotices();

  // 친구 요청인지 확인하는 유틸리티 함수
  const isFriendRequest = (noticeText: string): boolean => {
    return noticeText.includes('팔로우') || noticeText.includes('친구 신청');
  };

  // 시간 포맷팅 유틸리티 함수
  const formatTime = (timeString: string): string => {
    const date = new Date(timeString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return '방금 전';
    if (minutes < 60) return `${minutes}분 전`;
    if (hours < 24) return `${hours}시간 전`;
    if (days < 7) return `${days}일 전`;
    return date.toLocaleDateString();
  };

  const value: NoticesContextType = {
    ...noticesHook,
    isFriendRequest,
    formatTime,
  };

  return (
    <NoticesContext.Provider value={value}>
      {children}
    </NoticesContext.Provider>
  );
};

export const useNoticesContext = (): NoticesContextType => {
  const context = useContext(NoticesContext);
  if (context === undefined) {
    throw new Error('useNoticesContext must be used within a NoticesProvider');
  }
  return context;
};
