import React from "react";
import Modal from "./Modal";
import TextButton from "../atoms/TextButton";
import modalStyles from "../../styles/Modal.module.css";

type ConfirmLogoutModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

function ConfirmLogoutModal({ isOpen, onClose, onConfirm }: ConfirmLogoutModalProps) {
  if (!isOpen) return null;

  return (
    <div className={modalStyles.modalOverlay}>
      <div className={modalStyles.modalContent} style={{ width: 650, padding: "70px 48px 48px 48px" }}>
        <h2 style={{
          fontFamily: "'Cafe24 Ssurround', sans-serif",
          fontWeight: 700,
          fontSize: 64,
          color: "#fff",
          marginBottom: 56,
          textShadow: "0 2px 8px #0006"
        }}>
          이 그림책을 지울까요?
        </h2>
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "32px",
          marginTop: 20,
        }}>
          <TextButton label="네!" onClick={onConfirm} />
          <TextButton label="아니요" onClick={onClose} />
        </div>
      </div>
    </div>
  );
}
export default ConfirmLogoutModal;
