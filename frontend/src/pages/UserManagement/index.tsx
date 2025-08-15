// src/pages/UserManagement/index.tsx
import React, { useState, ChangeEvent, useMemo } from "react";
import "./UserManagement.css";
import Button from "../../components/atoms/UserManagement/Button";
import { AdminProvider, useAdminContext } from "../../contexts/AdminContext";
import * as UserTypes from "../../types/UserManagement";
type UserRecord = UserTypes.UserRecord;

function UserManagementInner() {
  const { reports, loading, error, refetch, processReportOptimistic } = useAdminContext();
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const reportRows: UserRecord[] = useMemo(() => {
    return reports.map((r) => ({
      id: String(r.reportId),
      taleId: `${r.taleId}`, 
      userEmail: r.userEmail,
      reportText: r.reportText,
      selected: selectedIds.has(r.reportId),
    }));
  }, [reports, selectedIds]);


  const selectAllChecked = reports.length > 0 && selectedIds.size === reports.length;

  const handleSelectAll = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSelectedIds(checked ? new Set(reports.map((r) => r.reportId)) : new Set());
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    const reportId = Number(id);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(reportId);
      else next.delete(reportId);
      return next;
    });
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.size === 0) return;
    const byId = new Map(reports.map((r) => [r.reportId, r]));
    const targets = [...selectedIds]
      .map((id) => byId.get(id))
      .filter(Boolean) as typeof reports;

    await Promise.allSettled(targets.map((r) => processReportOptimistic(r.taleId)));
    setSelectedIds(new Set());
    await refetch();
  };

  const selectedCount = selectedIds.size;

  if (loading) {
    return <div style={{ padding: 16 }}>로딩 중...</div>;
  }
  if (error) {
    return (
      <div style={{ padding: 16 }}>
        에러가 발생했습니다.{" "}
        <Button onClick={refetch}>다시 시도</Button>
      </div>
    );
  }

  return (
    <div className="um-container">
      <aside className="um-sidebar">
        <h1 className="um-logo">PicTale</h1>
        <div className="um-sidebar-divider" />
      </aside>

      <main className="um-content">
        <header className="um-header">
          <h2 className="um-title">신고관리 페이지</h2>
          <Button
            variant="delete"
            size="medium"
            onClick={handleDeleteSelected}
            disabled={selectedCount === 0}
            className="um-btn-delete"
          >
            신고 처리(그림책 삭제)
          </Button>
        </header>

        <div className="um-table-wrapper">
          <table className="um-table">
            <thead>
              <tr>
                <th>
                  <input type="checkbox" checked={selectAllChecked} onChange={handleSelectAll} />
                </th>
                <th>신고 ID</th>
                <th>신고 그림책 ID</th>
                <th>신고자</th>
                <th>신고사유</th>
              </tr>
            </thead>
            <tbody>
              {reportRows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={row.selected}
                      onChange={(e) => handleSelectRow(row.id, e.target.checked)}
                    />
                  </td>
                  <td>{row.id}</td>
                  <td>{row.taleId}</td>
                  <td>{row.userEmail}</td>
                  <td>{row.reportText}</td>
                </tr>
              ))}
              {reportRows.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: 16 }}>
                    신고가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default function UserManagement() {
  return (
    <AdminProvider>
      <UserManagementInner />
    </AdminProvider>
  );
}
