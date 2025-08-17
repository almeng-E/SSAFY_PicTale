import React, { useMemo, useRef, useState } from "react";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";
import { Caption, Helper, TitleS } from "../../components/atoms/Typography";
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
    <ParentModeLayout 
      pageTitle=''
      showEditButton={false}
    >
      <div className="container">
        <div className="page-title">
          <TitleS>금칙어 설정</TitleS>
        </div>
        
        <div className="filtering-canvas">
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-110%, -100%)', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            }}>
            {/* 2x2 그리드 컨테이너 */}
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: '120px 450px',
                gridTemplateRows: '200px 80px',
                gap: '20px',
                alignItems: 'center'
              }}
            >
              {/* 첫 번째 행 */}
              {/* 왼쪽 위: 금칙어 목록 라벨 */}
              <div className="label label-list" style={{ gridColumn: '1', gridRow: '1', alignSelf: 'center' }}>
                <Caption>금칙어</Caption>
                <Caption>목록</Caption>
              </div>

              {/* 오른쪽 위: 스크롤 가능한 목록 박스 */}
              <div className="forbidden-box" style={{ gridColumn: '2', gridRow: '1' }}>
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

              {/* 두 번째 행 */}
              {/* 왼쪽 아래: 금칙어 입력 라벨 */}
              <div className="label label-input" style={{ gridColumn: '1', gridRow: '2', alignSelf: 'center' }}>
                <Caption>금칙어</Caption>
                <Caption>입력</Caption>
              </div>

              {/* 오른쪽 아래: 입력 + 추가 버튼 */}
              <div className="input-box" style={{ gridColumn: '2', gridRow: '2', alignSelf: 'center' }}>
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
            </div>

            {/* 안내 텍스트 */}
            <div className="hint">
              <Helper>
              {toast || "\u00A0"}
              </Helper>
              </div>
          </div>
        </div>
      </div>
    </ParentModeLayout>
  );
};

export default FilteringPage;