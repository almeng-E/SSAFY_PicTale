import React from "react";
import styles from "./Modal.module.css";
import TextButton from "../atoms/TextButton";

interface NeedLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NeedLoginModal: React.FC<NeedLoginModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.text}>로그인이 필요해요!</div>
        <div className={styles.buttonArea}>
          <TextButton label="OK!" onClick={onClose}>OK!</TextButton>
        </div>
      </div>
    </div>
  );
};

export default NeedLoginModal;
