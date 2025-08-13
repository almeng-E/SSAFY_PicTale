import React from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import { useSelection } from "../../../hooks/useSelection";
import { BACKGROUNDS } from "../../../data";
import NavArrowButton from "../../../components/atoms/NavArrowButton";
import ScrollFadeContainer from "../../../components/ui/ScrollFadeContainer";
import { H4Black } from "../../../components/atoms/Typography";

const SelectBackgroundPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();

  // 페이지별 배경 선택 모드인지 확인
  const isPageBackgroundMode = !!selection.state.pendingPageBackgroundSelection;

  // 선택된 subject_id에 따라 배경 필터링
  const filteredBackgrounds = React.useMemo(() => {
    const currentSubject = selection.state.currentSelections.subject;
    if (!currentSubject) {
      return BACKGROUNDS; // subject가 선택되지 않았으면 모든 배경 보여주기
    }
    return BACKGROUNDS.filter(
      (background) => background.subject_id === currentSubject.subject_id
    );
  }, [selection.state.currentSelections.subject]);

  // 배경 선택 핸들러 - 상태 저장 후 시간대 선택으로 이동
  const handleBackgroundSelect = (backgroundName: string) => {
    const selectedBackground = filteredBackgrounds.find(
      (b) => b.place_name_kr === backgroundName
    );
    if (selectedBackground) {
      // BackgroundData 구조 그대로 사용
      selection.setBackground(selectedBackground);
      // 선택 후 시간대 선택으로 이동
      navigate("/story/select/timeline");
    }
  }; // 이전 단계로 이동 (주제 선택)
  // NavArrowButton으로 사이드 이동 처리

  // 좌측 사이드바 - 페이지 배경 모드에서는 숨김, 일반 모드에서는 이전 페이지
  const leftSidebarContent = isPageBackgroundMode ? undefined : (
    <div
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <NavArrowButton variant="prev" to="/story/select/subject" />
    </div>
  );

  // 우측 사이드바 - 다음 페이지 이동
  const rightSidebarContent = (
    <div
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <NavArrowButton
        variant="next"
        to="/story/select/timeline"
        disabled={!selection.state.currentSelections.background}
      />
    </div>
  );

  return (
    <MakeStoryLayout
      pageTitle="배경을 선택해주세요"
      leftSidebar={leftSidebarContent}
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
        <H4Black>
          이야기가 펼쳐질 배경을 선택해주세요!
        </H4Black>
        {/* 카드 영역: 페이지 중앙 정렬 */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
          }}
        >
          <ScrollFadeContainer maxHeight="60vh" style={{ width: "100%" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "2rem",
                flexWrap: "wrap",
                padding: "0 1rem 2rem",
                maxWidth: "1000px",
                margin: "0 auto",
              }}
            >
              {filteredBackgrounds.map((background) => (
                <WordCard
                  key={background.place_id}
                  text={background.place_name_kr}
                  image={background.img}
                  onClick={() =>
                    handleBackgroundSelect(background.place_name_kr)
                  }
                  size={150}
                />
              ))}
            </div>
          </ScrollFadeContainer>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectBackgroundPage;
