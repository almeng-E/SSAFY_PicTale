import React from "react";
import CreateScenarioLayout from "../../../components/layouts/StoryCreateScenarioLayout";
import NavArrowButton from "../../../components/atoms/NavArrowButton";
import { useCreateScenario } from "../../../hooks/useCreateScenario";
import CreateBookBgUrl from "../../../assets/backgrounds/ui/CreateBookBg.svg?url";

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
    handlers,
    debugInfo,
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
  const leftSidebarContent = (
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
  );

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
        to="#"
        onClick={handlers.nextPage}
        disabled={!canGoNext}
      />
    </div>
  );

  return (
    <CreateScenarioLayout
      leftSidebar={leftSidebarContent}
      rightSidebar={rightSidebarContent}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* 중앙 컬럼: 헤더 + 메인 콘텐츠 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            height: "100%",
            gap: "1rem",
          }}
        >
          {/* 헤더: 책 정보 */}
          <div
            style={{
              textAlign: "center",
              color: "#666",
              padding: "0.5rem 1rem",
            }}
          >
            <h3>
              <strong>주제:</strong> {currentBook!.subject.label} |
              <strong> 배경:</strong> {currentBook!.background.place_name_kr} |
              <strong> 시간대:</strong> {currentBook!.timeline.text}
            </h3>
            <p>
              <strong>진행상황:</strong> {progress.totalPages}페이지 중{" "}
              {progress.completedPages}페이지 완성 (
              {progress.completedSentences}문장 작성됨)
            </p>
          </div>

          {/* 메인 콘텐츠 배경 래퍼 */}
          <div
            style={{
              position: "relative",
              width: "min(1200px, 95%, calc(85vh * 1.7))",
              aspectRatio: "1.7 / 1",
              maxHeight: "85vh",
            }}
          >
            {/* 배경 이미지 */}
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
                  overflowY: "auto",
                  WebkitOverflowScrolling: "touch",
                }}
              >
                <div
                  style={{
                    padding: "1.5rem",
                    maxWidth: "800px",
                    margin: "0 auto",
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
                      }}
                    >
                      {/* 페이지 제목과 정보 */}
                      <div
                        style={{ textAlign: "center", marginBottom: "1rem" }}
                      >
                        <h3 style={{ margin: "0 0 0.5rem 0" }}>
                          📄 {currentPage.pageNumber}페이지
                        </h3>
                        <p
                          style={{
                            margin: "0",
                            fontSize: "0.9rem",
                            color: "#666",
                          }}
                        >
                          <strong>문장 수:</strong>{" "}
                          {currentPage.sentences.length}개 |{" "}
                          <strong>전체:</strong> {currentBook!.pages.length}
                          페이지
                        </p>
                      </div>

                      {/* 문장 목록 */}
                      {currentPage.sentences.length > 0 && (
                        <div style={{ marginTop: "1rem" }}>
                          <h4>작성된 문장들:</h4>
                          <p
                            style={{
                              fontSize: "0.8rem",
                              color: "#666",
                              marginBottom: "1rem",
                            }}
                          >
                            💡 문장을 클릭하여 선택한 후 단어를 추가할 수
                            있습니다
                            <br />
                            🗑️ 추가된 단어를 클릭하면 삭제할 수 있습니다
                          </p>
                          {currentPage.sentences.map((sentence) => (
                            <div
                              key={sentence.id}
                              onClick={() =>
                                handlers.selectSentence(sentence.id)
                              }
                              style={{
                                padding: "0.8rem",
                                margin: "0.5rem 0",
                                backgroundColor: "white",
                                borderRadius: "4px",
                                border:
                                  selectedSentenceId === sentence.id
                                    ? "2px solid #9b59b6"
                                    : "1px solid #ddd",
                                cursor: "pointer",
                                transition: "all 0.2s ease",
                                boxShadow:
                                  selectedSentenceId === sentence.id
                                    ? "0 2px 8px rgba(155, 89, 182, 0.2)"
                                    : "none",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <div
                                  style={{
                                    position: "relative",
                                    width: "100%",
                                    height: "100%",
                                  }}
                                ></div>
                                <span
                                  style={{
                                    fontSize: "0.8rem",
                                    color: sentence.isComplete
                                      ? "green"
                                      : "orange",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {sentence.isComplete
                                    ? "✅ 완성"
                                    : "⏳ 작성중"}
                                </span>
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
                            backgroundColor: "white",
                            borderRadius: "8px",
                            border: "2px dashed #ddd",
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

                  {/* 버튼 그룹 1: 페이지/문장 관리 */}
                  <div
                    style={{
                      marginBottom: "2rem",
                      padding: "1.5rem",
                      border: "2px solid #007bff",
                      borderRadius: "8px",
                      backgroundColor: "#f0f8ff",
                    }}
                  >
                    <h3>📝 페이지 & 문장 관리</h3>
                    <div
                      style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
                    >
                      <button
                        onClick={handlers.addPage}
                        style={{
                          padding: "1rem 1.5rem",
                          fontSize: "1rem",
                          backgroundColor: "#007bff",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer",
                        }}
                      >
                        ➕ 새 페이지 추가
                      </button>

                      <button
                        onClick={handlers.addSentence}
                        disabled={!currentPage}
                        style={{
                          padding: "1rem 1.5rem",
                          fontSize: "1rem",
                          backgroundColor: currentPage ? "#28a745" : "#6c757d",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: currentPage ? "pointer" : "not-allowed",
                        }}
                      >
                        ✏️ 문장 추가
                      </button>
                    </div>
                  </div>

                  {/* 버튼 그룹 2: 단어 선택 */}
                  <div
                    style={{
                      marginBottom: "2rem",
                      padding: "1.5rem",
                      border: "2px solid #fd7e14",
                      borderRadius: "8px",
                      backgroundColor: "#fff8f0",
                    }}
                  >
                    <h3>🎭 단어 선택 (문장 완성용)</h3>
                    <p style={{ color: "#666", marginBottom: "1rem" }}>
                      {selectedSentenceId
                        ? "선택된 문장에 특별한 단어를 추가하세요"
                        : "먼저 위에서 문장을 선택한 후 단어를 추가하세요"}
                    </p>
                    {!selectedSentenceId && (
                      <div
                        style={{
                          padding: "0.8rem",
                          marginBottom: "1rem",
                          backgroundColor: "#fff3cd",
                          border: "1px solid #ffeaa7",
                          borderRadius: "6px",
                          fontSize: "0.9rem",
                        }}
                      >
                        ⚠️ 문장을 먼저 선택해주세요!
                      </div>
                    )}
                    <div
                      style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
                    >
                      <button
                        onClick={() => handlers.startWordSelection("character")}
                        disabled={!selectedSentenceId}
                        style={{
                          padding: "1rem 1.5rem",
                          fontSize: "1rem",
                          backgroundColor: selectedSentenceId
                            ? "#e74c3c"
                            : "#bdc3c7",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: selectedSentenceId
                            ? "pointer"
                            : "not-allowed",
                          opacity: selectedSentenceId ? 1 : 0.6,
                        }}
                      >
                        👤 등장인물 선택
                      </button>

                      <button
                        onClick={() => handlers.startWordSelection("object")}
                        disabled={!selectedSentenceId}
                        style={{
                          padding: "1rem 1.5rem",
                          fontSize: "1rem",
                          backgroundColor: selectedSentenceId
                            ? "#3498db"
                            : "#bdc3c7",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: selectedSentenceId
                            ? "pointer"
                            : "not-allowed",
                          opacity: selectedSentenceId ? 1 : 0.6,
                        }}
                      >
                        📦 사물 선택
                      </button>

                      <button
                        onClick={() => handlers.startWordSelection("emotion")}
                        disabled={!selectedSentenceId}
                        style={{
                          padding: "1rem 1.5rem",
                          fontSize: "1rem",
                          backgroundColor: selectedSentenceId
                            ? "#9b59b6"
                            : "#bdc3c7",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: selectedSentenceId
                            ? "pointer"
                            : "not-allowed",
                          opacity: selectedSentenceId ? 1 : 0.6,
                        }}
                      >
                        😊 감정 선택
                      </button>

                      <button
                        onClick={() => handlers.startWordSelection("action")}
                        disabled={!selectedSentenceId}
                        style={{
                          padding: "1rem 1.5rem",
                          fontSize: "1rem",
                          backgroundColor: selectedSentenceId
                            ? "#f39c12"
                            : "#bdc3c7",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: selectedSentenceId
                            ? "pointer"
                            : "not-allowed",
                          opacity: selectedSentenceId ? 1 : 0.6,
                        }}
                      >
                        🏃 행동 선택
                      </button>
                    </div>
                  </div>

                  {/* 버튼 그룹 3: 책 완성 */}
                  <div
                    style={{
                      padding: "1.5rem",
                      border: "2px solid #28a745",
                      borderRadius: "8px",
                      backgroundColor: "#f0fff4",
                      textAlign: "center",
                    }}
                  >
                    <h3>🎯 책 마무리</h3>
                    <button
                      onClick={handlers.completeBook}
                      style={{
                        padding: "1.5rem 3rem",
                        fontSize: "1.2rem",
                        backgroundColor: "#28a745",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      📚 책 완성하기
                    </button>
                  </div>

                  {/* 디버그 정보 */}
                  <div
                    style={{
                      marginTop: "2rem",
                      padding: "1rem",
                      backgroundColor: "#f8f9fa",
                      borderRadius: "4px",
                      fontSize: "0.9rem",
                      color: "#666",
                    }}
                  >
                    <h4>🔧 개발 정보</h4>
                    <p>
                      <strong>현재 책 ID:</strong> {debugInfo.currentBookId}
                    </p>
                    <p>
                      <strong>현재 페이지 ID:</strong>{" "}
                      {debugInfo.currentPageId || "없음"}
                    </p>
                    <p>
                      <strong>생성 중:</strong>{" "}
                      {debugInfo.isCreating ? "예" : "아니오"}
                    </p>
                    <p>
                      <strong>선택 대기 중:</strong>{" "}
                      {debugInfo.pendingWordSelection
                        ? `${debugInfo.pendingWordSelection.wordType} 선택 중`
                        : "없음"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CreateScenarioLayout>
  );
};

export default CreateScenarioPage;
