// 간단한 토큰 관리 유틸 (localStorage 기반)

const TOKEN_KEY = "pictale_auth_token";

export function setAuthToken(token: string) {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // ignore storage errors (e.g., private mode)
  }
}

export function getAuthToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function clearAuthToken() {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
  try {
    // 임시 저장 스토리/선택 상태도 함께 정리
    localStorage.removeItem("pictale_temp_selection");
    localStorage.removeItem("pictale_temp_book");
    localStorage.removeItem("pictale_temp_book_state");
  } catch {
    // ignore
  }
}
