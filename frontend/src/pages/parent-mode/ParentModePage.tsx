import React, { useEffect, useState } from "react";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";
import { Caption, H4White, TitleS } from "../../components/atoms/Typography";
import OnOffButton from "../../components/atoms/OnOffButton";
import SettingButton from "../../components/atoms/SettingButton";
import styles from "../../styles/ParentModePage.module.css";
import {
  BirthdateSelect,
  NameInput,
  NicknameInput,
} from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import { useEdit } from "../../contexts/EditContext";
import { useAudio } from "../../contexts/AudioContext";
import { UserService } from "../../services/user.service";

// This component must be rendered *inside* ParentModeLayout so useEdit() works.
const ParentModePageContent: React.FC = () => {
  const { isEditing, setSaveHandler } = useEdit();
  const {
    isBgMusicEnabled,
    isSoundEffectsEnabled,
    toggleBgMusic,
    toggleSoundEffects,
  } = useAudio();

  const [name, setName] = useState<string>("");
  const [nickname, setNickname] = useState<string>("");
  const [originalNickname, setOriginalNickname] = useState<string>("");
  const [birthYear, setBirthYear] = useState<string>("");
  const [birthMonth, setBirthMonth] = useState<string>("");
  const [birthDay, setBirthDay] = useState<string>("");
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [nicknameError, setNicknameError] = useState<string | undefined>(
    undefined
  );
  const [birthError, setBirthError] = useState<string | undefined>(undefined);
  const [nicknameCheck, setNicknameCheck] = useState<
    "idle" | "checking" | "ok" | "duplicated"
  >("idle");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await UserService.getMyProfile();
        setName(profile.userName || "");
        const loadedNickname = profile.nickname || "";
        setNickname(loadedNickname);
        setOriginalNickname(loadedNickname);
        setNicknameCheck("ok");
        // birthday 예상 형식: YYYY-MM-DD 또는 YYYY.MM.DD 등 분리 처리
        if (profile.birthday) {
          const normalized = profile.birthday.replace(/\./g, "-");
          const [y, m, d] = normalized.split("-");
          if (y) setBirthYear(String(Number(y)));
          if (m) setBirthMonth(String(Number(m)));
          if (d) setBirthDay(String(Number(d)));
        }
      } catch {
        // 실패 시 기본값 유지
      }
    };
    loadProfile();
  }, []);

  const handleBgMusicToggle = () => {
    toggleBgMusic();
  };

  const handleSoundEffectsToggle = () => {
    toggleSoundEffects();
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    } finally {
      try {
        localStorage.removeItem("pictale_temp_selection");
        localStorage.removeItem("pictale_temp_book");
        localStorage.removeItem("pictale_temp_book_state");
      } catch {
        // no-op
      }
      window.location.replace("/my/room");
    }
  };

  const handleCheckNickname = async () => {
    if (!nickname) {
      setNicknameError("별명을 입력하세요.");
      setNicknameCheck("idle");
      return;
    }
    if (nickname === originalNickname) {
      setNicknameError(undefined);
      setNicknameCheck("ok");
      return;
    }
    try {
      setNicknameCheck("checking");
      const isAvailable = await UserService.checkNickname(nickname);
      if (isAvailable) {
        setNicknameError(undefined);
        setNicknameCheck("ok");
      } else {
        setNicknameError("이미 사용 중입니다.");
        setNicknameCheck("duplicated");
      }
    } catch {
      setNicknameError("중복 확인에 실패했어요. 잠시 후 다시 시도해주세요.");
      setNicknameCheck("idle");
    }
  };

  const zeroPad = (v: string) => v.toString().padStart(2, "0");

  const handleSave = async (): Promise<boolean> => {
    let valid = true;
    if (!name.trim()) {
      setNameError("이름을 입력하세요.");
      valid = false;
    } else {
      setNameError(undefined);
    }
    if (!birthYear || !birthMonth || !birthDay) {
      setBirthError("생년월일을 모두 선택하세요.");
      valid = false;
    } else {
      setBirthError(undefined);
    }
    const nicknameOk = nickname === originalNickname || nicknameCheck === "ok";
    if (!nicknameOk) {
      if (!nickname) setNicknameError("별명을 입력하세요.");
      else if (nicknameCheck === "duplicated")
        setNicknameError("이미 사용 중입니다.");
      else setNicknameError("닉네임 중복 확인이 필요해요.");
      valid = false;
    }
    if (!valid) return false;

    const birthday = `${birthYear}-${zeroPad(birthMonth)}-${zeroPad(birthDay)}`;
    try {
      await UserService.updateUser({
        userName: name.trim(),
        birthday,
        nickname: nickname.trim(),
      });
      setOriginalNickname(nickname.trim());
      setNicknameCheck("ok");
      setBirthError(undefined);
      setNameError(undefined);
      setNicknameError(undefined);
      return true;
    } catch {
      setNicknameError("저장에 실패했어요. 잠시 후 다시 시도해주세요.");
      return false;
    }
  };

  useEffect(() => {
    setSaveHandler(() => handleSave);
    return () => {
      setSaveHandler(undefined);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, nickname, birthYear, birthMonth, birthDay, nicknameCheck]);

  return (
    <div className={styles.container}>
      {isEditing && <div className={styles.editingOverlay} />}
      <div>
        <div className="page-title" style={{ marginBottom: 50 }}>
          <TitleS className={styles.title}>보호자 모드</TitleS>
        </div>

        <div className={styles.rowContainer}>
          <div
            className={styles.row}
            style={{ marginBottom: 25, marginTop: 25 }}
          >
            <div className={styles.cellSmall}>
              <Caption>이름</Caption>
            </div>
            <div>
              <NameInput
                id="parent-name"
                name="parentName"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) setNameError(undefined);
                }}
                style={{ width: "153px" }}
                disabled={!isEditing}
                error={nameError}
              />
            </div>
          </div>

          <div
            className={styles.row}
            style={{ marginBottom: 25, marginTop: 25 }}
          >
            <div className={styles.cellSmall}>
              <Caption>생년월일</Caption>
            </div>
            <div>
              <BirthdateSelect
                id="parent-birthday"
                name="parentBirthday"
                year={birthYear}
                month={birthMonth}
                day={birthDay}
                onYearChange={(v) => setBirthYear(v)}
                onMonthChange={(v) => setBirthMonth(v)}
                onDayChange={(v) => setBirthDay(v)}
                disabled={!isEditing}
                error={birthError}
              />
            </div>
          </div>

          <div
            className={styles.row}
            style={{ marginBottom: 25, marginTop: 25 }}
          >
            <div className={styles.cellSmall}>
              <Caption>별명</Caption>
            </div>
            <div
              className={
                nicknameCheck === "ok"
                  ? styles.nicknameOk
                  : nicknameCheck === "duplicated"
                  ? styles.nicknameDuplicated
                  : undefined
              }
            >
              <NicknameInput
                id="parent-nickname"
                name="parentNickname"
                value={nickname}
                onChange={(e) => {
                  const value = e.target.value;
                  setNickname(value);
                  if (value === originalNickname) {
                    setNicknameCheck("ok");
                    setNicknameError(undefined);
                  } else {
                    setNicknameCheck("idle");
                    setNicknameError(undefined);
                  }
                }}
                style={{ width: "153px" }}
                disabled={!isEditing}
                error={nicknameError}
              />
            </div>

            <div className={styles.cellLarge}>
              <Caption>이야기 친구</Caption>
            </div>

            <RoundedPurpleButton
              label={nicknameCheck === "ok" ? "확인 완료" : "중복 확인"}
              onClick={isEditing ? handleCheckNickname : undefined}
              style={{
                marginLeft: 30,
                visibility: isEditing ? "visible" : "hidden",
                opacity: nicknameCheck === "checking" ? 0.7 : 1,
                backgroundColor: nicknameCheck === "ok" ? "#60a5fa" : undefined,
                zIndex: 20,
              }}
            />
          </div>
        </div>
      </div>

      <section className="settings-section">
        <div
          className="toggle-group"
          style={{ alignItems: "center", display: "flex" }}
        >
          <div
            className="toggle-item"
            style={{ alignItems: "center", display: "flex" }}
          >
            <H4White className="toggle-label">배경음악</H4White>
            <OnOffButton
              onClick={handleBgMusicToggle}
              label={isBgMusicEnabled ? "ON" : "OFF"}
            />
          </div>

          <div
            className="toggle-item"
            style={{ alignItems: "center", display: "flex" }}
          >
            <H4White className="toggle-label">효과음</H4White>
            <OnOffButton
              onClick={handleSoundEffectsToggle}
              label={isSoundEffectsEnabled ? "ON" : "OFF"}
            />
          </div>
        </div>
      </section>

      <section
        className="action-buttons"
        style={{ alignItems: "center", display: "flex" }}
      >
        <SettingButton to="#" label="로그아웃" onClick={handleLogout} />

        <SettingButton
          label="비밀번호 재설정"
          to="/parent-mode/password"
          onClick={() => {}}
        />
        <SettingButton
          label="회원탈퇴"
          to="#"
          onClick={() => {
            window.location.replace("/parent-mode/delete-account");
          }}
        />
      </section>
    </div>
  );
};

const ParentModePage: React.FC = () => {
  return (
    <ParentModeLayout pageTitle="">
      <ParentModePageContent />
    </ParentModeLayout>
  );
};

export default ParentModePage;
