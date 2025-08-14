import React, { useState, useRef, useEffect } from "react";
import { useFeedsContext } from "../../contexts/FeedsContext";
import styles from "./TopicDropdown.module.css";

const topics: Record<number, string> = {
  1: "일상",
  2: "자연",
  3: "판타지",
  4: "과학·기술",
  5: "모험",
};

export default function TopicDropdown() {
  const {
    selectedTopic,
    setSelectedTopic,
    setSubjectId, // 추가!
  } = useFeedsContext();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // 바깥 클릭 시 드롭다운 닫기
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <div className={styles.container} ref={ref}>
      <button
        className={styles.topicToggleBtn}
        onClick={() => setOpen((o) => !o)}
        type="button"
      >
        <span className={styles.topicLabel}>
          {selectedTopic ? topics[selectedTopic] : "전체"}
        </span>
        <svg
          width="27"
          height="19"
          viewBox="0 0 27 19"
          style={{ marginLeft: 8, transform: `rotate(${open ? 0 : 90}deg)` }}
        >
          <polygon points="0,0 27,0 13.5,19" fill="rgba(0,0,0,0.5)" />
        </svg>
      </button>
      {open && (
        <div className={styles.topicDropdown}>
          <div
            className={`${styles.topicOption} ${!selectedTopic ? styles.selected : ""}`}
            onClick={() => {
              setSelectedTopic(0);
              setSubjectId(undefined); // 전체 선택 시 subject_id를 undefined로
              setOpen(false);
            }}
          >
            전체
          </div>
          {Object.entries(topics).map(([key, label]) => (
            <div
              key={key}
              className={`${styles.topicOption} ${selectedTopic === Number(key) ? styles.selected : ""}`}
              onClick={() => {
                setSelectedTopic(Number(key));
                setSubjectId(Number(key)); // 주제 선택 시 subject_id 변경
                setOpen(false);
              }}
            >
              {label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}