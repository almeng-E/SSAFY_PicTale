import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import page components
import UserManagementPage from '../pages/UserManagement'
const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/user-management" element={<UserManagementPage />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;