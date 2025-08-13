import React, { useEffect, useRef, useState } from "react";
import MyProfileLayout from "../../components/layouts/MyProfileLayout";
import { H4Black } from "../../components/atoms/Typography.tsx";
import styles from "../../styles/ProfilePage.module.css";
import ActionButton from "../../components/atoms/ActionButton.tsx";

type Profile = {
  nickname: string;
  name: string;
  followers: number;
  birthday: string; // ISO string 예: "2020-05-10"
  age: number;
  posts: number;
  photoUrl: string;
};

const MyProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<Profile>({
    nickname: "별명입니다",
    name: "이름입니다",
    followers: 123,
    birthday: "2020-05-05",
    age: 5,
    posts: 42,
    photoUrl:
      "https://d2phebdq64jyfk.cloudfront.net/media/article/45fec5cca31e4b1f816f54a9af0f0146.png", //임시 사진 URL
  });

  // 실제로는 여기서 API 호출해서 setProfile 하면 됨
  useEffect(() => {
    // (예시)
    // fetch("/api/v1/profile/me").then(r => r.json()).then(setProfile);
  }, []);

  // 사진 변경 (미리보기까지)
  const fileRef = useRef<HTMLInputElement | null>(null);
  const onClickChangePic = () => fileRef.current?.click();
  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setProfile((p) => ({ ...p, photoUrl: url }));
    // TODO: 업로드 API 호출
    // const form = new FormData();
    // form.append("file", f);
    // await fetch("/api/v1/profile/photo", { method: "POST", body: form });
  };

  return (
    <>
      <MyProfileLayout pageTitle={profile.nickname + " 방"}>
        <div style={{ padding: "2rem", textAlign: "center" }}>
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
                display: "flex",
                flexDirection: "column", // 세로 정렬
                gap: "20px", // 요소들 사이의 간격
                alignItems: "center", // 가로 중앙 정렬
                position: "relative", // 자식 요소의 absolute 포지셔닝을 위해
                height: "500px", // 적절한 높이 설정
              }}
            >
              {/* 프로필 사진 */}
              <img
                src={profile.photoUrl}
                alt="profile"
                className="profile-photo"
                draggable={false}
                style={{
                  width: "278px",
                  height: "370px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  backgroundColor: "#000",
                }}
              />

              {/* 사진 선택을 위한 숨겨진 input */}
              <input
                type="file"
                ref={fileRef}
                onChange={onFileChange}
                accept="image/*"
                style={{ display: "none" }}
              />

              {/* 사진 바꾸기 버튼 */}
              <ActionButton
                label="사진 바꾸기"
                onClick={onClickChangePic}
                fontSize={24}
              />
            </div>
            {/* 텍스트 정보 */}
            <div className={styles.info_grid}>
              <div className={styles.info_item}>
                <H4Black className={styles.label}>이름: </H4Black>
                <H4Black className={styles.value}>{profile.name}</H4Black>
              </div>
              <div className={styles.info_item}>
                <H4Black className={styles.label}>친구들: </H4Black>
                <H4Black className={styles.value}>
                  {profile.followers.toLocaleString()} 명
                </H4Black>
              </div>
              <div className={styles.info_item}>
                <H4Black className={styles.label}>생일: </H4Black>
                <H4Black className={styles.value}>
                  {new Date(profile.birthday).toLocaleDateString()}
                </H4Black>
              </div>
              <div className={styles.info_item}>
                <H4Black className={styles.label}>나이: </H4Black>
                <H4Black className={styles.value}>{profile.age} 살</H4Black>
              </div>
              <div className={styles.info_item}>
                <H4Black className={styles.label}>내가 만든 그림책: </H4Black>
                <H4Black className={styles.value}>{profile.posts}</H4Black>
              </div>
            </div>
          </div>
        </div>
      </MyProfileLayout>
    </>
  );
};

export default MyProfilePage;
