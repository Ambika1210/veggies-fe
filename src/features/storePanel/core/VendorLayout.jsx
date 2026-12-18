import React, { useState, useEffect } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import { useImpersonation } from '../../impersonation/hooks/useImpersonation';
import VendorSidebar from './VendorSidebar';
import VendorHeader from './VendorHeader';

const VendorLayout = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const { switchingBack, switchBack } = useImpersonation();

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const storeName = user?.vendor?.store_name || 'Vendor Store';
  const isImpersonating = Boolean(user?.is_impersonating);

  return (
    <div className="min-h-screen flex gap-3 p-3 bg-[#F8FAFC] text-[#0F172A]">
      <VendorSidebar storeName={storeName} onLogout={handleLogout} />

      <div className="flex-1 flex flex-col gap-3 min-w-0">
        <VendorHeader
          user={user}
          isImpersonating={isImpersonating}
          switchingBack={switchingBack}
          onSwitchBack={switchBack}
          onLogout={handleLogout}
        />
        <main className="flex-1 p-4 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default VendorLayout;
