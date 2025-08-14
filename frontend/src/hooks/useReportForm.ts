import { useCallback, useEffect, useMemo, useState } from "react";
import { createReport, fetchReportReasons } from "../services/reports.service";
import type { ReportReason } from "../services/reports.service";

type Status = "idle" | "loading" | "success" | "error";

export function useReportForm(taleId: number) {
  const [reasons, setReasons] = useState<ReportReason[]>([]);
  const [selectedReasonId, setSelectedReasonId] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  // 사유 목록 로딩
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetchReportReasons(); // [{reportContentId, reportContent}, ...]
        if (mounted) setReasons(res.data);
      } catch (e: any) {
        if (mounted)
          setError(e?.response?.data?.message ?? "사유 목록을 불러오지 못했어요.");
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // 제출 가능 여부
  const canSubmit = useMemo(() => {
    return Number.isFinite(taleId) && taleId > 0 && !!selectedReasonId;
  }, [taleId, selectedReasonId]);

  // 제출
  const submit = useCallback(async () => {
    if (!canSubmit) return;
    setStatus("loading");
    setError(null);
    try {
      await createReport({
        taleId,
        reportContentId: selectedReasonId!,
        reportText: text?.trim() || "",
      });
      setStatus("success");
    } catch (e: any) {
      setStatus("error");
      setError(e?.response?.data?.message ?? "신고에 실패했어요.");
    }
  }, [canSubmit, taleId, selectedReasonId, text]);

  return {
    // 데이터/상태
    reasons,                // [{reportContentId, reportContent}]
    selectedReasonId, setSelectedReasonId,
    text, setText,
    // 액션
    submit, canSubmit,
    // 상태표시
    status, error,
  } as const;
}
