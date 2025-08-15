import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import CategoryCard from "../../../components/atoms/CategoryCard";
import { useSelection } from "../../../hooks/useSelection";
import { useResetStory } from "../../../hooks/useResetStory";
import { useBook } from "../../../hooks/useBook";
import { SUBJECTS } from "../../../data";
import NavArrowButton from "../../../components/atoms/NavArrowButton";
import { H4Black } from "../../../components/atoms/Typography";

const SelectSubjectPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();
  const { resetStory } = useResetStory();
  const book = useBook();

  // 이미 작성 중인 스토리가 있으면 시나리오 작성 페이지로 이동 (선택 상태만으로는 이동하지 않음)
  useEffect(() => {
    if (book.state.currentBook) {
      navigate("/story/create", { replace: true });
    }
  }, [book.state.currentBook, navigate]);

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
      {(() => {
        const hasBook = !!book.state.currentBook;
        const hasSubject = !!selection.state.currentSelections.subject;
        const to = hasBook ? "/story/create" : "/story/select/background";
        const disabled = hasBook ? false : !hasSubject;
        return <NavArrowButton variant="next" to={to} disabled={disabled} />;
      })()}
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
        {/* 설명과 초기화 버튼: 상단 고정 */}
        <div>
          <H4Black>어떤 주제로 그림책을 만들까요?</H4Black>

          {/* 작성중인 스토리가 있을 때만 초기화 버튼 표시 */}
          {(selection.state.currentSelections.subject ||
            selection.state.currentSelections.background ||
            selection.state.currentSelections.timeline) && (
            <button
              onClick={resetStory}
              style={{
                padding: "0.4rem 0.8rem",
                fontSize: "0.8rem",
                backgroundColor: "#6c757d",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                transition: "all 0.2s ease",
                marginTop: "0.2rem",
                opacity: 0.7,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#5a6268";
                e.currentTarget.style.opacity = "1";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#6c757d";
                e.currentTarget.style.opacity = "0.7";
              }}
            >
              🔄 처음부터 다시 시작하기
            </button>
          )}
        </div>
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
