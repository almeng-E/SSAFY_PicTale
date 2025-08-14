// src/routes/BookRoutes.tsx
import { Routes, Route } from "react-router-dom";
import BookDetailPage from "../pages/books/BookDetailPageNew.tsx";
import { BookDetailProvider } from "../contexts/BookDetailProvider";
import { useParams } from "react-router-dom";

// BookDetailPage를 Provider로 감싸는 래퍼 컴포넌트
function BookDetailPageWrapper() {
  const { bookId } = useParams<{ bookId: string }>();
  console.log("📍 useParams raw:", bookId);

  const taleId = parseInt(bookId || "0", 10);

  console.log("🔍 BookRoutes - bookId:", bookId, "taleId:", taleId);

  return (
    <BookDetailProvider taleId={taleId}>
      <BookDetailPage />
    </BookDetailProvider>
  );
}

export default function BookRoutes() {
  return (
    <Routes>
      {/* /book/:bookId */}
      <Route path="/:bookId" element={<BookDetailPageWrapper />} />
    </Routes>
  );
}
