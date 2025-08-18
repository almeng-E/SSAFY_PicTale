import React, { useMemo, useRef } from "react";
import { useMyProfileContext } from "../../contexts/MyProfileContext";
import MyProfileLayout from "../../components/layouts/MyProfileLayout";
import StoryBookComponent from "../../components/atoms/StoryBookComponent";
import ActionButton from "../../components/atoms/ActionButton";
import Cafe24Ssurround from "../../assets/fonts/Cafe24Ssurround-v2.0.ttf";

const MyProfilePage: React.FC = () => {
  const { profile, loading, error, updateProfileImage } = useMyProfileContext();
  const fileRef = useRef<HTMLInputElement | null>(null);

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

  // 사진 변경 핸들러
  const handleChangePhoto = () => fileRef.current?.click();

  const [uploading, setUploading] = React.useState(false);
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await updateProfileImage(file); // profile.profileImage가 변경됨
    } finally {
      setUploading(false);
      e.target.value = ""; // 같은 파일 다시 선택 가능
    }
  };

  // 나이 계산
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
      <MyProfileLayout pageTitle={"나의 방"}>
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
                onError={(e) => {
                  console.warn("이미지 로드 실패:", imgSrc);
                  (e.currentTarget as HTMLImageElement).src =
                    "/fallback-profile.png";
                }}
                style={{
                  aspectRatio: "3/4",
                  width: "60%",
                  // height: "80%",
                  objectFit: "cover",
                  borderRadius: "10px",
                  backgroundColor: "#000",
                }}
              />

              {/* 숨겨진 파일 입력 */}
              <input
                type="file"
                ref={fileRef}
                onChange={handleFileChange}
                accept="image/*"
                style={{ display: "none" }}
              />

              {/* 사진 바꾸기 버튼 */}
              <ActionButton
                label="사진 바꾸기"
                onClick={handleChangePhoto}
                fontSize={18}
                loading={uploading}
                disabled={uploading}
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

              {/* 상태
              <div style={{ textAlign: "end", fontWeight: "bold" }}>상태:</div>
              <div style={{ textAlign: "start" }}>
                {profileData.state ? "활성" : "비활성"}
              </div> */}
            </div>
          }
          bottomSection={null}
        />
      </MyProfileLayout>
    </>
  );
};

export default MyProfilePage;
