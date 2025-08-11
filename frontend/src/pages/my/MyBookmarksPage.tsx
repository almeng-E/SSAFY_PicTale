// src/pages/my/MyBookmarksPage.tsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import BackgroundLayout from "../../components/layouts/core-layouts/BackgroundLayout";
import CommunityLayout from "../../components/layouts/CommunityLayout";
import BasicBackground from "../../assets/backgrounds/ui/BasicBackground.png";

import { Label } from "../../components/atoms/Typography";
import FeedCard from "../../components/atoms/FeedCard";

import BtnPreviousIcon from "../../assets/icons/Btn_Previous.svg";
import BtnNextIcon from "../../assets/icons/Btn_Next.svg";

import ReactPaginate from "react-paginate";
import "../../styles/Paginate.css";
import styles from "../../styles/FeedsPage.module.css";

// ---- 더미 데이터 (예시) ------------------------------------------------------
import chosunNight from "../../assets/backgrounds/stories/chosun_night.png";
import kindergardenNoon from "../../assets/backgrounds/stories/kindergarden_noon.png";
import lakeNight from "../../assets/backgrounds/stories/lake_night.png";
import libraryNightDark from "../../assets/backgrounds/stories/library_night_dark.png";

const images = [chosunNight, kindergardenNoon, lakeNight, libraryNightDark];
const authors = ["허재은", "공윤서", "오혜윤", "최원민"];
const dummyCards = Array.from({ length: 20 }, (_, idx) => ({
  id: idx + 1,
  imageUrl: images[idx % images.length],
  title: "해적선을 타자",
  date: "2025년 7월 24일",
  author: authors[idx % authors.length],
}));

const PAGE_SIZE = 4;
const topics = ["일상", "자연", "판타지", "과학·기술", "모험"];
// -----------------------------------------------------------------------------

const MyBookmarksPage: React.FC = () => {
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(0);
  const [topicFilterOpen, setTopicFilterOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  // 주제 필터링 (예시로 인덱스 기반 패턴만 적용)
  const filteredCards = useMemo(() => {
    if (!selectedTopic) return dummyCards;
    const idx = topics.indexOf(selectedTopic);
    return dummyCards.filter((_, i) => i % topics.length === idx);
  }, [selectedTopic]);

  // 페이지 수는 필터 결과 기준
  const pageCount = Math.ceil(filteredCards.length / PAGE_SIZE);

  // 현재 페이지 카드
  const currentCards = useMemo(() => {
    const start = currentPage * PAGE_SIZE;
    return filteredCards.slice(start, start + PAGE_SIZE);
  }, [filteredCards, currentPage]);

  // 필터 바뀌면 첫 페이지로
  useEffect(() => {
    setCurrentPage(0);
  }, [selectedTopic]);

  const handlePageClick = (event: { selected: number }) => {
    setCurrentPage(event.selected);
  };

  const goToPrev = () => setCurrentPage((prev) => Math.max(prev - 1, 0));
  const goToNext = () => setCurrentPage((prev) => Math.min(prev + 1, Math.max(pageCount - 1, 0)));

  const prevDisabled = currentPage <= 0;
  const nextDisabled = currentPage >= Math.max(pageCount - 1, 0);

  return (
    <BackgroundLayout backgroundImage={BasicBackground} overlay overlayOpacity={0.2}>
      <div className={styles.FeedsPageContainer}>
        <CommunityLayout
          pageTitle={<Label>책갈피</Label>}
          leftSidebar={
            <button
              onClick={goToPrev}
              disabled={prevDisabled}
              aria-label="이전 페이지"
              style={{
                position: "relative",
                zIndex: 2,
                background: "none",
                border: "none",
                padding: 0,
                cursor: prevDisabled ? "default" : "pointer",
                opacity: prevDisabled ? 0.3 : 1,
              }}
            >
              <img src={BtnPreviousIcon} alt="이전" style={{ width: 80, height: 80 }} />
            </button>
          }
          rightSidebar={
            <button
              onClick={goToNext}
              disabled={nextDisabled}
              aria-label="다음 페이지"
              style={{
                position: "relative",
                zIndex: 2,
                background: "none",
                border: "none",
                padding: 0,
                cursor: nextDisabled ? "default" : "pointer",
                opacity: nextDisabled ? 0.3 : 1,
              }}
            >
              <img src={BtnNextIcon} alt="다음" style={{ width: 80, height: 80 }} />
            </button>
          }
          footerItems={[
            <ReactPaginate
              key="pagination"
              previousLabel={""}
              nextLabel={""}
              breakLabel={""}
              pageCount={pageCount}
              marginPagesDisplayed={1}
              pageRangeDisplayed={5}
              onPageChange={handlePageClick}
              containerClassName="pagination"
              pageClassName="page"
              activeClassName="active"
              previousClassName="previous"
              nextClassName="next"
              breakClassName="break"
              disabledClassName="disabled"
              forcePage={Math.min(currentPage, Math.max(pageCount - 1, 0))}
              renderOnZeroPageCount={null}
            />,
          ]}
        >
          {/* 상단: 주제 필터 */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              width: "100%",
              marginBottom: 32,
            }}
          >
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setTopicFilterOpen((o) => !o)}
                className={styles.topicToggleBtn}
              >
                <span className={styles.topicLabel}>{selectedTopic ?? "전체"}</span>
                <svg
                  width="27"
                  height="19"
                  viewBox="0 0 27 19"
                  style={{ marginLeft: 8, transform: "rotate(90deg)" }}
                >
                  <polygon points="0,0 27,0 13.5,19" fill="rgba(0,0,0,0.5)" />
                </svg>
              </button>

              {topicFilterOpen && (
                <div className={styles.topicDropdown}>
                  <div
                    onClick={() => {
                      setSelectedTopic(null);
                      setTopicFilterOpen(false);
                    }}
                    className={`${styles.topicOption} ${!selectedTopic ? styles.selected : ""}`}
                  >
                    전체
                  </div>
                  {topics.map((topic) => (
                    <div
                      key={topic}
                      onClick={() => {
                        setSelectedTopic(topic);
                        setTopicFilterOpen(false);
                      }}
                      className={`${styles.topicOption} ${
                        selectedTopic === topic ? styles.selected : ""
                      }`}
                    >
                      {topic}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 카드 그리드 */}
          <div className={styles.grid}>
            {currentCards.map((card) => (
              <FeedCard
                key={card.id}
                imageUrl={card.imageUrl}
                title={card.title}
                date={card.date}
                author={card.author}
                width={426}
                height={284}
                onClick={() => navigate(`/book/${card.id}`, { state: { from: "bookmarks" } })}
              />
            ))}
          </div>
        </CommunityLayout>
      </div>
    </BackgroundLayout>
  );
};

export default MyBookmarksPage;
