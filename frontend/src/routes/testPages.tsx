import { Routes, Route } from "react-router-dom";

import Home from "../pages/test-pages/Home";
import Focus from "../pages/test-pages/Focus";
import Center from "../pages/test-pages/Center";
import BlankPage from "../pages/test-pages/BlankPage";

export default function TestPagesRoutes() {
  return (
    <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/focus" element={<Focus />} />
      <Route path="/center" element={<Center />} />
      <Route path="/blank" element={<BlankPage />} />
    </Routes>
  );
}
