import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import MyFeedsLayout from "../../components/layouts/MyFeedsLayout";
import BtnPreviousIcon from "../../assets/icons/Btn_Previous.svg";
import BtnNextIcon from "../../assets/icons/Btn_Next.svg";
import FeedCard from "../../components/atoms/FeedCard";
import "../../styles/Paginate.css";
import ReactPaginate from "react-paginate";
import styles from "../../styles/FeedsPage.module.css";
import { fetchUserTalesByNickname } from "../../services/userFeeds.service";
import type { TaleResponseDto } from "../../services/myFeed.service";

const UserFeedsPage: React.FC = () => {
  const { nickname = "" } = useParams<{ nickname: string }>();

  const [tales, setTales] = useState<TaleResponseDto[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0); // 0-based for UI
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);
  const [subjectId, setSubjectId] = useState<number | undefined>(undefined);
  const [sort, setSort] = useState<
    "popular" | "latest" | "following" | undefined
  >(undefined);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const res = await fetchUserTalesByNickname(nickname, {
        sort,
        subject_id: subjectId,
        page: currentPage + 1, // backend 1-based
      });
      if (!mounted) return;
      setTales(res.data.content);
      setTotalPages(res.data.totalPages);
    })();
    return () => {
      mounted = false;
    };
  }, [nickname, sort, subjectId, currentPage]);

  const PAGE_COUNT = totalPages;

  const handlePageClick = (selectedItem: { selected: number }) => {
    setCurrentPage(selectedItem.selected);
  };
  const goToPrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };
  const goToNext = () => {
    if (currentPage < PAGE_COUNT - 1) {
      setCurrentPage(currentPage + 1);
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
      setSort(s as typeof sort);
    }
  };

  return (
    <MyFeedsLayout
      pageTitle={`${nickname}의 그림책 방`}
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
              state={{ from: "userfeeds" }}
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
    </MyFeedsLayout>
  );
};

export default UserFeedsPage;
