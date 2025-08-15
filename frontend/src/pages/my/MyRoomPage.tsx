import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "../../styles/MyRoomPage.module.css";

// 아이콘 import
import BtnMyProfileMenu from "../../assets/icons/Btn_MyProfileMenu.svg";
import BtnDrawingMenu from "../../assets/icons/Btn_DrawingMenu.svg";
import BtnBookmarkMenu from "../../assets/icons/Btn_BookmarkMenu.svg";
import BtnMineMenu from "../../assets/icons/Btn_MineMenu.svg";
import BtnScenarioMenu from "../../assets/icons/Btn_ScenarioMenu.svg";
import BtnFeedMenu from "../../assets/icons/Btn_FeedMenu.svg";

// 모달 import
import ConfirmLogoutModal from "../../components/modals/ConfirmLogoutModal";
import DoneLogoutModal from "../../components/modals/DoneLogoutModal";
import NewsModal from "../../components/modals/NewsModal"; // 새로 추가
import MyRoomLayout from "../../components/layouts/MyRoomLayout.tsx";
import { UserService } from "../../services/user.service";

const MyRoomPage: React.FC = () => {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [doneModalOpen, setDoneModalOpen] = useState(false);
  const [newsModalOpen, setNewsModalOpen] = useState(false); // 소식함 모달
  const [nickname, setNickname] = useState<string>("");

  useEffect(() => {
    (async () => {
      try {
        const profile = await UserService.getMyProfile();
        setNickname(profile.nickname || "");
      } catch {
        setNickname("");
      }
    })();
  }, []);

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

  return (
    <MyRoomLayout pageTitle="마이룸">
      <div className={styles.profileBadge}>
        <Link to="/my/profile">
          <img
            src={BtnMyProfileMenu}
            alt="내 정보"
            className={styles.profileBadgeImg}
          />
          <span className={styles.profileBadgeText}>{nickname || "내"}방</span>
        </Link>
      </div>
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
    </MyRoomLayout>
  );
};

export default MyRoomPage;
