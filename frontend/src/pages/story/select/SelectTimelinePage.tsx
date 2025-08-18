import React from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import { useSelection } from "../../../hooks/useSelection";
import { useBook } from "../../../hooks/useBook";
import { getStoryImageWithTimeline } from "../../../data/storyImages";
import NavArrowButton from "../../../components/atoms/NavArrowButton";
import { H4Black } from "../../../components/atoms/Typography";

const SelectTimelinePage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();
  const book = useBook();

  // 페이지별 배경 선택 모드인지 확인
  const isPageBackgroundMode = !!selection.state.pendingPageBackgroundSelection;

  // 현재 선택된 배경 가져오기
  const currentBackground = selection.state.currentSelections.background;
  const backgroundPlaceName = currentBackground?.place_name || "";

  // 시간대 배열 (낮/밤 2개, 현재 선택된 배경의 이미지 포함)
  const timeline_array = [
    {
      id: 1,
      text: "낮",
      emoji: "☀️",
      backgroundColor: "#FFF8DC",
      image: backgroundPlaceName
        ? getStoryImageWithTimeline(backgroundPlaceName, "noon")
        : null,
    },
    {
      id: 2,
      text: "밤",
      emoji: "🌙",
      backgroundColor: "#2F2F4F",
      image: backgroundPlaceName
        ? getStoryImageWithTimeline(backgroundPlaceName, "night")
        : null,
    },
  ];

  // 시간대 선택 핸들러 - 상태 저장과 배경 시간대 설정
  const handleTimelineSelect = (timelineText: string) => {
    const selectedTimeline = timeline_array.find(
      (t) => t.text === timelineText
    );
    if (selectedTimeline) {
      // 기존 timeline 상태 저장
      selection.setTimeline({
        id: selectedTimeline.id,
        text: selectedTimeline.text,
        emoji: selectedTimeline.emoji,
        backgroundColor: selectedTimeline.backgroundColor,
      });

      // 배경 이미지의 시간대 설정 (noon/night)
      const backgroundTimelineType = timelineText === "낮" ? "noon" : "night";
      selection.setBackgroundTimeline(backgroundTimelineType);

      // 페이지별 배경 선택 모드라면 해당 페이지에 배경 설정 후 복귀
      if (isPageBackgroundMode) {
        const pendingSelection = selection.state.pendingPageBackgroundSelection;
        const selectedBackground = selection.state.currentSelections.background;

        if (pendingSelection && selectedBackground) {
          // 페이지에 배경과 시간대 설정
          book.setPageBackground(pendingSelection.pageId, selectedBackground, {
            id: selectedTimeline.id,
            text: selectedTimeline.text,
            emoji: selectedTimeline.emoji,
            backgroundColor: selectedTimeline.backgroundColor,
          });

          // 페이지별 배경 선택 완료
          selection.completePageBackgroundSelection();

          // 원래 페이지로 복귀
          navigate(pendingSelection.returnPath);
          return;
        }
      }
    }

    // 일반 모드에서는 책 생성 페이지로 이동
    navigate("/story/create");
  }; // 이전 단계로 이동 (배경 선택)

  // 좌측 사이드바 - 페이지 배경 모드에서는 배경 선택으로, 일반 모드에서는 배경 선택으로
  const leftSidebarContent = (
    <div
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <NavArrowButton variant="prev" to="/story/select/background" />
    </div>
  );

  // 우측 사이드바 - 페이지 배경 모드에서는 숨김, 일반 모드에서는 다음 페이지 이동
  const rightSidebarContent = isPageBackgroundMode ? undefined : (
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
        to="/story/create"
        disabled={!selection.state.currentSelections.timeline}
      />
    </div>
  );

  return (
    <MakeStoryLayout
      pageTitle="시간대를 선택해주세요"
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
        <H4Black>이야기가 펼쳐질 시간대를 선택해주세요!</H4Black>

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
              justifyContent: "center",
              alignItems: "center",
              gap: "4rem",
              flexWrap: "wrap",
              maxWidth: "600px",
            }}
          >
            {timeline_array.map((timeline) => (
              <WordCard
                key={timeline.id}
                text={`${timeline.emoji} ${timeline.text}`}
                image={timeline.image || undefined}
                onClick={() => handleTimelineSelect(timeline.text)}
                size={150}
              />
            ))}
          </div>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectTimelinePage;
