import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/TEST_PAGES/Home";
import Focus from "./pages/TEST_PAGES/Focus";
import Center from "./pages/TEST_PAGES/Center";
import BlankPage from "./pages/TEST_PAGES/BlankPage";
import IconLabelTestPage from "./pages/TEST_PAGES/IconLabelTestPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/test-page/home" element={<Home />} />
        <Route path="/test-page/focus" element={<Focus />} />
        <Route path="/test-page/center" element={<Center />} />
        <Route path="/test-page/blank" element={<BlankPage />} />
         <Route path="/test/icon-label" element={<IconLabelTestPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
