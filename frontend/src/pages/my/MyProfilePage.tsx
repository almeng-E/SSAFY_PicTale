import React from "react";
import MyProfileLayout from "../../components/layouts/MyProfileLayout";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton.tsx";
import ParentModeIcon from "../../assets/icons/Btn_ParentMode.svg";

const MyProfilePage: React.FC = () => {
  return (
    <MyProfileLayout pageTitle="나의 프로필">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>마이 프로필 페이지</h1>
        <p>여기에 프로필 내용이 들어갑니다.</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 프로필 정보 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "300px", margin: "0 auto" }}
          >
            <li>사용자 정보 표시</li>
            <li>프로필 이미지</li>
            <li>개인 설정</li>
            <li>계정 관리</li>
          </ul>
        </div>

        {/* 테스트용 */}
        <RoundedPurpleButton
          label="테스트용 입니다"
          style={{ width: "170px" }}
        />

        <RoundedPurpleButton
          label="프로필 수정"
          style={{ width: "170px", marginTop: "1rem" }}
          onClick={() => alert("프로필 수정 기능은 아직 구현되지 않았습니다.")}
        />
        {/* 테스트용 */}

        <button
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            marginTop: "1rem",
          }}
          onClick={() => console.log("부모모드 클릭")}
        >
          <img
            src={ParentModeIcon}
            alt="부모모드"
            style={{ width: "200px", height: "200px" }}
          />
        </button>
      </div>
    </MyProfileLayout>
  );
};

export default MyProfilePage;
