import React from "react";

interface FeedCardProps {
  imageUrl: string;
  title: string;
  date: string;
  author: string;
  width?: number;
  height?: number;
}

const FeedCard: React.FC<FeedCardProps> = ({
  imageUrl,
  title,
  date,
  author,
  width = 426,
  height = 284,
}) => (
  <div
    style={{
      width,
      height,
      backgroundImage: `url(${imageUrl})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      border: "10px solid #fff",
      boxShadow: "0px 4px 4px rgba(0,0,0,0.25)",
      borderRadius: 10,
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      alignItems: "flex-start",
      margin: "0 auto",
      padding: 0,
    }}
  >
    {/* 제목 */}
    <div style={{
      margin: "20px 0 0 20px",
      fontFamily: "'Cafe24 Ssurround', sans-serif",
      fontWeight: 700,
      fontSize: 24,
      lineHeight: "17px",
      color: "#fff",
      border: "3px solid #7710A2",
      padding: "7px 20px 7px 20px",
      background: "rgba(119,16,162,0.38)",
      borderRadius: "7px",
      display: "flex",
      alignItems: "center",
      boxSizing: "border-box",
    }}>
      {title}
    </div>
    {/* 저자/날짜 */}
    <div style={{
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      position: "absolute",
      bottom: 18,
      left: 0,
      padding: "0 24px",
      boxSizing: "border-box",
      gap: 16,
    }}>
      {/* 날짜 */}
      <span style={{
        fontFamily: "'Cafe24 Ssurround', sans-serif",
        fontWeight: 700,
        fontSize: 20,
        lineHeight: "17px",
        color: "#fff",
        border: "3px solid #7710A2",
        padding: "4px 18px",
        borderRadius: "7px",
        background: "rgba(119,16,162,0.38)",
        display: "flex",
        alignItems: "center",
        boxSizing: "border-box",
      }}>
        {date}
      </span>
      {/* 저자 */}
      <span style={{
        fontFamily: "'Cafe24 Ssurround', sans-serif",
        fontWeight: 700,
        fontSize: 20,
        lineHeight: "17px",
        color: "#fff",
        border: "3px solid #7710A2",
        padding: "4px 18px",
        borderRadius: "7px",
        background: "rgba(119,16,162,0.38)",
        display: "flex",
        alignItems: "center",
        boxSizing: "border-box",
      }}>
        {author}
      </span>
    </div>
  </div>
);

export default FeedCard;
