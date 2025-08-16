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
import Button from "../../components/ui/Button";

// UserInfo 인터페이스는 사용되지 않아 제거

interface Settings {
  // bgMusic: boolean;
  // soundEffects: boolean;
  namePublic: boolean;
}

// This component must be rendered *inside* ParentModeLayout so useEdit() works.
const ParentModePageContent: React.FC = () => {
  const { isEditing } = useEdit();
  const {
    isBgMusicEnabled,
    isSoundEffectsEnabled,
    toggleBgMusic,
    toggleSoundEffects,
  } = useAudio();

  const [settings, setSettings] = useState<Settings>({
    // bgMusic: true,
    // soundEffects: false,
    namePublic: true,
  });

  const [name, setName] = useState<string>("");
  const [nickname, setNickname] = useState<string>("");
  const [birthYear, setBirthYear] = useState<string>("");
  const [birthMonth, setBirthMonth] = useState<string>("");
  const [birthDay, setBirthDay] = useState<string>("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await UserService.getMyProfile();
        setName(profile.userName || "");
        setNickname(profile.nickname || "");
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

  const toggleSetting = (key: keyof Settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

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
      window.location.replace("/my/room");
    }
  };

  return (
    <div className={styles.container}>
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
                onChange={(e) => setName(e.target.value)}
                style={{ width: "153px" }}
                disabled={!isEditing}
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
            <div>
              <NicknameInput
                id="parent-nickname"
                name="parentNickname"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                style={{ width: "153px" }}
                disabled={!isEditing}
              />
            </div>

            <div className={styles.cellLarge}>
              <Caption>이야기 친구</Caption>
            </div>

            <RoundedPurpleButton
              label="중복 확인"
              style={{
                marginLeft: 30,
                visibility: isEditing ? "visible" : "hidden",
              }}
            />
          </div>

          <div className={styles.duplicateText}>
            해당 별명은 이미 사용중입니다.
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

          <div
            className="toggle-item"
            style={{ alignItems: "center", display: "flex" }}
          >
            <H4White className="toggle-label">실명 공개</H4White>
            <OnOffButton
              onClick={() => toggleSetting("namePublic")}
              label={settings.namePublic ? "ON" : "OFF"}
            />
          </div>
        </div>
      </section>

      <section
        className="action-buttons"
        style={{ alignItems: "center", display: "flex" }}
      >
        {/* <SettingButton label="금칙어 설정" to="/parent-mode/filtering" /> */}
        <Button onClick={handleLogout} variant="secondary" size="medium">
          로그아웃
        </Button>
        <SettingButton label="비밀번호 재설정" to="/parent-mode/password" />
        <SettingButton label="회원탈퇴" to="/parent-mode/delete-account" />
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
