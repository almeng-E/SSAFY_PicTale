import React, { useState } from "react";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";
import { Caption, H4White, TitleS } from "../../components/atoms/Typography";
import OnOffButton from "../../components/atoms/OnOffButton";
import SettingButton from "../../components/atoms/SettingButton";
import styles from "../../styles/ParentModePage.module.css";
import { BirthdateSelect, NameInput, NicknameInput } from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import { useEdit } from "../../contexts/EditContext";
import { useAudio } from "../../contexts/AudioContext";

interface UserInfo {
  name: string;
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  nickname: string;
}

interface Settings {
  // bgMusic: boolean;
  // soundEffects: boolean;
  namePublic: boolean;
}

// This component must be rendered *inside* ParentModeLayout so useEdit() works.
const ParentModePageContent: React.FC = () => {
  const { isEditing } = useEdit();
  const { isBgMusicEnabled, isSoundEffectsEnabled, toggleBgMusic, toggleSoundEffects } = useAudio();

  const [settings, setSettings] = useState<Settings>({
    // bgMusic: true,
    // soundEffects: false,
    namePublic: true,
  });

  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);

  // 임시 사용자 정보 (실제론 API/props로 가져오세요)
  const userInfo: UserInfo = {
    name: "ㅇㅇㅇ",
    birthYear: 2020,
    birthMonth: 5,
    birthDay: 5,
    nickname: "ㅇㅇ",
  };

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
    console.log("로그아웃");
  };

  return (
    <div className={styles.container}>
      <div>
        <div className="page-title" style={{ marginBottom: 50 }}>
          <TitleS className={styles.title}>보호자 모드</TitleS>
        </div>    
      
        <div className={styles.rowContainer}>
          <div className={styles.row} style={{ marginBottom: 25, marginTop: 25 }}>
            <div className={styles.cellSmall}>
              <Caption>이름</Caption>
            </div>
            <div>
              <NameInput style={{ width: "153px" }} disabled={!isEditing} />
            </div>
          </div>

          <div className={styles.row} style={{ marginBottom: 25, marginTop: 25 }}>
            <div className={styles.cellSmall}>
              <Caption>생년월일</Caption>
            </div>
            <div>
              <BirthdateSelect disabled={!isEditing} />
            </div>
          </div>

          <div className={styles.row} style={{ marginBottom: 25, marginTop: 25 }}>
            <div className={styles.cellSmall}>
              <Caption>별명</Caption>
            </div>
            <div>
              <NicknameInput style={{ width: "153px" }} disabled={!isEditing} />
            </div>

            <div className={styles.cellLarge}>
              <Caption>이야기 친구</Caption>
            </div>

            <RoundedPurpleButton
              label="중복 확인"
              type="button"
              className={styles.duplicateCheckButton}
              style={{
                marginLeft: 30,
                visibility: isEditing ? "visible" : "hidden",
              }}
            />
          </div>

          <div className={styles.duplicateText}>해당 별명은 이미 사용중입니다.</div>
        </div>
      </div>

      <section className="settings-section">
        <div className="toggle-group" style={{ alignItems: "center", display: "flex" }}>
          <div className="toggle-item" style={{ alignItems: "center", display: "flex" }}>
            <H4White className="toggle-label">배경음악</H4White>
            <OnOffButton
              className={`toggle-btn ${isBgMusicEnabled ? "ON" : "OFF"}`}
              onClick={handleBgMusicToggle}
              label={isBgMusicEnabled ? "ON" : "OFF"}
            />
          </div>

          <div className="toggle-item" style={{ alignItems: "center", display: "flex" }}>
            <H4White className="toggle-label">효과음</H4White>
            <OnOffButton
              className={`toggle-btn ${isSoundEffectsEnabled ? "ON" : "OFF"}`}
              onClick={handleSoundEffectsToggle}
              label={isSoundEffectsEnabled ? "ON" : "OFF"}
            />
          </div>

          <div className="toggle-item" style={{ alignItems: "center", display: "flex" }}>
            <H4White className="toggle-label">실명 공개</H4White>
            <OnOffButton
              className={`toggle-btn ${settings.namePublic ? "ON" : "OFF"}`}
              onClick={() => toggleSetting("namePublic")}
              label={settings.namePublic ? "ON" : "OFF"}
            />
          </div>
        </div>
      </section>

      <section className="action-buttons" style={{ alignItems: "center", display: "flex" }}>
        <SettingButton label="금칙어 설정" type="link" to="/parent-mode/filtering" className="action-btn" />
        <SettingButton label="로그아웃" className="action-btn" onClick={handleLogout} />
        <SettingButton label="비밀번호 재설정" type="link" to="/parent-mode/password" className="action-btn" />
        <SettingButton label="회원탈퇴" type="link" to="/parent-mode/delete-account" className="action-btn" />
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
