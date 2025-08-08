import React, { useState, useEffect } from "react";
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

// 주제 id/label 매핑 (API 쿼리 참고)
const topics = [
  { id: 1, label: "일상" },
  { id: 2, label: "자연" },
  { id: 3, label: "판타지" },
  { id: 4, label: "과학·기술" },
  { id: 5, label: "모험" }
];

// 정렬 옵션
const sortTabs = [
  { value: "following", label: "친구책" },
  { value: "popular", label: "인기순" },
  { value: "latest", label: "최신순" }
];

const PAGE_SIZE = 4;

interface TaleItem {
  tale_id: number;
  tale_title: string;
  tale_cover: string; // 이미지 url
  publish: boolean;
  tale_summary: string;
  tale_date: string;
  subject_name: string;
  nickname: string;
}

const FeedsPage: React.FC = () => {
  // 페이지 관련 상태
  const [currentPage, setCurrentPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  // 정렬탭/주제 필터
  const [sortTab, setSortTab] = useState("following"); // "친구책" 디폴트
  const [topicFilterOpen, setTopicFilterOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);

  // 데이터 상태
  const [cards, setCards] = useState<TaleItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 데이터 패칭
  useEffect(() => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    params.append("sort", sortTab);
    params.append("page", String(currentPage + 1)); // API는 page=1부터 시작
    params.append("size", String(PAGE_SIZE));
    if (selectedTopic) params.append("subject_id", String(selectedTopic));
    // 실제 API 주소에 맞게 변경!
    fetch(`/api/v1/tales?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error("데이터 로드 실패");
        return res.json();
      })
      .then((data) => {
        // 전체 목록: { tales: [ ... ] }, 또는 { tales: [], totalPages: n } 등 구조에 맞게 수정
        setCards(data.tales || []);
        // pageCount 계산 (백엔드가 totalPages, totalCount 등 같이 주면 반영)
        if (data.totalPages) setPageCount(data.totalPages);
        else setPageCount(Math.ceil((data.totalCount || cards.length) / PAGE_SIZE));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
    // eslint-disable-next-line
  }, [sortTab, selectedTopic, currentPage]);

  // 페이지 이동
  const handlePageClick = (event: { selected: number }) => setCurrentPage(event.selected);
  const goToPrev = () => setCurrentPage((prev) => Math.max(prev - 1, 0));
  const goToNext = () => setCurrentPage((prev) => Math.min(prev + 1, pageCount - 1));

  return (
    <BackgroundLayout backgroundImage={BasicBackground} overlay overlayOpacity={0.2}>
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
            <img src={BtnPreviousIcon} alt="이전" style={{ width: 80, height: 80 }} />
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
            forcePage={currentPage}
            renderOnZeroPageCount={null}
          />,
        ]}
      >
        {/* 상단 탭+필터 */}
        <div className={styles.topBar}>
          {/* 정렬탭 */}
          <div className={styles.tabs}>
            {sortTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => {
                  setSortTab(tab.value);
                  setCurrentPage(0);
                }}
                className={`${styles.tabBtn} ${sortTab === tab.value ? styles.selected : ""}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {/* 전체(주제별) 토글 */}
          <div style={{ position: "relative" }}>
            <button
              onClick={() => setTopicFilterOpen((o) => !o)}
              className={styles.topicToggleBtn}
            >
              <span className={styles.topicLabel}>
                {selectedTopic ? topics.find((t) => t.id === selectedTopic)?.label : "전체"}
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
                  className={`${styles.topicOption} ${!selectedTopic ? styles.selected : ""}`}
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
                    className={`${styles.topicOption} ${selectedTopic === topic.id ? styles.selected : ""}`}
                  >
                    {topic.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 카드 그리드 */}
        {loading ? (
          <div style={{ textAlign: "center", marginTop: 40 }}>로딩 중...</div>
        ) : error ? (
          <div style={{ color: "red", textAlign: "center" }}>{error}</div>
        ) : (
          <div className={styles.grid}>
            {cards.length === 0 ? (
              <div style={{ textAlign: "center", width: "100%" }}>피드가 없습니다.</div>
            ) : (
              cards.map((card) => (
                <FeedCard
                  key={card.tale_id}
                  imageUrl={card.tale_cover}
                  title={card.tale_title}
                  date={card.tale_date}
                  author={card.nickname}
                  width={426}
                  height={284}
                />
              ))
            )}
          </div>
        )}
      </CommunityLayout>
    </BackgroundLayout>
  );
};

export default FeedsPage;
