import { Routes, Route } from 'react-router-dom';
import UserManagementPage from '../pages/UserManagement';

const UserManagementRoutes = () => {
  return (
    <Routes>
      <Route path="admin" element={<UserManagementPage />} />
    </Routes>
  );
};

export default UserManagementRoutes;