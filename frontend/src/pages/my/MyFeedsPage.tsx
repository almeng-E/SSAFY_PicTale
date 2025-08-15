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
    selectedTopic,
    setSelectedTopic,
    setSubjectId, // 추가!
    setSort
  } = useMyFeedsContext();

  const [currentPage, setCurrentPage] = useState(0);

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

  return (
    <MyFeedsLayout
      pageTitle={<Label> 내 그림책 방 </Label>}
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
            style={{ width: "48px", height: "48px" }}
          />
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
          <img
            src={BtnNextIcon}
            alt="다음"
            style={{ width: "48px", height: "48px" }}
          />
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
      selectedTopic={selectedTopic}
      setSelectedTopic={setSelectedTopic}
      setSubjectId={setSubjectId}
      setSort={setSort}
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
