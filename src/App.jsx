import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import VendorLayout from './features/storePanel/core/VendorLayout';
import StoreDashboardPage from './features/storePanel/dashboard/StoreDashboardPage';
import StoreProductsPage from './features/storePanel/products/StoreProductsPage';
import LoginPage from './features/auth/pages/LoginPage';
import StoreManagementPage from './features/superAdmin/storeManagement/StoreManagementPage';
import Unauthorised from './utils/Unauthorised';
import ProtectedRoute from './components/ProtectedRoute';
import { ToastProvider } from './components/ui/ToastContext';
import StoreOrdersPage from "./features/storePanel/orders/StoreOrdersPage"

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
            element={
              <ProtectedRoute allowedRole={["ADMIN", "SUPER_ADMIN"]}>
                <VendorLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/vendor-dashboard" element={<StoreDashboardPage />} />
            <Route path="/vendor-products" element={<StoreProductsPage />} />
            <Route path="/store-orders" element={<StoreOrdersPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
