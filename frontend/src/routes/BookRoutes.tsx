// src/routes/BookRoutes.tsx
import { Routes, Route } from "react-router-dom";
import BookDetailPage from "../pages/books/BookDetailPageNew.tsx";

export default function BookRoutes() {
  return (
    <Routes>
      {/* /book/:bookId */}
      <Route path="/:bookId" element={<BookDetailPage />} />
    </Routes>
  );
}
