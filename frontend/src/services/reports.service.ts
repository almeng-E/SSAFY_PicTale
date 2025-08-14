import api from "../config/axiosInstance";

export interface ReportReason {
  reportContentId: number;
  reportContent: string;
}

export interface CreateReportReq {
  taleId: number;
  reportContentId: number;
  reportText: string;
}

export interface CreateReportRes {
  report_id?: number;
  message?: string;
}

// 신고 사유 목록 조회
export const fetchReportReasons = () =>
  api.get<ReportReason[]>("/report-contents");

// 신고 등록
export const createReport = (payload: CreateReportReq) =>
  api.post<CreateReportRes>("/reports", payload);
