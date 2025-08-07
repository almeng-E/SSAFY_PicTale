import React, { useEffect, useState } from "react";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";
import { Caption, Label } from "../../components/atoms/Typography";
import { ForbiddenWordInput } from "../../components/atoms/Input";
// import axios from "axios";


const FilteringPage: React.FC = () => {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // 금칙어 목록 불러오기
  useEffect(() => {
    const fetchBadwords = async () => {
      try {
        // const res = await axios.get("/api/badwords"); // 실제 API 엔드포인트로 수정
        // setBadwords(res.data);
        setBadwords(["바보", "멍청이", "별로야", "싫어", "왜요?", "내가요?"]); // 임시 데이터
      } catch (e) {
        setBadwords([]);
      }
    };
    fetchBadwords();
  }, []);

  // 금칙어 추가
  const handleAdd = async () => {
    if (!input.trim()) return;
    
    if (badwords.includes(input.trim())) {
      alert("이미 등록된 금칙어입니다.");
      return;
    }

    setIsLoading(true);
    try {
      // await axios.post("/api/badwords", { word: input });
      await new Promise(resolve => setTimeout(resolve, 500));
      setBadwords(prev => [...prev, input.trim()]);
      setInput("");
    } catch (e) {
      alert("등록 실패");
    } finally {
      setIsLoading(false);
    }
  };

    // 금칙어 삭제
  const handleDelete = async (word) => {
    if (!window.confirm(`"${word}"를 삭제하시겠습니까?`)) return;
    
    setIsLoading(true);
    try {
      // await axios.delete(`/api/badwords/${word}`);
      await new Promise(resolve => setTimeout(resolve, 300));
      setBadwords(prev => prev.filter(w => w !== word));
    } catch (e) {
      alert("삭제 실패");
    } finally {
      setIsLoading(false);
    }
  };

  // Enter 키로 추가
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isAddButtonHovered, setIsAddButtonHovered] = useState(false);
  const [isCompleteButtonHovered, setIsCompleteButtonHovered] = useState(false);

  return (
    <ParentModeLayout pageTitle="금칙어 설정">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <Label>금칙어 설정</Label>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            borderRadius: "8px",
          }}
        >
          <div className="filtering-inventory" style={{ alignItems: "center", display: "flex" }}>
            <Caption>금칙어<br />목록</Caption>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {badwords.length === 0 ? (
                <li style={{ color: "#aaa" }}>금칙어가 없습니다.</li>
              ) : (
                badwords.map((word, idx) => (
                  <li key={idx} style={{ padding: "2px 0" }}>
                    {word}
                  </li>
                ))
              )}
            </ul>
          </div>
          <ul
            style={{
              textAlign: "left",
              maxWidth: "400px",
              margin: "0 auto",
            }}
          >
            <ForbiddenWordInput />
          </ul>
          
          {/* 안내 메시지 */}
          <div style={styles.infoBox}>
            <p style={styles.infoText}>
              💡 금칙어로 등록된 단어는 채팅에서 자동으로 필터링됩니다
            </p>
          </div>
        </div>
      </div>
    </ParentModeLayout>
  );
};

export default FilteringPage;
