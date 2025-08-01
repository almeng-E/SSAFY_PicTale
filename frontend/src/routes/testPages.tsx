import { Routes, Route } from "react-router-dom";

import Home from "../pages/TEST_PAGES/Home";
import Focus from "../pages/TEST_PAGES/Focus";
import Center from "../pages/TEST_PAGES/Center";
import BlankPage from "../pages/TEST_PAGES/BlankPage";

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
