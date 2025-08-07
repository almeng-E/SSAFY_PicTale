import React from "react";
import TextButton from "../atoms/TextButton";
import modalStyles from "../../styles/Modal.module.css";

interface DoneLogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const DoneLogoutModal: React.FC<DoneLogoutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className={modalStyles.modalOverlay}>
      <div className={modalStyles.modalContent} style={{ width: 650, padding: "70px 48px 48px 48px" }}>
        <div style={{
          fontFamily: "'Cafe24 Ssurround', sans-serif",
          fontWeight: 700,
          fontSize: 64,
          color: "#fff",
          marginBottom: 56,
          textShadow: "0 2px 8px #0006",
          textAlign: "center"
        }}>
          다음에 또 만나요!
        </div>
        <div style={{
          display: "flex", justifyContent: "center", marginTop: 24
        }}>
          <TextButton label="OK!" onClick={onClose}>OK!</TextButton>
        </div>
      </div>
    </div>
  );
};
export default DoneLogoutModal;
