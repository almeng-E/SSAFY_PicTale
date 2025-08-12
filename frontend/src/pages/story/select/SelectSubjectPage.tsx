import React from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import CategoryCard from "../../../components/atoms/CategoryCard";
import { useSelection } from "../../../hooks/useSelection";
import { SUBJECTS } from "../../../data";
import NavArrowButton from "../../../components/atoms/NavArrowButton";

const SelectSubjectPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();

  // 주제 클릭 핸들러 - 상태 저장만
  const handleSubjectClick = (subjectId: string) => {
    const selectedSubject = SUBJECTS.find((s) => s.id === subjectId);
    if (selectedSubject) {
      selection.setSubject({
        id: selectedSubject.id,
        subject_id: selectedSubject.subject_id,
        label: selectedSubject.label,
        backgroundColor: selectedSubject.backgroundColor,
        placeholder: selectedSubject.placeholder,
      });
      // 선택 즉시 다음 단계로 이동
      navigate("/story/select/background");
    }
  };

  // 우측 사이드바 컨텐츠
  const rightSidebarContent = (
    <div
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0",
      }}
    >
      <NavArrowButton
        variant="next"
        to="/story/select/background"
        disabled={!selection.state.currentSelections.subject}
      />
    </div>
  );

  return (
    <MakeStoryLayout
      pageTitle="주제를 선택해주세요"
      rightSidebar={rightSidebarContent}
    >
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        {/* 설명: 상단 고정 */}
        <h3 style={{ margin: 0 }}>어떤 주제로 그림책을 만들까요?</h3>

        {/* 카드 영역: 페이지 중앙 정렬 */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "stretch",
              gap: "1.5rem",
              flexWrap: "wrap",
              maxWidth: "1200px",
            }}
          >
            {SUBJECTS.map((subject) => (
              <CategoryCard
                key={subject.id}
                id={subject.id}
                label={subject.label}
                backgroundColor={subject.backgroundColor}
                placeholder={subject.placeholder}
                onClick={() => handleSubjectClick(subject.id)}
                size="small"
                variant={
                  selection.state.currentSelections.subject?.id === subject.id
                    ? "rounded"
                    : "default"
                }
              />
            ))}
          </div>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectSubjectPage;
