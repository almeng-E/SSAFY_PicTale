import React, { useMemo, useRef, useState } from "react";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";
import { Label, Caption } from "../../components/atoms/Typography";
import "../../styles/FilteringPage.Module.css";


const FilteringPage: React.FC = () => {
  const initial = useMemo<string[]>(
    () => ["바보", "멍청이", "별로야", "싫어", "왜요?", "내가요?"],
    []
  );

  const [words, setWords] = useState<string[]>(initial);
  const [input, setInput] = useState<string>("");
  const [toast, setToast] = useState<string>("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const addWord = () => {
    const v = input.trim();
    if (!v) return;
    if (words.includes(v)) {
      flashToast("이미 목록에 있어요");
      return;
    }
    setWords((prev) => [...prev, v]);
    setInput("");
    flashToast("추가되었습니다.");
  };

  const removeWord = (w: string) => {
    setWords((prev) => prev.filter((x) => x !== w));
  };

  const flashToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 1500);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") addWord();
  };

  return (
    <ParentModeLayout pageTitle="금칙어 설정">
      <div className="filtering-canvas">
        <Label>금칙어 설정</Label>
        {/* 왼쪽 세로 라벨들 */}
        <div className="label label-list">
          <Caption>금칙어</Caption>
          <Caption>목록</Caption>
        </div>
        <div className="label label-input">
          <Caption>금칙어</Caption>
          <Caption>입력</Caption>
        </div>

        {/* 스크롤 가능한 목록 박스 */}
        <div className="forbidden-box">
          <ul className="word-list">
            {words.map((w) => (
              <li key={w} className="word-item">
                <span className="dot" aria-hidden />
                <span className="word">{w}</span>
                <button
                  className="chip-remove"
                  onClick={() => removeWord(w)}
                  aria-label={`${w} 삭제`}
                  title="삭제"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* 입력 + 추가 버튼 */}
        <div className="input-box">
          <input
            className="text-input"
            placeholder="금칙어를 입력하세요"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <button className="add-btn" onClick={addWord}>
            추가
          </button>
        </div>

        {/* 안내 텍스트 */}
        <div className="hint">{toast || "\u00A0"}</div>
      </div>
    </ParentModeLayout>
  );
};

export default FilteringPage;
