import React, { useState } from "react";
import { Link } from "react-router-dom";
import MyFeedsLayout from "../../components/layouts/MyFeedsLayout";
import { Label } from "../../components/atoms/Typography";
import BtnPreviousIcon from "../../assets/icons/Btn_Previous.svg";
import BtnNextIcon from "../../assets/icons/Btn_Next.svg";
import FeedCard from "../../components/atoms/FeedCard";
import "../../styles/Paginate.css";
import ReactPaginate from "react-paginate";
import styles from "../../styles/FeedsPage.module.css";
import NavArrowButton from "../../components/atoms/NavArrowButton";

import {
  MyFeedsProvider,
  useMyFeedsContext,
} from "../../contexts/MyFeedsContext";

// const topics = [
//   { id: 1, label: "일상" },
//   { id: 2, label: "자연" },
//   { id: 3, label: "판타지" },
//   { id: 4, label: "과학·기술" },
//   { id: 5, label: "모험" },
// ];

// const sortTabs = [
//   { value: "following", label: "친구책" },
//   { value: "popular", label: "인기순" },
//   { value: "latest", label: "최신순" },
// ];

function MyFeedsInner() {
  const {
    tales,
    totalElements,
    totalPages,
    page, // 1-based
    size,
    loading,
    error,
    setPage,
    refetch,
  } = useMyFeedsContext();

  const [currentPage, setCurrentPage] = useState(0);
  const [topicFilterOpen, setTopicFilterOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const PAGE_COUNT = totalPages; // response로 받아서 제공

  const handlePageClick = (selectedItem: { selected: number }) => {
    setPage(selectedItem.selected + 1);
    setCurrentPage(selectedItem.selected);
  };
  const goToPrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      setPage(currentPage);
    }
  };
  const goToNext = () => {
    if (currentPage < PAGE_COUNT - 1) {
      setCurrentPage(currentPage + 1);
      setPage(currentPage + 2);
    }
  };

  // if (loading) return <div className={styles.FeedsPageContainer}>로딩 중...</div>;
  // if (error)
  //   return (
  //     <div className={styles.FeedsPageContainer}>
  //       <div>에러: {error.message}</div>
  //       <button onClick={refetch}>다시시도</button>
  //     </div>
  //   );

  // 좌측 사이드바 컨텐츠
  const leftSidebarContent =(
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
        variant="prev"
        disabled={currentPage === 0}
        onClick={goToPrev}
        aria-label="이전 페이지"
      />
    </div>
  )

  // 우측 사이드바 컨텐츠
  const rightSidebarContent =(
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
        disabled={currentPage === PAGE_COUNT - 1}
        onClick={goToNext}
        aria-label="다음 페이지"
      />
    </div>
  )  

  return (
    <MyFeedsLayout
      pageTitle={<Label>내 그림책 방</Label>}
      leftSidebar={leftSidebarContent}
      rightSidebar={rightSidebarContent}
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
      <div className={styles.FeedsPageContainer}>
        <div className={styles.grid}>
          {tales.map((tale) => (
            <Link
              key={tale.taleId}
              to={`/book/${tale.taleId}`}
              state={{ from: "myfeeds" }}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <FeedCard
                imageUrl={tale.taleCover ?? ""}
                title={tale.taleTitle}
                date={tale.taleDate}
                author={tale.nickname}
                width={426}
                height={284}
              />
            </Link>
          ))}
        </div>
      </div>
    </MyFeedsLayout>
  );
}

const MyFeedsPage: React.FC = () => {
  return (
    <MyFeedsProvider>
      <MyFeedsInner />
    </MyFeedsProvider>
  );
};

export default MyFeedsPage;
