// hooks/useNotices.ts
import { useState, useCallback } from 'react';

export interface Notice {
  noticeId: number;
  noticeText: string;
  userEmail: string;
  noticeTime: string;
}

interface UseNoticesReturn {
  notices: Notice[];
  loading: boolean;
  error: string | null;
  fetchNotices: (token?: string) => Promise<void>;
  removeNotice: (noticeId: number) => void;
  clearError: () => void;
}

export const useNotices = (): UseNoticesReturn => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNotices = useCallback(async (token?: string) => {
    setLoading(true);
    setError(null);
    
    try {
      // 토큰 가져오기 (파라미터로 받거나 localStorage에서)
      const authToken = token || localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken');
      
      if (!authToken) {
        throw new Error('로그인이 필요합니다.');
      }

      const response = await fetch(
        'http://i13b210.p.ssafy.io:8082/api/v1/notices',
        {
          method: 'GET',
          headers: {
            'accept': 'application/json',
            'Authorization': `Bearer ${authToken}`, // Bearer 토큰 방식
          },
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('인증이 만료되었습니다. 다시 로그인해주세요.');
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: Notice[] = await response.json();
      setNotices(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '알림을 불러오는데 실패했습니다.');
      console.error('Failed to fetch notices:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const removeNotice = useCallback(async (noticeId: number, token?: string) => {
    try {
      // 토큰 가져오기
      const authToken = token || localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken');
      if (!authToken) {
        throw new Error('로그인이 필요합니다.');
      }

      const response = await fetch(
        `http://i13b210.p.ssafy.io:8082/api/v1/notices?noticeId=${noticeId}`, // ← 쿼리 파라미터
        {
          method: 'DELETE',
          headers: {
            'accept': 'application/json',
            'Authorization': `Bearer ${authToken}`,
          },
        }
      );


      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('인증이 만료되었습니다. 다시 로그인해주세요.');
        }
        throw new Error(`삭제 실패! status: ${response.status}`);
      }

      // 성공적으로 삭제됐으면 로컬 상태 업데이트
      setNotices(prev => prev.filter(notice => notice.noticeId !== noticeId));

    } catch (err) {
      setError(err instanceof Error ? err.message : '알림 삭제에 실패했습니다.');
      console.error('Failed to delete notice:', err);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    notices,
    loading,
    error,
    fetchNotices,
    removeNotice,
    clearError,
  };
};