import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { useLocation } from "react-router-dom";
import { Subtitle1, TitleL } from "../../components/atoms/Typography";
import TextButton from "../../components/atoms/TextButton";

const Goodbye: React.FC = () => {
  // location의 쿼리(type=delete | logout) 우선, 없으면 state 사용
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const type = params.get("type");
  const isLogout = type ? type !== "delete" : location.state?.isLogout ?? true; // 기본: 로그아웃

  return (
    <OnboardingLayout>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <TitleL className="title">PicTale</TitleL>
        {/* 로그아웃시 표시할 내용 */}
        {isLogout ? (
          <div>
            <Subtitle1 className="subtitle">
              로그아웃 완료!
              <br />
              다음 시간에 또 만나요
            </Subtitle1>
            <div
              style={{
                marginTop: "2rem",
                padding: "1rem",
                // border: "1px dashed #ccc",
                borderRadius: "8px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <TextButton
                label="OK!"
                type="link"
                to="/my/room"
                className="btn-go"
              />
            </div>
          </div>
        ) : (
          <div>
            <Subtitle1 className="subtitle">
              탈퇴 완료!
              <br />
              이용해주셔서 감사합니다
            </Subtitle1>
            <div
              style={{
                marginTop: "2rem",
                padding: "1rem",
                borderRadius: "8px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <TextButton
                label="OK!"
                type="link"
                to="/my/room"
                className="btn-go"
              />
            </div>
          </div>
        )}
      </div>
    </OnboardingLayout>
  );
};

export default Goodbye;
