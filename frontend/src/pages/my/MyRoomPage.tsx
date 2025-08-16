import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "../../styles/MyRoomPage.module.css";
import { useNotification } from "../../contexts/NotificationProvider.tsx";

// 아이콘 import
import BtnMyProfileMenu from "../../assets/icons/Btn_MyProfileMenu.svg";
import BtnDrawingMenu from "../../assets/icons/Btn_DrawingMenu.svg";
import BtnBookmarkMenu from "../../assets/icons/Btn_BookmarkMenu.svg";
import BtnMineMenu from "../../assets/icons/Btn_MineMenu.svg";
import BtnScenarioMenu from "../../assets/icons/Btn_ScenarioMenu.svg";
import BtnFeedMenu from "../../assets/icons/Btn_FeedMenu.svg";

// 모달 import
// import ConfirmLogoutModal from "../../components/modals/ConfirmLogoutModal";
// import DoneLogoutModal from "../../components/modals/DoneLogoutModal";
// import NewsModal from "../../components/modals/NewsModal"; // 새로 추가
import MyRoomLayout from "../../components/layouts/MyRoomLayout.tsx";
import { UserService } from "../../services/user.service";
import { isLoggedIn as checkLoggedIn } from "../../utils/auth";

const MyRoomPage: React.FC = () => {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState<string>("");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const {addNotification} = useNotification();

  useEffect(() => {
    const loggedIn = checkLoggedIn();
    setIsLoggedIn(loggedIn);
    if (loggedIn) {
      (async () => {
        try {
          const profile = await UserService.getMyProfile();
          setNickname(profile.nickname || "");
        } catch {
          setNickname("");
        }
      })();
    } else {
      setNickname("");
    }
  }, []);

  // (미사용) 내부 로그아웃 핸들러 제거 - 레이아웃에서 처리

  // (미사용) 완료 모달 핸들러 제거

  return (
    <MyRoomLayout
      pageTitle="마이룸"
      onLoggedOut={() => {
        setIsLoggedIn(false);
        setNickname("");
      }}
    >
      <div className={styles.profileBadge}>
        {isLoggedIn ? (
          <Link to="/my/profile">
            <img
              src={BtnMyProfileMenu}
              alt="내 정보"
              className={styles.profileBadgeImg}
            />
            <span className={styles.profileBadgeText}>
              {nickname ? `${nickname} 방` : " "}
            </span>
          </Link>
        ) : (
          <a
            onClick={() => navigate("/onboarding/login")}
            style={{ cursor: "pointer" }}
          >
            <img
              src={BtnMyProfileMenu}
              alt="로그인"
              className={styles.profileBadgeImg}
            />
            <span className={styles.profileBadgeText}>로그인</span>
          </a>
        )}
      </div>
      <div className={styles.menuBar}>
        <Link
          to="/draw"
          title="단어 그리기"
          onClick={(e) => {
            if (!isLoggedIn) {
              e.preventDefault();
              e.stopPropagation();
              addNotification("로그인 후 이용해주세요.");
            }
          }}
          aria-disabled={!isLoggedIn}
          data-disabled={!isLoggedIn}
          style={{ cursor: !isLoggedIn ? "not-allowed" : "pointer" }}
        >
          <span
            className={styles.iconMaskWrap}
            data-disabled={!isLoggedIn}
            style={{
              ["--icon-mask" as unknown as string]: `url(${BtnDrawingMenu})`,
            }}
          >
            <img
              src={BtnDrawingMenu}
              alt="단어 그리기"
              className={styles.iconImg}
            />
          </span>
        </Link>
        <Link
          to="/my/bookmarks"
          title="책갈피"
          onClick={(e) => {
            if (!isLoggedIn) {
              e.preventDefault();
              e.stopPropagation();
              addNotification("로그인 후 이용해주세요.");
            }
          }}
        >
          <span
            className={styles.iconMaskWrap}
            data-disabled={!isLoggedIn}
            style={{
              ["--icon-mask" as unknown as string]: `url(${BtnBookmarkMenu})`,
            }}
          >
            <img
              src={BtnBookmarkMenu}
              alt="책갈피"
              className={styles.iconImg}
            />
          </span>{" "}
        </Link>
        <Link
          to="/my/feeds"
          title="내 그림책방"
          onClick={(e) => {
            if (!isLoggedIn) {
              e.preventDefault();
              e.stopPropagation();
              addNotification("로그인 후 이용해주세요.");
            }
          }}
        >
          <span
            className={styles.iconMaskWrap}
            data-disabled={!isLoggedIn}
            style={{
              ["--icon-mask" as unknown as string]: `url(${BtnMineMenu})`,
            }}
          >
            <img
              src={BtnMineMenu}
              alt="내 그림책방"
              className={styles.iconImg}
            />
          </span>{" "}
        </Link>
        <Link
          to="/story/select/subject"
          title="시나리오"
          onClick={(e) => {
            if (!isLoggedIn) {
              e.preventDefault();
              e.stopPropagation();
              addNotification("로그인 후 이용해주세요.");
            }
          }}
        >
          <span
            className={styles.iconMaskWrap}
            data-disabled={!isLoggedIn}
            style={{
              ["--icon-mask" as unknown as string]: `url(${BtnScenarioMenu})`,
            }}
          >
            <img
              src={BtnScenarioMenu}
              alt="시나리오"
              className={styles.iconImg}
            />
          </span>{" "}
        </Link>
        <Link to="/community/feeds" title="이야기 놀이터">
          <img src={BtnFeedMenu} alt="이야기 놀이터" />
        </Link>
      </div>
    </MyRoomLayout>
  );
};

export default MyRoomPage;
