import React from "react";
import CreateScenarioLayout from "../../../components/layouts/StoryCreateScenarioLayout";
import NavArrowButton from "../../../components/atoms/NavArrowButton";
import ScrollFadeContainer from "../../../components/ui/ScrollFadeContainer";
import { useCreateScenario } from "../../../hooks/useCreateScenario";
import { getStoryImageWithTimeline } from "../../../data/storyImages";
import CreateBookBgUrl from "../../../assets/backgrounds/ui/CreateBookBg.svg?url";

// 버튼 이미지 imports
import BtnAddPageIcon from "../../../assets/icons/Btn_AddPage.svg?url";
import BtnAddSentenceIcon from "../../../assets/icons/Btn_AddSentence.svg?url";
import BtnFinishIcon from "../../../assets/icons/Btn_Finish.svg?url";
import BtnBackgroundIcon from "../../../assets/icons/Btn_Background.svg?url";
import BtnEmotionIcon from "../../../assets/icons/Btn_Emotion.svg?url";
import BtnActionIcon from "../../../assets/icons/Btn_Action.svg?url";
import BtnCharacterIcon from "../../../assets/icons/Btn_Character.svg?url";
import BtnObjectIcon from "../../../assets/icons/Btn_Object.svg?url";

const CreateScenarioPage: React.FC = () => {
  const {
    currentBook,
    currentPage,
    selectedSentenceId,
    progress,
    isReadyToCreateBook,
    isBookReady,
    canGoPrevious,
    canGoNext,
    canCompleteBook,
    handlers,
  } = useCreateScenario();

  // 기본 선택사항이 없으면 선택 페이지로 리다이렉트
  if (!isReadyToCreateBook) {
    return (
      <CreateScenarioLayout>
        <div style={{ padding: "2rem", textAlign: "center" }}>
          <h2>📝 아직 준비가 안되었어요</h2>
          <p>먼저 주제, 배경, 시간대를 선택해주세요!</p>
          <div style={{ marginTop: "2rem" }}>
            <button
              onClick={handlers.redirectToSelection}
              style={{
                padding: "1rem 2rem",
                fontSize: "1.1rem",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              다시 선택하러 가기
            </button>
          </div>
        </div>
      </CreateScenarioLayout>
    );
  }

  // 책 준비 중 페이지
  if (!isBookReady) {
    return (
      <CreateScenarioLayout>
        <div style={{ padding: "2rem", textAlign: "center" }}>
          <h2>📚 책 준비 중...</h2>
        </div>
      </CreateScenarioLayout>
    );
  }

  // 네비게이션 사이드바
  const leftSidebarContent = canGoPrevious ? (
    <div
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <NavArrowButton
        variant="prev"
        to="#"
        onClick={handlers.previousPage}
        disabled={!canGoPrevious}
      />
    </div>
  ) : null;

  const rightSidebarContent = canGoNext ? (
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
        to="#"
        onClick={handlers.nextPage}
        disabled={!canGoNext}
      />
    </div>
  ) : null;

  return (
    <CreateScenarioLayout
      leftSidebar={leftSidebarContent}
      rightSidebar={rightSidebarContent}
    >
      {" "}
      <div style={{ textAlign: "center", color: "#666" }}>
        <strong>주제:</strong> {currentBook!.subject.label} |{" "}
        <strong>배경:</strong>{" "}
        {currentPage?.background?.place_name_kr ||
          currentBook!.background.place_name_kr}{" "}
        | <strong>시간대:</strong>{" "}
        {currentPage?.timeline?.text || currentBook!.timeline.text}
        <br />
        <span style={{ fontSize: "0.9rem" }}>
          <strong>진행상황:</strong> {progress.totalPages}페이지 중{" "}
          {progress.completedPages}페이지 완성 ({progress.completedSentences}
          문장 작성됨)
        </span>
      </div>
      {/* 2x2 그리드 컨테이너 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "80px 1fr", // 얇은 leftSidebar + 메인 영역
          gridTemplateRows: "60px 1fr", // 얇은 헤더 + 메인 영역
          width: "100%",
          // height: "100%",
          // gap: "8px",
        }}
      >
        {/* 그리드 셀 1: 좌상단 (빈 공간 또는 로고) */}
        <div
          style={{
            gridColumn: "1",
            gridRow: "1",
            // backgroundColor: "rgba(0, 123, 255, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "4px",
            fontSize: "0.8rem",
            color: "#666",
          }}
        ></div>

        {/* 그리드 셀 2: 상단 헤더 */}
        <div
          style={{
            gridColumn: "2",
            gridRow: "1",
            // backgroundColor: "rgba(102, 102, 102, 0.1)",
            padding: "0 4rem",
            display: "flex",
            alignItems: "end",
            justifyContent: "space-between",
            borderRadius: "4px",
            gap: "1rem",
          }}
        >
          {/* 페이지 & 문장 관리 버튼들 */}
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <img
              src={BtnAddPageIcon}
              alt="페이지 추가"
              onClick={handlers.addPage}
              style={{
                width: "auto",
                height: "40px",
                cursor: "pointer",
                transition: "transform 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
              }}
            />

            <img
              src={BtnAddSentenceIcon}
              alt="문장 추가"
              onClick={handlers.addSentence}
              style={{
                width: "auto",
                height: "40px",
                cursor: currentPage ? "pointer" : "not-allowed",
                opacity: currentPage ? 1 : 0.5,
                transition: "transform 0.2s ease, opacity 0.2s ease",
                filter: currentPage ? "none" : "grayscale(100%)",
              }}
              onMouseEnter={(e) => {
                if (currentPage) {
                  e.currentTarget.style.transform = "scale(1.05)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
              }}
            />
          </div>

          {/* 책 완성 버튼과 안내 */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <img
              src={BtnFinishIcon}
              alt="책 완성하기"
              onClick={handlers.completeBook}
              style={{
                width: "auto",
                height: "40px",
                cursor: canCompleteBook ? "pointer" : "not-allowed",
                opacity: canCompleteBook ? 1 : 0.5,
                transition: "transform 0.2s ease, opacity 0.2s ease",
                filter: canCompleteBook ? "none" : "grayscale(100%)",
              }}
              onMouseEnter={(e) => {
                if (canCompleteBook) {
                  e.currentTarget.style.transform = "scale(1.05)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
              }}
            />

            <div
              style={{
                height: "40px",
                padding: "0 0.75rem",
                display: "flex",
                alignItems: "center",
                fontSize: "0.8rem",
                color: canCompleteBook ? "transparent" : "#ff6b6b",
                fontWeight: "500",
                backgroundColor: canCompleteBook
                  ? "transparent"
                  : "rgba(255, 107, 107, 0.1)",
                borderRadius: "6px",
                border: canCompleteBook
                  ? "none"
                  : "1px solid rgba(255, 107, 107, 0.2)",
                whiteSpace: "nowrap",
                opacity: canCompleteBook ? 0 : 1,
                transition: "all 0.3s ease",
                pointerEvents: "none",
              }}
            >
              책에 단어를 적어야해요
            </div>
          </div>
        </div>

        {/* 그리드 셀 3: 좌측 사이드바 */}
        <div
          style={{
            gridColumn: "1",
            gridRow: "2",
            // backgroundColor: "rgba(255, 193, 7, 0.1)",
            borderRadius: "4px",
            display: "flex",
            flexDirection: "column",
            alignItems: "end",
            // gap: "0.5rem",
            // padding: "0.5rem",
            paddingTop: "2rem",
            paddingRight: "-10px",
            marginRight: "-10px",
          }}
        >
          {/* 배경 선택 버튼 */}
          <img
            src={BtnBackgroundIcon}
            alt="배경 선택"
            onClick={handlers.startPageBackgroundSelection}
            style={{
              width: "65px",
              height: "auto",
              cursor: "pointer",
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          />

          {/* 등장인물 선택 */}
          <img
            src={BtnCharacterIcon}
            alt="등장인물 선택"
            onClick={() => handlers.startWordSelection("character")}
            style={{
              width: "65px",
              height: "auto",
              cursor: selectedSentenceId ? "pointer" : "not-allowed",
              opacity: selectedSentenceId ? 1 : 0.5,
              transition: "transform 0.2s ease, opacity 0.2s ease",
              filter: selectedSentenceId ? "none" : "grayscale(100%)",
            }}
            onMouseEnter={(e) => {
              if (selectedSentenceId) {
                e.currentTarget.style.transform = "scale(1.05)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          />

          {/* 사물 선택 */}
          <img
            src={BtnObjectIcon}
            alt="사물 선택"
            onClick={() => handlers.startWordSelection("object")}
            style={{
              width: "65px",
              height: "auto",
              cursor: selectedSentenceId ? "pointer" : "not-allowed",
              opacity: selectedSentenceId ? 1 : 0.5,
              transition: "transform 0.2s ease, opacity 0.2s ease",
              filter: selectedSentenceId ? "none" : "grayscale(100%)",
            }}
            onMouseEnter={(e) => {
              if (selectedSentenceId) {
                e.currentTarget.style.transform = "scale(1.05)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          />

          {/* 감정 선택 */}
          <img
            src={BtnEmotionIcon}
            alt="감정 선택"
            onClick={() => handlers.startWordSelection("emotion")}
            style={{
              width: "65px",
              height: "auto",
              cursor: selectedSentenceId ? "pointer" : "not-allowed",
              opacity: selectedSentenceId ? 1 : 0.5,
              transition: "transform 0.2s ease, opacity 0.2s ease",
              filter: selectedSentenceId ? "none" : "grayscale(100%)",
            }}
            onMouseEnter={(e) => {
              if (selectedSentenceId) {
                e.currentTarget.style.transform = "scale(1.05)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          />

          {/* 행동 선택 */}
          <img
            src={BtnActionIcon}
            alt="행동 선택"
            onClick={() => handlers.startWordSelection("action")}
            style={{
              width: "65px",
              height: "auto",
              cursor: selectedSentenceId ? "pointer" : "not-allowed",
              opacity: selectedSentenceId ? 1 : 0.5,
              transition: "transform 0.2s ease, opacity 0.2s ease",
              filter: selectedSentenceId ? "none" : "grayscale(100%)",
            }}
            onMouseEnter={(e) => {
              if (selectedSentenceId) {
                e.currentTarget.style.transform = "scale(1.05)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          />
        </div>

        {/* 그리드 셀 4: 메인 콘텐츠 영역 A */}
        <div
          style={{
            gridColumn: "2",
            gridRow: "2",
            position: "relative",
            overflow: "hidden",
            // display: "flex",
            // alignItems: "center",
            // justifyContent: "center",
            borderRadius: "4px",
          }}
        >
          {/* 메인 콘텐츠 배경 래퍼 */}
          <div
            style={{
              position: "relative",
              width: "min(1200px, 95%, calc(85vh * 1.7))",
              aspectRatio: "1.7 / 1",
              maxHeight: "85vh",
            }}
          >
            {/* 책 이미지 */}
            <img
              src={CreateBookBgUrl}
              alt=""
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "contain",
                objectPosition: "center",
                pointerEvents: "none",
                zIndex: 0,
              }}
            />

            {/* 스크롤 영역 */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 1,
                overflow: "hidden",
                WebkitMaskImage: `url(${CreateBookBgUrl})`,
                maskImage: `url(${CreateBookBgUrl})`,
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}
            >
              <div
                style={{
                  height: "calc(100% - 5vh)",
                  display: "flex",
                  flexDirection: "column",
                  WebkitOverflowScrolling: "touch",
                }}
              >
                {/* 고정 영역 - 페이지 제목과 정보 */}
                <div
                  style={{
                    padding: "1.5rem 1.5rem 0 1.5rem",
                    maxWidth: "800px",
                    margin: "0 auto",
                    width: "100%",
                    flexShrink: 0, // 고정 크기 유지
                  }}
                >
                  {/* 페이지 제목과 정보 */}
                  <div style={{ textAlign: "center", marginBottom: "1rem" }}>
                    <h3 style={{ margin: "0 0 0.5rem 0" }}>
                      📄 {currentPage?.pageNumber}페이지
                    </h3>
                    <p
                      style={{
                        margin: "0",
                        fontSize: "0.9rem",
                        color: "#666",
                      }}
                    >
                      <strong>문장 수:</strong>{" "}
                      {currentPage?.sentences.length || 0}개 |{" "}
                      <strong>전체:</strong> {currentBook!.pages.length}
                      페이지
                    </p>
                  </div>
                </div>

                {/* 스크롤 가능 영역 - 현재 페이지 정보부터 */}
                <ScrollFadeContainer
                  maxHeight="50vh"
                  style={{
                    flex: 1,
                    padding: "0 1.5rem 1.5rem 1.5rem",
                    maxWidth: "800px",
                    margin: "0 auto",
                    width: "100%",
                  }}
                >
                  {/* 현재 페이지 정보 */}
                  {currentPage && (
                    <div
                      style={{
                        marginBottom: "2rem",
                        padding: "1rem",
                        border: "2px solid #e0e0e0",
                        borderRadius: "8px",
                        backgroundColor: "#f8f9fa",
                        // 현재 페이지의 배경 이미지 적용
                        backgroundImage: (() => {
                          const currentBackground =
                            currentPage.background || currentBook?.background;
                          const currentTimeline =
                            currentPage.timeline || currentBook?.timeline;
                          if (currentBackground && currentTimeline) {
                            const backgroundImageUrl =
                              getStoryImageWithTimeline(
                                currentBackground.place_name,
                                currentTimeline.text === "낮" ? "noon" : "night"
                              );
                            return `linear-gradient(rgba(248, 249, 250, 0.2), rgba(248, 249, 250, 0.6)), url("${backgroundImageUrl}")`;
                          }
                          return "none";
                        })(),
                        backgroundSize: "100% auto", // width를 컨테이너에 맞게 고정
                        // backgroundPosition: (() => {
                        //   // 문장 수에 따라 배경 위치 조정
                        //   const sentenceCount = currentPage.sentences.length;
                        //   if (sentenceCount === 0) return "center top";

                        //   // 문장이 많아질수록 아래쪽을 보여줌 (최대 80%까지)
                        //   const maxOffset = 80;
                        //   const offsetPercentage = Math.min(
                        //     sentenceCount * 10,
                        //     maxOffset
                        //   );

                        //   // 만약 offsetPercentage가 maxOffset에 도달하면 다시 위쪽으로 순환
                        //   const cycleOffset =
                        //     offsetPercentage > maxOffset
                        //       ? Math.max(0, maxOffset - (sentenceCount - 8) * 5)
                        //       : offsetPercentage;

                        //   return `center ${cycleOffset}%`;
                        // })(),
                        // backgroundRepeat: "no-repeat",
                        // backgroundAttachment: "local", // 스크롤 시 배경도 함께 움직임
                      }}
                    >
                      {/* 문장 목록 */}
                      {currentPage.sentences.length > 0 && (
                        <div style={{ marginTop: "1rem" }}>
                          {currentPage.sentences.map((sentence, index) => (
                            <div
                              key={sentence.id}
                              onClick={() =>
                                handlers.selectSentence(sentence.id)
                              }
                              style={{
                                padding: "1.2rem",
                                margin: "0.8rem 0",
                                minHeight: "120px",
                                backgroundColor:
                                  selectedSentenceId === sentence.id
                                    ? "rgba(255, 255, 255, 0.5)"
                                    : "rgba(255, 255, 255, 0.2)",
                                borderRadius: "8px",
                                border:
                                  selectedSentenceId === sentence.id
                                    ? "3px solid #9b59b6"
                                    : "1px solid rgba(221, 221, 221, 0.6)",
                                cursor: "pointer",
                                transition: "all 0.2s ease",
                                boxShadow:
                                  selectedSentenceId === sentence.id
                                    ? "0 2px 8px hsla(283, 39%, 53%, 0.20)"
                                    : "0 1px 3px rgba(0, 0, 0, 0.1)",
                              }}
                            >
                              {/* 문장 번호 표시 */}
                              <div
                                style={{
                                  fontSize: "0.9rem",
                                  fontWeight: "600",
                                  color: "#666",
                                  marginBottom: "0.8rem",
                                }}
                              >
                                {index + 1}번 문장
                              </div>

                              {/* 단어 표시 영역 */}
                              <div
                                style={{
                                  marginTop: "0.5rem",
                                  padding: "0.5rem",
                                  backgroundColor: "#f8f9fa",
                                  borderRadius: "4px",
                                }}
                              >
                                {sentence.words && sentence.words.length > 0 ? (
                                  <div
                                    style={{
                                      display: "flex",
                                      gap: "0.5rem",
                                      flexWrap: "wrap",
                                    }}
                                  >
                                    {sentence.words.map((word) => (
                                      <span
                                        key={word.id}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handlers.deleteWord(
                                            currentPage.id,
                                            sentence.id,
                                            word.id,
                                            word.text
                                          );
                                        }}
                                        style={{
                                          padding: "0.2rem 0.5rem",
                                          backgroundColor:
                                            word.type === "normal"
                                              ? "#e9ecef"
                                              : word.type === "character"
                                              ? "#ffebee"
                                              : word.type === "object"
                                              ? "#e3f2fd"
                                              : word.type === "emotion"
                                              ? "#f3e5f5"
                                              : word.type === "action"
                                              ? "#fff3e0"
                                              : "#e9ecef",
                                          borderRadius: "12px",
                                          fontSize: "0.8rem",
                                          border: "1px solid #ddd",
                                          cursor: "pointer",
                                          transition: "all 0.2s ease",
                                          position: "relative",
                                        }}
                                        title={`"${word.text}" 클릭하여 삭제`}
                                      >
                                        {word.text}
                                        {word.type !== "normal" && (
                                          <span
                                            style={{
                                              marginLeft: "0.2rem",
                                              fontSize: "0.7rem",
                                            }}
                                          >
                                            {word.type === "character"
                                              ? "👤"
                                              : word.type === "object"
                                              ? "📦"
                                              : word.type === "emotion"
                                              ? "😊"
                                              : word.type === "action"
                                              ? "🏃"
                                              : ""}
                                          </span>
                                        )}
                                      </span>
                                    ))}
                                  </div>
                                ) : (
                                  <span
                                    style={{
                                      color: "#999",
                                      fontSize: "0.8rem",
                                      fontStyle: "italic",
                                    }}
                                  >
                                    단어를 추가해보세요
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* 문장이 없을 때 안내 */}
                      {currentPage.sentences.length === 0 && (
                        <div
                          style={{
                            textAlign: "center",
                            padding: "2rem",
                            color: "#666",
                            backgroundColor: "rgba(248, 249, 250, 0.5)",
                            borderRadius: "8px",
                            border: "2px solid #ddd",
                          }}
                        >
                          <p style={{ margin: "0", fontSize: "1.1rem" }}>
                            📝 아직 작성된 문장이 없습니다
                          </p>
                          <p
                            style={{
                              margin: "0.5rem 0 0 0",
                              fontSize: "0.9rem",
                            }}
                          >
                            아래 "문장 추가" 버튼을 클릭해보세요!
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </ScrollFadeContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CreateScenarioLayout>
  );
};

export default CreateScenarioPage;
