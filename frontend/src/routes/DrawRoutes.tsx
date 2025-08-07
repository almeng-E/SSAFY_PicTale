import { Routes, Route } from "react-router-dom";
import DrawSelectPage from "../pages/draw/DrawSelectPage";
import DrawCharaterPage from "../pages/draw/DrawCharacterPage";
import DrawObjectPage from "../pages/draw/DrawObjectPage";
import DrawActionPage from "../pages/draw/DrawActionPage";
import DrawEmotionPage from "../pages/draw/DrawEmotionPage";
import WordCanvasPage from "../pages/draw/WordCanvasPage";

export default function DrawRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DrawSelectPage />} />
      <Route path="/select" element={<DrawSelectPage />} />
      <Route path="/character" element={<DrawCharaterPage />} />
      <Route path="/object" element={<DrawObjectPage />} />
      <Route path="/action" element={<DrawActionPage />} />
      <Route path="/emotion" element={<DrawEmotionPage />} />
      <Route path="/canvas/:wordId" element={<WordCanvasPage />} />
    </Routes>
  );
}
