import { useCallback, useMemo, useState } from "react";
import { createReport } from "../services/reports.service";
import type { ReportReason } from "../services/reports.service";

type Status = "idle" | "loading" | "success" | "error";

export function useReportForm(taleId: number) {
  const [reasons, setReasons] = useState<ReportReason[]>([]);
  const [selectedReasonId, setSelectedReasonId] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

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
    reasons,
    selectedReasonId, setSelectedReasonId,
    text, setText,
    submit, canSubmit,
    status, error,
  } as const;
}
