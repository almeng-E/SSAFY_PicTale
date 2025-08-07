import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "../../styles/MyRoomPage.module.css";

// 아이콘 import
import MyRoomBackground from "../../assets/backgrounds/ui/MyRoomBackGraound.png";
import BtnLogout from "../../assets/icons/Btn_Logout.svg";
import BtnNotifications from "../../assets/icons/Btn_Notifications.svg";
import BtnMyProfileMenu from "../../assets/icons/Btn_MyProfileMenu.svg";
import BtnDrawingMenu from "../../assets/icons/Btn_DrawingMenu.svg";
import BtnBookmarkMenu from "../../assets/icons/Btn_BookmarkMenu.svg";
import BtnMineMenu from "../../assets/icons/Btn_MineMenu.svg";
import BtnScenarioMenu from "../../assets/icons/Btn_ScenarioMenu.svg";
import BtnFeedMenu from "../../assets/icons/Btn_FeedMenu.svg";

// 모달 import
import ConfirmLogoutModal from "../../components/modals/ConfirmLogoutModal";
import DoneLogoutModal from "../../components/modals/DoneLogoutModal";

// --- 새로 추가: 소식함 NewsModal --- //
const NewsModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  newsItems: { id: number; title: string; date: string }[];
}> = ({ isOpen, onClose, newsItems }) => {
  if (!isOpen) return null;
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h2 className={styles.modalTitle}>소식함</h2>
        <ul className={styles.newsList}>
          {newsItems.length === 0
            ? <li className={styles.noNews}>새 소식이 없습니다.</li>
            : newsItems.map(item => (
                <li key={item.id} className={styles.newsItem}>
                  <div className={styles.newsTitle}>{item.title}</div>
                  <div className={styles.newsDate}>{item.date}</div>
                </li>
              ))
          }
        </ul>
        <button className={styles.closeButton} onClick={onClose}>닫기</button>
      </div>
    </div>
  );
};
// ---------------------------------- //

const nickname = "홍길동"; // 나중에 백엔드 연동

const MyRoomPage: React.FC = () => {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [doneModalOpen, setDoneModalOpen] = useState(false);

  // 소식함(알림) 모달 관련 상태
  const [newsModalOpen, setNewsModalOpen] = useState(false);
  const [newsItems] = useState([
    { id: 1, title: "그림책 생성이 완료되었습니다!", date: "2025.08.10" },
    { id: 2, title: "새 친구 요청이 도착했어요", date: "2025.08.09" },
    // ... 더미 데이터 추가 가능
  ]);

  // 로그아웃 동작 (네! 누르면 실행)
  const handleLogout = () => {
    setModalOpen(false);
    setTimeout(() => setDoneModalOpen(true), 100); // 모달 전환 부드럽게
    // 실제 로그아웃은 여기에 추가
    // 예: navigate("/login");
  };

  // OK! 누르면 done 모달 닫기
  const handleDoneClose = () => {
    setDoneModalOpen(false);
    // 추가 동작(페이지 이동 등) 넣고 싶으면 여기에
  };

  // 알림(벨) 클릭 시 소식함 모달 오픈
  const handleNotifyClick = () => setNewsModalOpen(true);

  return (
    <div
      className="my-room-page"
      style={{ padding: "2rem", textAlign: "center" }}
    >
      <h1>내 방</h1>
      <h2>아직 레이아웃 미정!!!</h2>
      <h3>링크도 하드코딩된상태</h3>

      <div
        style={{
          display: "grid",
          gap: "1rem",
          maxWidth: "600px",
          margin: "2rem auto",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        }}
      >
        {/* 1. 단어 그리기 */}
        <Link
          to="/draw/select"
          style={{
            padding: "1.5rem",
            backgroundColor: "#4CAF50",
            color: "white",
            textDecoration: "none",
            borderRadius: "12px",
            transition: "transform 0.2s, box-shadow 0.2s",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
          }}
        >
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🎨</div>
          <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            단어 그리기
          </div>
          <div style={{ fontSize: "0.9rem", opacity: 0.9 }}>
            재미있는 단어를 그려보세요
          </div>
        </Link>

        {/* 2. 그림책 만들기 */}
        <Link
          to="/story/select/subject"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textDecoration: "none",
            position: "relative",
            width: 208,
            height: 190.54,
          }}
        >
          <img
            src={BtnMyProfileMenu}
            alt="내 정보"
            className={styles.profileBadgeImg}
          />
          <span className={styles.profileBadgeText}>
            {nickname}방
          </span>
        </Link>
      </div>

      {/* 메뉴 SVG 5종 */}
      <div className={styles.menuBar}>
        <Link to="/draw" title="단어 그리기">
          <img src={BtnDrawingMenu} alt="단어 그리기" />
        </Link>
        <Link to="/my/bookmarks" title="책갈피">
          <img src={BtnBookmarkMenu} alt="책갈피" />
        </Link>
        <Link to="/my/feeds" title="내 그림책방">
          <img src={BtnMineMenu} alt="내 그림책방" />
        </Link>
        <Link to="/story/select/subject" title="시나리오">
          <img src={BtnScenarioMenu} alt="시나리오" />
        </Link>
        <Link to="/community/feeds" title="이야기 놀이터">
          <img src={BtnFeedMenu} alt="이야기 놀이터" />
        </Link>
      </div>

      {/* 로그아웃(나가기) 모달 */}
      <ConfirmLogoutModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleLogout}
      />
      {/* 로그아웃 완료 모달 */}
      <DoneLogoutModal
        isOpen={doneModalOpen}
        onClose={handleDoneClose}
      />
      {/* 소식함(알림) 모달 */}
      <NewsModal
        isOpen={newsModalOpen}
        onClose={() => setNewsModalOpen(false)}
        newsItems={newsItems}
      />
    </div>
  );
};

export default MyRoomPage;
