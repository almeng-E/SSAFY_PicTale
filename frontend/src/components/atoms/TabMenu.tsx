import React from "react";
import "./TabMenu.css";

interface TabMenuProps {
  setSort?: (sort: "popular" | "latest" | "following") => void;
}

const tabs = [
  { label: "인기순", value: "popular" },
  { label: "최신순", value: "latest" },
  { label: "친구책", value: "following" },
];

const TabMenu: React.FC<TabMenuProps> = ({ setSort }) => {
  const [activeTab, setActiveTab] = React.useState("popular");

  const handleTabClick = (tabValue: string) => {
    setActiveTab(tabValue);
    if (setSort) setSort(tabValue as "popular" | "latest" | "following");
  };

  return (
    <div className="tab-container">
      {tabs.map((tab, idx) => (
        <React.Fragment key={tab.value}>
          <span
            className={`tab-item ${activeTab === tab.value ? "active" : ""}`}
            onClick={() => handleTabClick(tab.value)}
          >
            {tab.label}
          </span>
          {idx < tabs.length - 1 && <span className="divider">|</span>}
        </React.Fragment>
      ))}
    </div>
  );
};

export default TabMenu;