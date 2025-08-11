// src/pages/my/MyFeedsPage.tsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import CommunityLayout from "../../components/layouts/CommunityLayout";
import BackgroundLayout from "../../components/layouts/core-layouts/BackgroundLayout";
import BasicBackground from "../../assets/backgrounds/ui/BasicBackground.png";
import { Label } from "../../components/atoms/Typography";
import BtnPreviousIcon from "../../assets/icons/Btn_Previous.svg";
import BtnNextIcon from "../../assets/icons/Btn_Next.svg";
import FeedCard from "../../components/atoms/FeedCard";
import "../../styles/Paginate.css";
import ReactPaginate from "react-paginate";
import styles from "../../styles/FeedsPage.module.css";

// 이미지 import
import chosunNight from "../../assets/backgrounds/stories/chosun_night.png";
import kindergardenNoon from "../../assets/backgrounds/stories/kindergarden_noon.png";
import lakeNight from "../../assets/backgrounds/stories/lake_night.png";
import libraryNightDark from "../../assets/backgrounds/stories/library_night_dark.png";

// 더미 데이터
const images = [chosunNight, kindergardenNoon, lakeNight, libraryNightDark];
const authors = ["허재은", "공윤서", "오혜윤", "최원민"];
const dummyCards = Array.from({ length: 20 }, (_, idx) => ({
  bookId: idx + 1,
  imageUrl: images[idx % images.length],
  title: `내 책 ${idx + 1}`,
  date: "2025년 7월 24일",
  author: authors[idx % authors.length],
}));

const PAGE_SIZE = 4;
const topics = ["일상", "자연", "판타지", "과학·기술", "모험"];

const MyFeedsPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [topicFilterOpen, setTopicFilterOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const filteredCards = selectedTopic
    ? dummyCards.filter((_, idx) => idx % topics.length === topics.indexOf(selectedTopic))
    : dummyCards;

  const PAGE_COUNT = Math.ceil(filteredCards.length / PAGE_SIZE);

  const handlePageClick = (event: { selected: number }) => setCurrentPage(event.selected);
  const goToPrev = () => setCurrentPage((prev) => Math.max(prev - 1, 0));
  const goToNext = () => setCurrentPage((prev) => Math.min(prev + 1, PAGE_COUNT - 1));

  const currentCards = filteredCards.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE
  );

  return (
    <BackgroundLayout backgroundImage={BasicBackground} overlay overlayOpacity={0.2}>
      <div className={styles.FeedsPageContainer}>
        <CommunityLayout
          pageTitle={<Label>내 그림책 방</Label>}
          leftSidebar={
            <button
              onClick={goToPrev}
              disabled={currentPage === 0}
              aria-label="이전 페이지"
              style={{
                background: "none",
                border: "none",
                padding: 0,
                cursor: currentPage === 0 ? "default" : "pointer",
                opacity: currentPage === 0 ? 0.3 : 1,
              }}
            >
              <img src={BtnPreviousIcon} alt="이전" style={{ width: 80, height: 80 }} />
            </button>
          }
          rightSidebar={
            <button
              onClick={goToNext}
              disabled={currentPage === PAGE_COUNT - 1}
              aria-label="다음 페이지"
              style={{
                background: "none",
                border: "none",
                padding: 0,
                cursor: currentPage === PAGE_COUNT - 1 ? "default" : "pointer",
                opacity: currentPage === PAGE_COUNT - 1 ? 0.3 : 1,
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
              pageCount={PAGE_COUNT}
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
              forcePage={currentPage}
              renderOnZeroPageCount={null}
            />,
          ]}
        >
          {/* 상단: 주제별 토글 */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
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
                <svg width="27" height="19" viewBox="0 0 27 19" style={{ marginLeft: 8 }}>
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
                      className={`${styles.topicOption} ${selectedTopic === topic ? styles.selected : ""}`}
                    >
                      {topic}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 카드 그리드 (상세로 이동 링크 래핑) */}
          <div className={styles.grid}>
            {currentCards.map((card) => (
              <Link
                key={card.bookId}
                to={`/book/${card.bookId}?from=myfeeds`}
                state={{ from: "myfeeds" }}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <FeedCard
                  imageUrl={card.imageUrl}
                  title={card.title}
                  date={card.date}
                  author={card.author}
                  width={426}
                  height={284}
                />
              </Link>
            ))}
          </div>
        </CommunityLayout>
      </div>
    </BackgroundLayout>
  );
};

export default MyFeedsPage;
