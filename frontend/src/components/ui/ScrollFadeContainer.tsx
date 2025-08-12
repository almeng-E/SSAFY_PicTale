import React, { useCallback, useEffect, useRef, useState } from "react";
import "./ScrollFadeContainer.css";

interface ScrollFadeContainerProps {
  children: React.ReactNode;
  maxHeight?: number | string; // ex) 400 | '60vh'
  direction?: "vertical" | "horizontal";
  className?: string;
  style?: React.CSSProperties;
}

const ScrollFadeContainer: React.FC<ScrollFadeContainerProps> = ({
  children,
  maxHeight = 480,
  direction = "vertical",
  className,
  style,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hideTop, setHideTop] = useState(true);
  const [hideBottom, setHideBottom] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    if (direction === "vertical") {
      setHideTop(el.scrollTop <= 0);
      setHideBottom(el.scrollTop + el.clientHeight >= el.scrollHeight - 1);
    } else {
      setHideTop(el.scrollLeft <= 0);
      setHideBottom(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
    }
  }, [direction]);

  useEffect(() => {
    update();
  }, [update]);

  return (
    <div
      className={`scroll-fade-outer ${hideTop ? "scroll-fade--hide-top" : ""} ${
        hideBottom ? "scroll-fade--hide-bottom" : ""
      } ${className ?? ""}`}
      style={style}
    >
      {/* 페이드 오버레이 (outer에 고정) */}
      {direction === "vertical" ? (
        <>
          <div className="scroll-fade__top" />
          <div className="scroll-fade__bottom" />
        </>
      ) : null}

      {/* 스크롤 영역 */}
      <div
        className="scroll-fade-container"
        ref={ref}
        onScroll={update}
        style={{
          maxHeight:
            typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
          ...(direction === "horizontal" ? { whiteSpace: "nowrap" } : {}),
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default ScrollFadeContainer;
