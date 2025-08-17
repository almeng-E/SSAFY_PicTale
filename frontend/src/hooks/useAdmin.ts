// src/hooks/useAdmin.ts
import { useCallback, useEffect, useRef, useState } from "react";
import { AdminService } from "../services/admin.service";
import type { ReportResponseDto } from "../services/admin.service";
import axios, { AxiosError } from "axios";

export type UseAdminOptions = { autoFetch?: boolean };
export type UseAdminReturn = {
  reports: ReportResponseDto[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  processReport: (taleId: number) => Promise<void>;
  processReportOptimistic: (taleId: number) => Promise<void>;
};

function toErrorMessage(e: unknown): string {
  if (axios.isAxiosError(e)) {
    const ax = e as AxiosError<{ message?: string; error?: string }>;
    return ax.response?.data?.message ?? ax.response?.data?.error ?? ax.message;
  }
  if (e instanceof Error) return e.message;
  try { return JSON.stringify(e); } catch { return String(e); }
}

export function useAdmin(options: UseAdminOptions = {}): UseAdminReturn {
  const { autoFetch = true } = options;

  const [reports, setReports] = useState<ReportResponseDto[]>([]);
  const [loading, setLoading] = useState<boolean>(autoFetch);
  const [error, setError] = useState<string | null>(null);

  const mountedRef = useRef(false);

  const fetchReports = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const list = await AdminService.getReports();
      if (!mountedRef.current) return;
      setReports(list);
    } catch (e: unknown) {
      if (!mountedRef.current) return;
      setError(toErrorMessage(e) || "신고 목록 조회 중 오류가 발생했습니다.");
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  }, []);

  // ✅ 단일 effect: StrictMode 대비 + 초기 fetch
  useEffect(() => {
    mountedRef.current = true;
    if (autoFetch) { void fetchReports(); }
    return () => { mountedRef.current = false; };
  }, [autoFetch, fetchReports]);

  const processReport = useCallback(async (taleId: number) => {
    setError(null);
    try {
      await AdminService.processReport(taleId);
      await fetchReports();
    } catch (e: unknown) {
      if (!mountedRef.current) return;
      setError(toErrorMessage(e) || `책 ID ${taleId} 신고 처리 중 오류가 발생했습니다.`);
      throw e;
    }
  }, [fetchReports]);

  const processReportOptimistic = useCallback(async (taleId: number) => {
    setError(null);
    const prev = reports;
    setReports(prev.filter(r => r.taleId !== taleId));
    try {
      await AdminService.processReport(taleId);
      await fetchReports();
    } catch (e: unknown) {
      if (mountedRef.current) {
        setReports(prev);
        setError(toErrorMessage(e) || `책 ID ${taleId} 신고 처리 중 오류가 발생했습니다.`);
      }
      throw e;
    }
  }, [reports, fetchReports]);

  return { reports, loading, error, refetch: fetchReports, processReport, processReportOptimistic };
}
