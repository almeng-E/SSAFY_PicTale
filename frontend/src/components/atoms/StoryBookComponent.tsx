import React from "react";
import "./StoryBookComponent.css";
import StoryBookBgUrl from "../../assets/backgrounds/ui/StoryBook.svg";

interface StoryBookComponentProps {
  className?: string;
  leftPage?: React.ReactNode;
  rightPage?: React.ReactNode;
  bottomSection?: React.ReactNode;
}

const StoryBookComponent: React.FC<StoryBookComponentProps> = ({
  className,
  leftPage,
  rightPage,
  bottomSection,
}) => {
  return (
    <div className={`storybook-container ${className || ""}`}>
      {/* 배경 이미지 */}
      <img
        src={StoryBookBgUrl}
        alt="StoryBook Background"
        className="storybook-background"
      />

      {/* 컨텐츠 영역 - 4:1 비율로 분할 */}
      <div className="storybook-content">
        {/* 상단 4 영역 - 1:1로 2분할 */}
        <div className="storybook-top-section">
          <div className="storybook-page storybook-page-left">
            <div className="storybook-page-inner">
              {leftPage || <div>왼쪽 페이지</div>}
            </div>
          </div>
          <div className="storybook-page storybook-page-right">
            <div className="storybook-page-inner">
              {rightPage || <div>오른쪽 페이지</div>}
            </div>
          </div>
        </div>

        {/* 하단 1 영역 */}
        <div className="storybook-bottom-section">{bottomSection}</div>
      </div>
    </div>
  );
};

export default StoryBookComponent;
