import React from "react";

export default function NotFound() {
  return (
    <div 
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #FFB6C1 0%, #FFE4E1 50%, #E6E6FA 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
      }}
    >
      {/* 떠다니는 구름들 */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "10%",
          fontSize: "60px",
          animation: "float 6s ease-in-out infinite",
        }}
      >
        ☁️
      </div>
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "15%",
          fontSize: "40px",
          animation: "float 4s ease-in-out infinite 2s",
        }}
      >
        ☁️
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          left: "20%",
          fontSize: "50px",
          animation: "float 5s ease-in-out infinite 1s",
        }}
      >
        ⭐
      </div>

      {/* 메인 콘텐츠 컨테이너 */}
      <div
        style={{
          background: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(10px)",
          borderRadius: "40px",
          padding: "60px 80px",
          textAlign: "center",
          boxShadow: "0 20px 40px rgba(181, 104, 213, 0.2)",
          border: "4px solid #B568D5CC",
          maxWidth: "800px",
          width: "95%",
          position: "relative",
        }}
      >
        {/* 귀여운 캐릭터 */}
        <div
          style={{
            fontSize: "100px",
            marginBottom: "20px",
            animation: "bounce 2s infinite",
          }}
        >
          🐰
        </div>

        {/* 404 텍스트 - 귀여운 스타일 */}
        <h1
          style={{
            fontSize: "80px",
            fontWeight: "900",
            color: "#B568D5CC",
            margin: "0",
            marginBottom: "15px",
            textShadow: "3px 3px 0px #FFB6C1",
            transform: "rotate(-3deg)",
          }}
        >
          404
        </h1>

        {/* 에러 메시지 - 친근한 톤 */}
        <h2
          style={{
            fontSize: "28px",
            fontWeight: "700",
            color: "#8B4B9B",
            margin: "0",
            marginBottom: "20px",
          }}
        >
          어? 페이지가 숨바꼭질을 하고 있네요! 🙈
        </h2>

        {/* 설명 텍스트 - 아이들이 이해하기 쉽게 */}
        <p
          style={{
            fontSize: "18px",
            color: "#666",
            marginBottom: "30px",
            lineHeight: "1.6",
          }}
        >
          찾고 있는 페이지가 어디 갔을까요?<br />
          다른 재밌는 이야기를 찾아보러 가요! ✨
        </p>

        {/* 홈으로 돌아가기 버튼 - 귀여운 디자인 */}
        <button
          onClick={() => window.location.href = '/my/room'}
          style={{
            background: "#B568D5CC",
            color: "white",
            border: "none",
            padding: "16px 40px",
            fontSize: "18px",
            fontWeight: "600",
            borderRadius: "50px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 8px 20px rgba(181, 104, 213, 0.3)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          🏠 집으로 돌아가기
        </button>

        {/* 장식용 하트들 */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            right: "30px",
            fontSize: "25px",
            animation: "pulse 2s infinite",
          }}
        >
          💜
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            left: "30px",
            fontSize: "20px",
            animation: "pulse 2s infinite 1s",
          }}
        >
          💖
        </div>
      </div>

      {/* CSS 애니메이션 */}
      <style>
        {`
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
              transform: translateY(0);
            }
            40% {
              transform: translateY(-20px);
            }
            60% {
              transform: translateY(-10px);
            }
          }
          
          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-20px);
            }
          }
          
          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.2);
            }
          }
        `}
      </style>
    </div>
  );
}