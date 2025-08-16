import React, { useState } from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import {
  BackButton,
  HomeButton,
  EditButton,
  SaveButton,
} from "../ui/HeaderButtons";
import BackgroundLayout from "./core-layouts/BackgroundLayout";
import OnboardingBg from "../../assets/backgrounds/ui/OnboardingBackground.png";
import { EditProvider } from "../../contexts/EditContext";

type ParentModeLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string;
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
  showEditButton?: boolean;
};

const ParentModeLayout: React.FC<ParentModeLayoutProps> = ({
  children,
  pageTitle,
  leftSidebar,
  rightSidebar,
  footerItems,
  showEditButton = true,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [saveHandler, setSaveHandler] = useState<
    (() => Promise<boolean> | boolean) | undefined
  >(undefined);
  const toggleEdit = () => setIsEditing((prev) => !prev);

  const headerLeft = <BackButton />;
  const headerCenter = pageTitle;
  const headerRight = (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      {showEditButton && !isEditing && (
        <EditButton isEditing={false} onToggle={toggleEdit} />
      )}
      {showEditButton && isEditing && (
        <SaveButton
          onSave={async () => {
            if (saveHandler) {
              const ok = await Promise.resolve(saveHandler());
              if (ok) setIsEditing(false);
            }
          }}
        />
      )}
      <HomeButton />
    </div>
  );

  return (
    <EditProvider
      value={{
        isEditing,
        setIsEditing,
        toggleEdit,
        saveHandler,
        setSaveHandler,
      }}
    >
      <div className="parent-mode-background">
        <BackgroundLayout
          overlay={true}
          backgroundImage={OnboardingBg}
          overlayOpacity={0.3}
        >
          <BaseLayout
            headerLeft={headerLeft}
            headerCenter={headerCenter}
            headerRight={headerRight}
            leftSidebar={leftSidebar}
            rightSidebar={rightSidebar}
            footerItems={footerItems}
            hideFooter={true}
          >
            {children}
          </BaseLayout>
        </BackgroundLayout>
      </div>
    </EditProvider>
  );
};

export default ParentModeLayout;
