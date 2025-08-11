import React, { useState } from "react";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";
import { Caption, H4White, Label } from "../../components/atoms/Typography";
import OnOffButton from "../../components/atoms/OnOffButton";
import SettingButton from "../../components/atoms/SettingButton";
import "../../styles/ParentModePage.module.css";

interface UserInfo {
  name: string;
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  nickname: string;
}

interface Settings {
  bgMusic: boolean;
  soundEffects: boolean;
  namePublic: boolean;
}

const ParentModePage: React.FC = () => {
    const [settings, setSettings] = useState<Settings>({
    bgMusic: true,
    soundEffects: false,
    namePublic: true
  });

  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);

  // 임시 사용자 정보 (실제로는 props나 context에서 가져올 것)
  const userInfo: UserInfo = {
    name: 'ㅇㅇㅇ',
    birthYear: 2020,
    birthMonth: 5,
    birthDay: 5,
    nickname: 'ㅇㅇ'
  };

  const toggleSetting = (key: keyof Settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleLogout = () => {
    // 로그아웃 처리
    console.log('로그아웃');
  };


  return (
    <ParentModeLayout pageTitle="보호자 모드">
      <div className="parent-mode-content" >
        <Label className="page-title">보호자 모드</Label>
        {/* 사용자 정보 */}
        <section className="user-info-section">
          <div className="info-row" style={{ alignItems: "center", display: "flex" }}>
            <Caption className="info-label">이름</Caption>
            <div className="info-value">{userInfo.name}</div>
          </div>

          <div className="info-row" style={{ alignItems: "center", display: "flex" }}>
            <Caption className="info-label">생년월일</Caption>
            <div className="info-value">{userInfo.birthYear}</div>
            <Caption className="info-label">년</Caption>
            <div className="info-value">{userInfo.birthMonth}</div>
            <Caption className="info-label">월</Caption>
            <div className="info-value">{userInfo.birthDay}</div>
            <Caption className="info-label">일</Caption>
          </div>

          <div className="info-row" style={{ alignItems: "center", display: "flex" }}>
            <Caption className="info-label">별명</Caption>
            <div className="info-value">{userInfo.nickname}</div>
            <Caption className="info-label">이야기 친구</Caption>
          </div>
        </section>

        {/* 설정 토글 버튼들 */}
        <section className="settings-section">
          <div className="toggle-group" style={{ alignItems: "center", display: "flex" }}>
            <div className="toggle-item" style={{ alignItems: "center", display: "flex" }}>
              <H4White className="toggle-label">배경음악</H4White>
              <OnOffButton 
                className={`toggle-btn ${settings.bgMusic ? 'on' : 'off'}`}
                onClick={() => toggleSetting('bgMusic')}
              >
                {settings.bgMusic ? 'ON' : 'OFF'}
              </OnOffButton>
            </div>

            <div className="toggle-item" style={{ alignItems: "center", display: "flex" }}>
              <H4White className="toggle-label">효과음</H4White>
              <OnOffButton 
                className={`toggle-btn ${settings.soundEffects ? 'on' : 'off'}`}
                onClick={() => toggleSetting('soundEffects')}
              >
                {settings.soundEffects ? 'ON' : 'OFF'}
              </OnOffButton>
            </div>

            <div className="toggle-item" style={{ alignItems: "center", display: "flex" }}>
              <H4White className="toggle-label">실명 공개</H4White>
              <OnOffButton 
                className={`toggle-btn ${settings.namePublic ? 'on' : 'off'}`}
                onClick={() => toggleSetting('namePublic')}
              >
                {settings.namePublic ? 'ON' : 'OFF'}
              </OnOffButton>
            </div>
          </div>
        </section>

        {/* 하단 액션 버튼들 */}
        <section className="action-buttons" style={{ alignItems: "center", display: "flex" }}>
          <SettingButton 
          label="금칙어 설정"
          type="link"
          to="/parent-mode/filtering"
          className="action-btn" />
          <SettingButton 
          label="로그아웃"
          className="action-btn"
          onClick={handleLogout} />
          <SettingButton 
          label="비밀번호 재설정"
          type="link"
          to="/parent-mode/password"
          className="action-btn" />
          <SettingButton 
          label="회원탈퇴"
          type="link"
          to="/parent-mode/delete-account"
          className="action-btn" />
        </section>

      </div>
    </ParentModeLayout>
  );
};

export default ParentModePage;
