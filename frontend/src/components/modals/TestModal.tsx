// src/components/modals/TestModal.tsx
// 테스트용 모달 컴포넌트

import Modal from "./Modal";
import { useNotification } from "../../contexts/NotificationProvider";

type TestModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

function TestModal({ isOpen, onClose }: TestModalProps) {
  const { addNotification } = useNotification();

  if (!isOpen) return null;

  return (
    <Modal onClose={onClose}>
      <div style={{ maxWidth: "500px", padding: "1.5rem" }}>
        {/* 모달 헤더 */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1.5rem",
            paddingBottom: "1rem",
            borderBottom: "1px solid #eee",
          }}
        >
          <h2 style={{ margin: 0, color: "#333" }}>테스트 모달</h2>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: "1.5rem",
              cursor: "pointer",
              color: "#666",
              padding: "0.5rem",
            }}
          >
            ✕
          </button>
        </div>

        {/* 모달 내용 */}
        <div style={{ marginBottom: "2rem" }}>
          <p style={{ color: "#666", lineHeight: "1.6", marginBottom: "1rem" }}>
            이것은 테스트 모달입니다! 모달이 정상적으로 작동하는지 확인하기 위한
            예시입니다.
          </p>

          <div
            style={{
              backgroundColor: "#f8f9fa",
              padding: "1rem",
              borderRadius: "6px",
              marginBottom: "1rem",
            }}
          >
            <h4 style={{ color: "#333", marginBottom: "0.5rem" }}>
              모달 특징:
            </h4>
            <ul style={{ color: "#666", lineHeight: "1.6" }}>
              <li>✅ Portal을 사용하여 #modal-root에 렌더링</li>
              <li>✅ 오버레이 클릭으로 닫기 가능</li>
              <li>✅ ESC 키로 닫기 (추가 구현 예정)</li>
              <li>✅ 이벤트 버블링 방지</li>
            </ul>
          </div>

          <div
            style={{
              backgroundColor: "#e3f2fd",
              padding: "1rem",
              borderRadius: "6px",
            }}
          >
            <p style={{ color: "#1976d2", fontSize: "0.9rem" }}>
              💡 <strong>팁:</strong> 모달 외부 영역을 클릭하거나 우상단 X
              버튼을 클릭하면 모달이 닫힙니다.
            </p>
          </div>
        </div>

        {/* 모달 액션 버튼들 */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "0.5rem",
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "0.75rem 1.5rem",
              backgroundColor: "#f5f5f5",
              border: "1px solid #ddd",
              borderRadius: "4px",
              cursor: "pointer",
              color: "#666",
            }}
          >
            취소
          </button>
          <button
            onClick={() => {
              addNotification("확인 버튼이 클릭되었습니다!");
              onClose();
            }}
            style={{
              padding: "0.75rem 1.5rem",
              backgroundColor: "#007bff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              color: "white",
            }}
          >
            확인
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default TestModal;
