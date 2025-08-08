import React from "react";
import { useParams } from "react-router-dom";
import MyProfileBackGround from "../../assets/backgrounds/ui/MyProfileBackGround.png";
// import BackgroundLayout from "../../components/layouts/core-layouts/BackgroundLayout";


// const dummyBookData: Record<string, { title: string; date: string; author: string; summary: string }> = {};
// for (let i = 1; i <= 20; i++) {
//   dummyBookData[i] = {
//     title: "해적선을 타자",
//     date: "2025년 7월 24일",
//     author: ["허재은", "공윤서", "오혜윤", "최원민"][i % 4],
//     summary: `더미 책 ${i}의 요약입니다. 멋진 해적이 되어 바다를 누비는 이야기!`,
//   };
// }

// const BookDetailPage: React.FC = () => {
//   const { bookId } = useParams<{ bookId: string }>();
//   const book = dummyBookData[bookId ?? "1"] || dummyBookData[1];

//   return (
//     <BackgroundLayout backgroundImage={MyProfileBackGround} overlay overlayOpacity={0.2}>
//       <div
//         style={{
//           minHeight: "100vh",
//           padding: "80px 0 0 0",
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//         }}
//       >
//         <div
//           style={{
//             width: 700,
//             background: "#fff",
//             borderRadius: 16,
//             boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
//             padding: 48,
//             margin: "0 auto",
//             textAlign: "center",
//           }}
//         >
//           <h2 style={{ fontFamily: "Cafe24 Ssurround", fontWeight: 700 }}>{book.title}</h2>
//           <p style={{ color: "#888" }}>{book.date} | {book.author}</p>
//           <div style={{ margin: "32px 0", fontSize: 20 }}>{book.summary}</div>
//         </div>
//       </div>
//     </BackgroundLayout>
//   );
// };

// export default BookDetailPage;


const BookDetailPage: React.FC = () => {
  const { bookId } = useParams<{ bookId: string }>();

  // 실제 데이터 연동 전이므로 더미 데이터
  return (
    <div
      style={{
        minHeight: "100vh",
        minWidth: "100vw",
        background: `url(${MyProfileBackground}) center center / cover no-repeat fixed`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.9)",
          padding: "48px",
          borderRadius: "16px",
          minWidth: 420,
        }}
      >
        <h2>책 상세 페이지</h2>
        <p>Book ID: {bookId}</p>
        {/* 실제 상세 정보 등은 추후 연동 */}
      </div>
    </div>
  );
};

export default BookDetailPage;
