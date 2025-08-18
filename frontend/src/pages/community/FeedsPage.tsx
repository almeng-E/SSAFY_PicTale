import React, { useState } from "react";
import { Link } from "react-router-dom";
import FeedsLayout from "../../components/layouts/FeedsLayout";
import FeedCard from "../../components/atoms/FeedCard";
import "../../styles/Paginate.css";
import ReactPaginate from "react-paginate";
import styles from "../../styles/FeedsPage.module.css";
// import TabMenu from "../../components/atoms/TabMenu";
import { FeedsProvider, useFeedsContext } from "../../contexts/FeedsContext";
import BtnPreviousIcon from "../../assets/icons/Btn_Previous.svg";
import BtnNextIcon from "../../assets/icons/Btn_Next.svg";
// import { Label } from "../../components/atoms/Typography";

function FeedsInner() {
  const {
    tales,
    totalPages,
    setPage,
    selectedTopic,
    setSelectedTopic,
    setSubjectId,
    setSort,
  } = useFeedsContext();
  // if (loading) return <div className={styles.FeedsPageContainer}>로딩 중...</div>;
  // if (error)
  //   return (
  //     <div className={styles.FeedsPageContainer}>
  //       <div>에러: {error.message}</div>
  //       <button onClick={refetch}>다시시도</button>
  //     </div>
  //   );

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
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
      setPage(currentPage + 2);
    }
  };

  const handleSetSelectedTopic = (topic: number | null) => {
    setSelectedTopic(topic ?? 0);
  };
  const handleSetSort = (s?: string) => {
    if (
      s === undefined ||
      s === "popular" ||
      s === "latest" ||
      s === "following"
    ) {
      setSort(s);
    }
  };

  return (
    <FeedsLayout
      pageTitle="이야기 놀이터"
      leftSidebar={
        currentPage > 0 ? (
          <button
            onClick={goToPrev}
            aria-label="이전 페이지"
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
            }}
          >
            <img
              src={BtnPreviousIcon}
              alt="이전"
              style={{ width: "48px", height: "48px" }}
            />
          </button>
        ) : null
      }
      rightSidebar={
        currentPage < PAGE_COUNT - 1 ? (
          <button
            onClick={goToNext}
            aria-label="다음 페이지"
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
            }}
          >
            <img
              src={BtnNextIcon}
              alt="다음"
              style={{ width: "48px", height: "48px" }}
            />
          </button>
        ) : null
      }
      footerItems={[
        <ReactPaginate
          key="pagination"
          previousLabel={""}
          nextLabel={""}
          breakLabel={""}
          pageCount={totalPages}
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
      setSelectedTopic={handleSetSelectedTopic}
      setSubjectId={setSubjectId}
      setSort={handleSetSort}
    >
      <div className={styles.FeedsPageContainer}>
        <div className={styles.grid}>
          {tales.map((tale) => (
            <Link
              key={tale.taleId}
              to={`/book/${tale.taleId}`}
              state={{ from: "feeds" }}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <FeedCard
                imageUrl={tale.taleCover ?? ""}
                title={tale.taleTitle}
                date={tale.taleDate}
                author={tale.nickname}
                bookId={tale.taleId}
              />
            </Link>
          ))}
        </div>
      </div>
    </FeedsLayout>
  );
}

const FeedsPage: React.FC = () => {
  return (
    <FeedsProvider>
      <FeedsInner />
    </FeedsProvider>
  );
};

export default FeedsPage;
