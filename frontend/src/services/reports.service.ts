import api from "../config/axiosInstance";
import { endpoints } from "../config/api";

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

// 신고 등록
export const createReport = (payload: CreateReportReq) =>
  api.post<CreateReportRes>(endpoints.reports, payload);
