// src/components/modals/Modal.tsx
import React from 'react';
import ReactDOM from 'react-dom';
import styles from './Modal.module.css';

type ModalProps = {
  children: React.ReactNode;
  onClose: () => void; // 모달을 닫는 함수
};

function Modal({ children, onClose }: ModalProps) {
  // #modal-root DOM 노드를 가져옵니다.
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return null; // 만약 없다면 아무것도 렌더링하지 않음

  // createPortal을 사용해 children을 modalRoot 위치로 "순간이동" 시킵니다.
  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      {/* 이벤트 버블링을 막아, 모달창 클릭 시 닫히지 않게 함 */}
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    modalRoot
  );
}

export default Modal;