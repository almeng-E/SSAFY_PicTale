import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/TEST_PAGES/Home";
import Focus from "./pages/TEST_PAGES/Focus";
import Center from "./pages/TEST_PAGES/Center";
import BlankPage from "./pages/TEST_PAGES/BlankPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/test-page/home" element={<Home />} />
        <Route path="/test-page/focus" element={<Focus />} />
        <Route path="/test-page/center" element={<Center />} />
        <Route path="/test-page/blank" element={<BlankPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
