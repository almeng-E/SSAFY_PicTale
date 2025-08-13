// src/pages/community/FeedsPage.tsx
import React, { useState, useEffect } from "react";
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

const topics = [
  { id: 1, label: "일상" },
  { id: 2, label: "자연" },
  { id: 3, label: "판타지" },
  { id: 4, label: "과학·기술" },
  { id: 5, label: "모험" },
];

const sortTabs = [
  { value: "following", label: "친구책" },
  { value: "popular", label: "인기순" },
  { value: "latest", label: "최신순" },
];

const PAGE_SIZE = 4;

interface TaleItem {
  tale_id: number;
  tale_title: string;
  tale_cover: string;
  publish: boolean;
  tale_summary: string;
  tale_date: string;
  subject_name: string;
  nickname: string;
}

const FeedsPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);
  const [sortTab, setSortTab] = useState("following");
  const [topicFilterOpen, setTopicFilterOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);
  const [cards, setCards] = useState<TaleItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    params.append("sort", sortTab);
    params.append("page", String(currentPage + 1));
    params.append("size", String(PAGE_SIZE));
    if (selectedTopic) params.append("subject_id", String(selectedTopic));
    fetch(`/api/v1/tales?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error("데이터 로드 실패");
        return res.json();
      })
      .then((data) => {
        setCards(data.tales || []);
        if (data.totalPages) setPageCount(data.totalPages);
        else
          setPageCount(
            Math.ceil(
              (data.totalCount || (data.tales?.length ?? 0)) / PAGE_SIZE
            )
          );
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
    // eslint-disable-next-line
  }, [sortTab, selectedTopic, currentPage]);

  const handlePageClick = (event: { selected: number }) =>
    setCurrentPage(event.selected);
  const goToPrev = () => setCurrentPage((prev) => Math.max(prev - 1, 0));
  const goToNext = () =>
    setCurrentPage((prev) => Math.min(prev + 1, pageCount - 1));

  return (
    <BackgroundLayout backgroundImage={BasicBackground}>
      <CommunityLayout
        pageTitle={<Label>이야기 놀이터</Label>}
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
            <img
              src={BtnPreviousIcon}
              alt="이전"
              style={{ width: 80, height: 80 }}
            />
          </button>
        }
        rightSidebar={
          <button
            onClick={goToNext}
            disabled={currentPage === pageCount - 1}
            aria-label="다음 페이지"
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: currentPage === pageCount - 1 ? "default" : "pointer",
              opacity: currentPage === pageCount - 1 ? 0.3 : 1,
            }}
          >
            <img
              src={BtnNextIcon}
              alt="다음"
              style={{ width: 80, height: 80 }}
            />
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
            forcePage={currentPage}
            renderOnZeroPageCount={null}
          />,
        ]}
      >
        {/* 상단 탭 + 필터 */}
        <div className={styles.topBar}>
          <div className={styles.tabs}>
            {sortTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => {
                  setSortTab(tab.value);
                  setCurrentPage(0);
                }}
                className={`${styles.tabBtn} ${
                  sortTab === tab.value ? styles.selected : ""
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ position: "relative" }}>
            <button
              onClick={() => setTopicFilterOpen((o) => !o)}
              className={styles.topicToggleBtn}
            >
              <span className={styles.topicLabel}>
                {selectedTopic
                  ? topics.find((t) => t.id === selectedTopic)?.label
                  : "전체"}
              </span>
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
                    setCurrentPage(0);
                  }}
                  className={`${styles.topicOption} ${
                    !selectedTopic ? styles.selected : ""
                  }`}
                >
                  전체
                </div>
                {topics.map((topic) => (
                  <div
                    key={topic.id}
                    onClick={() => {
                      setSelectedTopic(topic.id);
                      setTopicFilterOpen(false);
                      setCurrentPage(0);
                    }}
                    className={`${styles.topicOption} ${
                      selectedTopic === topic.id ? styles.selected : ""
                    }`}
                  >
                    {topic.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 카드 그리드 (상세로 이동 링크 래핑) */}
        {loading ? (
          <div style={{ textAlign: "center", marginTop: 40 }}>로딩 중...</div>
        ) : error ? (
          <div style={{ color: "red", textAlign: "center" }}>{error}</div>
        ) : (
          <div className={styles.grid}>
            {cards.length === 0 ? (
              <div style={{ textAlign: "center", width: "100%" }}>
                피드가 없습니다.
              </div>
            ) : (
              cards.map((card) => (
                <Link
                  key={card.tale_id}
                  to={`/book/${card.tale_id}?from=community`}
                  state={{ from: "community" }}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <FeedCard
                    imageUrl={card.tale_cover}
                    title={card.tale_title}
                    date={card.tale_date}
                    author={card.nickname}
                    width={426}
                    height={284}
                  />
                </Link>
              ))
            )}
          </div>
        )}
      </CommunityLayout>
    </BackgroundLayout>
  );
};

export default FeedsPage;
