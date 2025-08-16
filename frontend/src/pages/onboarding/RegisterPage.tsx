import React, { useState } from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Caption, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import { NameInput, NicknameInput, BirthdateSelect } from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import TextButton from "../../components/atoms/TextButton";
import { useCheckNickname } from "../../hooks/useCheckNickname";
import { useRegist } from "../../contexts/RegistContext";

const RegisterPage: React.FC = () => {
  const [name, setName] = useState<string>("");
  const [nickname, setNickname] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [month, setMonth] = useState<string>("");
  const [day, setDay] = useState<string>("");

  const { execute: checkNickname, loading, isDuplicate, error } = useCheckNickname();
  const { registerData, setRegisterData, register } = useRegist();

  const handleCheckNickname = async () => {
    if (!nickname.trim()) {
      alert("별명을 입력해주세요.");
      return;
    }
    try {
      await checkNickname(nickname);
    } catch (err) {
      console.error(err);
    }
  };

  const handleComplete = async () => {
    if (!name.trim()) {
      alert("이름을 입력해주세요.");
      return;
    }
    if (!nickname.trim()) {
      alert("별명을 입력해주세요.");
      return;
    }
    if (!year || !month || !day) {
      alert("생년월일을 모두 선택해주세요.");
      return;
    }
    if (!isDuplicate) {
      alert("이미 사용 중인 별명은 사용할 수 없습니다.");
      return;
    }

    // 최신 registerData 생성
    const newRegisterData = {
      ...registerData,
      userName: name,
      nickname: nickname,
      birthday: `${year}-${month}-${day}`,
    };

    try {
      const response = await register(newRegisterData); // 최신 데이터 전달
      console.log("회원가입 성공:", response);
      window.location.href = "/onboarding/complete";
    } catch (err: any) {
      console.error("회원가입 실패:", err);
      alert(err.message || "회원가입에 실패했습니다.");
    }
  };

  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          <TitleS className={styles.title}>작가 등록</TitleS>

          <div className={styles.rowContainer}>
            {/* 이름 입력 */}
            <div className={styles.row} style={{ marginBottom: 25, marginTop: 25 }}>
              <div className={styles.cellSmall}>
                <Caption>이름</Caption>
              </div>
              <div>
                <NameInput
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ width: "153px" }}
                />
              </div>
            </div>

            {/* 생년월일 입력 */}
            <div className={styles.row} style={{ marginBottom: 25, marginTop: 25 }}>
              <div className={styles.cellSmall}>
                <Caption>생년월일</Caption>
              </div>
              <div>
                <BirthdateSelect
                  year={year}
                  month={month}
                  day={day}
                  onYearChange={setYear}
                  onMonthChange={setMonth}
                  onDayChange={setDay}
                />
              </div>
            </div>

            {/* 별명 입력 */}
            <div className={styles.row} style={{ marginBottom: 25, marginTop: 25 }}>
              <div className={styles.cellSmall}>
                <Caption>별명</Caption>
              </div>
              <div>
                <NicknameInput
                  value={nickname}
                  onChange={(e: any) => setNickname(e.target.value)}
                  style={{ width: "153px" }}
                />
              </div>
              <div className={styles.cellLarge}>
                <Caption>이야기 친구</Caption>
              </div>
              <RoundedPurpleButton
                label="중복 확인"
                type="button"
                className={styles.duplicateCheckButton}
                style={{ marginLeft: 30 }}
                onClick={handleCheckNickname}
                disabled={loading}
              />
            </div>

            {/* 중복 확인 결과 */}
            <div
              className={styles.duplicateText}
              style={{ minHeight: "24px" }}
            >
              {loading && "중복 확인 중..."}
              {!loading && error && <span style={{ color: "red" }}>{error}</span>}
              {!loading && isDuplicate === false && "해당 별명은 이미 사용 중입니다."}
              {!loading && isDuplicate === true && "사용 가능한 별명입니다."}
            </div>
          </div>

          <TextButton
            label="완료"
            type="button"
            onClick={handleComplete}
            className={styles.nextButton}
            disabled={loading}
          />
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default RegisterPage;
