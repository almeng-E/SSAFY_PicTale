import React from "react";
import "./TabMenu.css";

type SortKey = "popular" | "latest" | "following";

interface TabMenuProps {
  setSort?: (sort: SortKey) => void;
  visibleTabs?: SortKey[]; // 표시할 탭 제어 (기본: 모두 표시)
}

const DEFAULT_TABS: Array<{ label: string; value: SortKey }> = [
  { label: "인기순", value: "popular" },
  { label: "최신순", value: "latest" },
  { label: "친구책", value: "following" },
];

const TabMenu: React.FC<TabMenuProps> = ({ setSort, visibleTabs }) => {
  const allowedTabs = React.useMemo<SortKey[]>(
    () =>
      visibleTabs && visibleTabs.length > 0
        ? visibleTabs
        : DEFAULT_TABS.map((t) => t.value),
    [visibleTabs]
  );

  const tabsToRender = React.useMemo(
    () => DEFAULT_TABS.filter((t) => allowedTabs.includes(t.value)),
    [allowedTabs]
  );

  const [activeTab, setActiveTab] = React.useState<SortKey>(
    () => tabsToRender[0]?.value ?? "popular"
  );

  // visibleTabs가 변경되어 현재 활성 탭이 숨겨지면 첫 탭으로 보정
  React.useEffect(() => {
    if (!tabsToRender.find((t) => t.value === activeTab)) {
      const next = tabsToRender[0]?.value ?? "popular";
      setActiveTab(next);
    }
  }, [tabsToRender, activeTab]);

  const handleTabClick = (tabValue: SortKey) => {
    setActiveTab(tabValue);
    if (setSort) setSort(tabValue);
  };

  return (
    <div className="tab-container">
      {tabsToRender.map((tab, idx) => (
        <React.Fragment key={tab.value}>
          <span
            className={`tab-item ${activeTab === tab.value ? "active" : ""}`}
            onClick={() => handleTabClick(tab.value)}
          >
            {tab.label}
          </span>
          {idx < tabsToRender.length - 1 && <span className="divider">|</span>}
        </React.Fragment>
      ))}
    </div>
  );
};

export default TabMenu;
