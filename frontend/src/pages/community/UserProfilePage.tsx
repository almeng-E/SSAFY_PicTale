import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import CommunityProfileLayout from "../../components/layouts/CommunityProfileLayout";
import StoryBookComponent from "../../components/atoms/StoryBookComponent";
import ActionButton from "../../components/atoms/ActionButton";
import { UserService, type MyProfileDTO } from "../../services/user.service";
import { FollowsService } from "../../services/follows.service";
import Cafe24Ssurround from "../../assets/fonts/Cafe24Ssurround-v2.0.ttf";
import { useNotification } from "../../contexts/NotificationProvider";

import { useNavigate } from "react-router-dom";
import { isLoggedIn } from "../../utils/auth";

const UserProfilePage: React.FC = () => {
  const { nickname = "" } = useParams<{ nickname: string }>();
  const navigate = useNavigate();
  const {addNotification} = useNotification();

  const [profile, setProfile] = React.useState<MyProfileDTO | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [isFollowing, setIsFollowing] = React.useState(false);

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const data = await UserService.getUserProfileByNickname(nickname);
        if (!mounted) return;
        setProfile(data);
        // 팔로잉 여부 초기화
        try {
          const list = await FollowsService.getMyFollowings();
          if (mounted) {
            setIsFollowing(list.some((u) => u.nickname === nickname));
          }
        } catch {
          // no-op
        }
      } catch {
        if (!mounted) return;
        setError("프로필을 불러오지 못했습니다.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [nickname]);

  // 프로필 이미지 src 계산 (캐시버스터 포함)
  const imgSrc = useMemo(() => {
    const url = profile?.profileImage;
    if (!url) return undefined;
    const abs = /^https?:\/\//.test(url)
      ? url
      : `${import.meta.env.VITE_API_BASE_URL.replace(/\/$/, "")}/${String(
          url
        ).replace(/^\//, "")}`;
    return `${abs}${abs.includes("?") ? "&" : "?"}t=${Date.now()}`;
  }, [profile?.profileImage]);

  const calculateAge = (birthday: string) => {
    const today = new Date();
    const birthDate = new Date(birthday);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  };

  const handleUserBooks = () => {
    // TODO: 유저의 작품 목록으로 이동
    navigate(`/community/feeds/${nickname}`);
  };

  const handleFollowToggle = async (newFollowState: boolean) => {
    try {
      if (newFollowState) {
        await FollowsService.follow(nickname);
      } else {
        await FollowsService.unfollow(nickname);
      }
      setIsFollowing(newFollowState);
    } catch {
      // 실패 시 상태 되돌림
      setIsFollowing(!newFollowState);
      addNotification("요청에 실패했습니다. 잠시 후 다시 시도해주세요.");
    }
  };

  if (loading) return <div>로딩중...</div>;
  if (error) return <div>에러: {error}</div>;
  if (!profile) return <div>프로필 정보 없음</div>;

  return (
    <>
      <style>
        {`
          @font-face {
            font-family: "Cafe24Ssurround";
            src: url(${Cafe24Ssurround}) format("truetype");
            font-weight: normal;
            font-style: normal;
          }
        `}
      </style>
      <CommunityProfileLayout
        pageTitle={`${profile.nickname}의 방`}
        isFollowing={isLoggedIn() ? isFollowing : false}
        onFollowToggle={isLoggedIn() ? handleFollowToggle : undefined}
      >
        <StoryBookComponent
          leftPage={
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "20px",
                height: "100%",
                justifyContent: "center",
                paddingLeft: "40px",
              }}
            >
              {/* 프로필 이미지 */}
              <img
                src={imgSrc}
                alt="프로필 사진"
                onError={(evt) => {
                  console.warn("이미지 로드 실패:", imgSrc);
                  (evt.currentTarget as HTMLImageElement).src =
                    "/fallback-profile.png";
                }}
                style={{
                  aspectRatio: "3/4",
                  width: "60%",
                  objectFit: "cover",
                  borderRadius: "10px",
                  backgroundColor: "#000",
                }}
              />

              {/* 친구 동화책 보기 버튼 */}
              <ActionButton
                label="친구 동화책 보기"
                onClick={handleUserBooks}
                fontSize={18}
              />
            </div>
          }
          rightPage={
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "15px",
                alignItems: "center",
                height: "100%",
                padding: "20px",
                color: "black",
                fontSize: "1.5vw",
                fontFamily: "Cafe24Ssurround",
              }}
            >
              {/* 이름 */}
              <div style={{ textAlign: "end", fontWeight: "bold" }}>이름:</div>
              <div style={{ textAlign: "start" }}>{profile.userName}</div>

              {/* 닉네임 */}
              <div style={{ textAlign: "end", fontWeight: "bold" }}>
                닉네임:
              </div>
              <div style={{ textAlign: "start" }}>{profile.nickname}</div>

              {/* 생일 */}
              <div style={{ textAlign: "end", fontWeight: "bold" }}>생일:</div>
              <div style={{ textAlign: "start" }}>
                {new Date(profile.birthday).toLocaleDateString()}
              </div>

              {/* 나이 */}
              <div style={{ textAlign: "end", fontWeight: "bold" }}>나이:</div>
              <div style={{ textAlign: "start" }}>
                {calculateAge(profile.birthday)}살
              </div>

              {/* 친구 수 */}
              <div style={{ textAlign: "end", fontWeight: "bold" }}>
                친구들:
              </div>
              <div style={{ textAlign: "start" }}>
                {profile.followerCount}명
              </div>

              {/* 그림책 수 */}
              <div style={{ textAlign: "end", fontWeight: "bold" }}>
                내가 만든 그림책:
              </div>
              <div style={{ textAlign: "start" }}>{profile.taleCount}권</div>
            </div>
          }
          bottomSection={null}
        />
      </CommunityProfileLayout>
    </>
  );
};

export default UserProfilePage;
