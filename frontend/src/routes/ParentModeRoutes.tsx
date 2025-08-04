import { Routes, Route } from "react-router-dom";
import ParentModePage from "../pages/parent-mode/ParentModePage";
import FilteringPage from "../pages/parent-mode/FilteringPage";
import SetPasswordPage from "../pages/parent-mode/SetPasswordPage";
import DeleteAccount from "../pages/parent-mode/DeleteAccount";
import Goodbye from "../pages/parent-mode/Goodbye";

export default function ParentModeRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ParentModePage />} />
      <Route path="/filtering" element={<FilteringPage />} />
      <Route path="/password" element={<SetPasswordPage />} />
      <Route path="/delete-account" element={<DeleteAccount />} />
      <Route path="/goodbye" element={<Goodbye />} />
    </Routes>
  );
}
