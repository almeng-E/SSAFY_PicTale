import React, { useState } from "react";
import { Link } from "react-router-dom";
import FeedsLayout from "../../components/layouts/FeedsLayout";
import FeedCard from "../../components/atoms/FeedCard";
import "../../styles/Paginate.css";
import ReactPaginate from "react-paginate";
import styles from "../../styles/FeedsPage.module.css";
import TabMenu from "../../components/atoms/TabMenu";
import { FeedsProvider, useFeedsContext} from "../../contexts/FeedsContext";
import BtnPreviousIcon from "../../assets/icons/Btn_Previous.svg";
import BtnNextIcon from "../../assets/icons/Btn_Next.svg";
import { Label } from "../../components/atoms/Typography";


function FeedsInner() {
  const {
    tales,
    totalElements,
    totalPages,
    page,   // 1-based
    size,
    loading,
    error,
    setPage,
    refetch,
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
  
  console.log(totalPages, "totalPages");
  const [currentPage, setCurrentPage] = useState(0);
  const PAGE_COUNT =totalPages; // response로 받아서 제공
console.log("PAGE_COUNT", PAGE_COUNT, "totalPages", totalPages);
  console.log("API 요청 파라미터", { page, size, selectedTopic, sort: "latest" });
  console.log(totalElements)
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

  return (
    <FeedsLayout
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
      setSelectedTopic={setSelectedTopic}
      setSubjectId={setSubjectId}
      setSort={setSort}
    >
      <div className={styles.FeedsPageContainer}>
        <div className={styles.grid}>
          {tales.map((tale) => (
            <Link
              key={tale.taleId}
              to={`/book/${tale.taleId}?from=feeds`}
              state={{ from: "feeds" }}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <FeedCard
                imageUrl={tale.taleCover ?? ""}
                title={tale.taleTitle}
                date={tale.taleDate}
                author={tale.nickname}
                width={426}
                height={284}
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