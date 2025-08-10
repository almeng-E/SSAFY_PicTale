import React, { useEffect, useState } from "react";
import MyProfileLayout from "../../components/layouts/MyProfileLayout";
import FollowIcon from "../../assets/icons/Btn_Follow.svg";
import UnfollowIcon from "../../assets/icons/Btn_Unfollow.svg";
import { H4Black, Label } from "../../components/atoms/Typography.tsx";
import "../../styles/ProfilePage.module.css";
import ActionButton from "../../components/atoms/ActionButton.tsx";
import { HomeButton} from '../../components/ui/HeaderButtons';

// 친구하기 버튼 컴포넌트
const FollowButton: React.FC<{ userId: string }> = ({ userId }) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // 초기 팔로우 상태 확인
  useEffect(() => {
    const checkFollowStatus = async () => {
      try {
        const response = await fetch(`/api/v1/follows/check/${userId}`);
        const { isFollowing } = await response.json();
        setIsFollowing(isFollowing);
      } catch (error) {
        console.error('팔로우 상태 확인 실패:', error);
      }
    };
    checkFollowStatus();
  }, [userId]);

  const handleFollow = async () => {
    if (isLoading) return;
    
    setIsLoading(true);
    try {
      const response = await fetch(`/api/v1/follows/${userId}`, {
        method: isFollowing ? 'DELETE' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        setIsFollowing(!isFollowing);
        // 프로필 정보 업데이트를 위한 콜백
        // onFollowChange && onFollowChange(!isFollowing);
      }
    } catch (error) {
      console.error('팔로우 처리 실패:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleFollow}
      disabled={isLoading}
      style={{
        background: "none",
        border: "none",
        cursor: isLoading ? "wait" : "pointer",
        marginTop: "1rem",
        opacity: isLoading ? 0.7 : 1,
        transition: "opacity 0.2s",
      }}
    >
      <img 
        src={isFollowing ? UnfollowIcon : FollowIcon} 
        alt={isFollowing ? "친구 끊기" : "친구하기"} 
        style={{ width: "60px", height: "112px" }} 
      />
    </button>
  );
};

type Profile = {
  id: string;  // id 필드
  nickname: string;
  name: string;
  followers: number;
  birthday: string; // ISO string 예: "2020-05-10"
  age: number;
  posts: number;
  photoUrl: string;
};

const UserProfilePage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // 임시 테스트 데이터로 시작
        const mockProfile: Profile = {
          id: "test-id-123",
          nickname: "테스트계정",
          name: "홍길동",
          followers: 42,
          birthday: "2020-05-05",
          age: 5,
          posts: 10,
          photoUrl: "https://d2phebdq64jyfk.cloudfront.net/media/article/45fec5cca31e4b1f816f54a9af0f0146.png",
        };

        // API 호출을 시뮬레이션
        await new Promise(resolve => setTimeout(resolve, 1000));
        setProfile(mockProfile);

      } catch (error) {
        console.error('프로필 로딩 실패:', error);
        setError('프로필을 불러오는데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (isLoading) {
    return <div>로딩 중...</div>;
  }

  if (error) {
    return <div>에러: {error}</div>;
  }

  if (!profile) {
    return <div>프로필을 찾을 수 없습니다.</div>;
  }

  // profile이 있을 때만 렌더링
  const headerRight = (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <FollowButton userId={profile.id} />
      <HomeButton />
    </div>
  );

  const stage: React.CSSProperties = {
    position: "relative",
    width: "100%",
    minHeight: 720,        // 레이아웃 높이에 맞게 조절
    overflow: "hidden",
  };

  return (
    <MyProfileLayout 
      pageTitle={<Label>{profile.nickname} 방</Label>}
      headerRight={headerRight} >
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <Label>{profile.nickname} 방</Label>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "row", // 가로 정렬
            justifyContent: "space-around", // 요소들 사이의 간격을 균등하게
          }}
        >
          <div 
            className="profile-stage"
            style={{
              display: 'flex',
              flexDirection: 'column',  // 세로 정렬
              gap: '20px',             // 요소들 사이의 간격
              alignItems: 'center',    // 가로 중앙 정렬
              position: 'relative',    // 자식 요소의 absolute 포지셔닝을 위해
              height: '500px'         // 적절한 높이 설정
            }}>
              {/* 프로필 사진 */}
              <img
                src={profile.photoUrl}
                alt="profile"
                className="profile-photo"
                draggable={false}
                style={{ 
                  width: '278px',
                  height: '370px',
                  objectFit: 'cover',
                  borderRadius: '10px',
                  backgroundColor: '#000'
                }}
              />

              {/* 사진 바꾸기 버튼 */}
              <ActionButton 
                label="친구의 동화책 보기" 
                to="/feeds/:userId" 
                fontSize={24}
              />
          </div>
          {/* 텍스트 정보 */}
          <div className="info-grid">
            <div className="info-item" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <H4Black className="label">이름: </H4Black>
              <H4Black className="value">{profile.name}</H4Black>
            </div>
            <div className="info-item" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <H4Black className="label">친구들: </H4Black>
              <H4Black className="value">{profile.followers.toLocaleString()} 명</H4Black>
            </div>
            <div className="info-item" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <H4Black className="label">생일: </H4Black>
              <H4Black className="value">
                {new Date(profile.birthday).toLocaleDateString()}
              </H4Black>
            </div>
            <div className="info-item" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <H4Black className="label">나이: </H4Black>
              <H4Black className="value">{profile.age} 살</H4Black>
            </div>
            <div className="info-item" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <H4Black className="label">친구가 만든 그림책: </H4Black>
              <H4Black className="value">{profile.posts}</H4Black>
            </div>
          </div>
        </div>
      </div>
    </MyProfileLayout>
  );
};

export default UserProfilePage;
