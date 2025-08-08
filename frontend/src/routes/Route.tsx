import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import Home from "../pages/TEST_PAGES/Home";
import Focus from "../pages/TEST_PAGES/Focus";
import Center from "../pages/TEST_PAGES/Center";
import BlankPage from "../pages/TEST_PAGES/BlankPage";
import UserManagementPage from '../pages/UserManagement/index';

const Routes = () => {
  return (
    <BrowserRouter>
      <RouterRoutes>
        <Route path="/test-page/home" element={<Home />} />
        <Route path="/test-page/focus" element={<Focus />} />
        <Route path="/test-page/center" element={<Center />} />
        <Route path="/test-page/blank" element={<BlankPage />} />
        <Route path="/Admin" element={<UserManagementPage />} />
      </RouterRoutes>
    </BrowserRouter>
  );
};

export default Routes;