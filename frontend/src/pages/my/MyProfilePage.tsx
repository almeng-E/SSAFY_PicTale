import React, { useRef, useState } from "react";
import MyProfileLayout from "../../components/layouts/MyProfileLayout";
import StoryBookComponent from "../../components/atoms/StoryBookComponent";
import ActionButton from "../../components/atoms/ActionButton";
import Cafe24Ssurround from "../../assets/fonts/Cafe24Ssurround-v2.0.ttf";

// 더미 데이터
const profileData = {
  userName: "홍길동",
  nickname: "PictaleUser",
  profileImage:
    "https://d2phebdq64jyfk.cloudfront.net/media/article/45fec5cca31e4b1f816f54a9af0f0146.png",
  birthday: "2010-05-03",
  state: true,
  followerCount: 12,
  taleCount: 0,
};

const MyProfilePage: React.FC = () => {
  const [currentProfileImage, setCurrentProfileImage] = useState(
    profileData.profileImage
  );
  const fileRef = useRef<HTMLInputElement | null>(null);

  // 사진 변경 핸들러
  const handleChangePhoto = () => {
    fileRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCurrentProfileImage(url);
    // TODO: 업로드 API 호출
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
                src={currentProfileImage}
                alt="프로필 사진"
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
                fontFamily: "Cafe24Ssurround"
              }}
            >
              {/* 이름 */}
              <div style={{ textAlign: "end", fontWeight: "bold" }}>이름:</div>
              <div style={{ textAlign: "start" }}>{profileData.userName}</div>

              {/* 닉네임 */}
              <div style={{ textAlign: "end", fontWeight: "bold" }}>닉네임:</div>
              <div style={{ textAlign: "start" }}>{profileData.nickname}</div>

              {/* 생일 */}
              <div style={{ textAlign: "end", fontWeight: "bold" }}>생일:</div>
              <div style={{ textAlign: "start" }}>
                {new Date(profileData.birthday).toLocaleDateString()}
              </div>

              {/* 나이 */}
              <div style={{ textAlign: "end", fontWeight: "bold" }}>나이:</div>
              <div style={{ textAlign: "start" }}>
                {calculateAge(profileData.birthday)}살
              </div>

              {/* 친구 수 */}
              <div style={{ textAlign: "end", fontWeight: "bold" }}>친구들:</div>
              <div style={{ textAlign: "start" }}>
                {profileData.followerCount}명
              </div>

              {/* 그림책 수 */}
              <div style={{ textAlign: "end", fontWeight: "bold" }}>
                내가 만든 그림책:
              </div>
              <div style={{ textAlign: "start" }}>{profileData.taleCount}권</div>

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
