import api from "../config/axiosInstance";
import { endpoints } from "../config/api";

/**
 * 백엔드 API 응답 타입 정의
 */

export interface ReportResponseDto {
  reportId: number;
  taleId: number;
  userEmail: string;
  reportText: string;
}


/**
 * admin - report API Service
 * 관리자 화면 관련 API 서비스 
 */
export const AdminService = {
  /**
   * 개별 책 신고 처리
   * @param taleId 동화 ID
   * @returns void
   */
  async processReport(taleId: number): Promise<void> {
    try {
        await api.delete(
            `${endpoints.reports}/${taleId}`
        );
    } catch (error) {
      console.error(`책 ID ${taleId} 신고 처리 실패:`, error);
      throw error;
    }
  },

    /**
   * 신고 목록 조회
   * @returns ReportDto[]
   */
  async getReports(): Promise<ReportResponseDto[]> {
    try {
      const response = await api.get<ReportResponseDto[]>(
        `${endpoints.reports}`
      );
      return response.data;
    } catch (error) {
      console.error(`신고 목록 조회 실패:`, error);
      throw error;
    }
  },

};
