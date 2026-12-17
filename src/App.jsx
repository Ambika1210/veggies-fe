import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import StoreDashboardPage from './features/storePanel/StoreDashboardPage';
import StoreProductsPage from './features/storePanel/products/StoreProductsPage';
import LoginPage from './features/auth/pages/LoginPage';
import StoreManagementPage from './features/superAdmin/storeManagement/StoreManagementPage';
import Unauthorised from './utils/Unauthorised';
import ProtectedRoute from './components/ProtectedRoute';
import { ToastProvider } from './components/ui/ToastContext';

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/unauthorised" element={<Unauthorised />} />
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Universal Login */}
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/admin/stores"
            element={
              <ProtectedRoute allowedRole={["SUPER_ADMIN"]}>
                <StoreManagementPage />
              </ProtectedRoute>
            }
          />

          {/* Store Panel (Client) */}
          <Route
            path="/vendor-dashboard"
            element={
              <ProtectedRoute allowedRole={["ADMIN", "SUPER_ADMIN"]}>
                <StoreDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendor-products"
            element={
              <ProtectedRoute allowedRole={["ADMIN", "SUPER_ADMIN"]}>
                <StoreProductsPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
