import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Store, LayoutDashboard, Package, LogOut, ArrowLeft, Loader2 } from 'lucide-react';
import { useImpersonation } from '../impersonation/hooks/useImpersonation';

const VendorLayout = ({ children }) => {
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

  const handleBackToSuperAdmin = async () => {
    if (switchingBack) return;
    setSwitchingBack(true);
    try {
      const data = await switchBackApi();
      if (data?.success && data?.data) {
        const { token, user: superAdminUser } = data.data;
        localStorage.setItem('token', JSON.stringify(token));
        localStorage.setItem('role', JSON.stringify(superAdminUser.role));
        localStorage.setItem('user', JSON.stringify(superAdminUser));
        navigate('/admin/stores');
      }
    } catch (err) {
      console.error('Switch back failed:', err);
    } finally {
      setSwitchingBack(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const storeName = user?.vendor?.store_name || 'Vendor Store';
  const isImpersonating = Boolean(user?.is_impersonating);

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#0F172A]">
      {/* Store Sidebar */}
      <aside className="hidden md:flex w-64 flex-col bg-[#123C2C] text-white shrink-0">
        <div className="h-16 flex items-center gap-2.5 px-4 border-b border-white/10">
          <div className="w-9 h-9 rounded-lg bg-[#15803D] flex items-center justify-center shrink-0">
            <Store className="w-5 h-5 text-white" />
          </div>
          <div className="truncate">
            <span className="text-sm font-bold block truncate">{storeName}</span>
            <span className="text-[10px] text-emerald-300/80 uppercase tracking-wider">
              Store Panel
            </span>
          </div>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          <NavLink
            to="/vendor-dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                isActive ? 'bg-[#15803D] text-white' : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </NavLink>
          <NavLink
            to="/vendor-products"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                isActive ? 'bg-[#15803D] text-white' : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Package className="w-5 h-5" />
            <span>Products</span>
          </NavLink>
        </nav>

        <div className="p-3 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-emerald-100/80 hover:bg-rose-500/20 hover:text-rose-200 transition cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
          <h1 className="text-lg font-bold text-[#0F172A]">{storeName}</h1>
          <div className="flex items-center gap-3">
            {isImpersonating && (
              <button
                onClick={switchBack}
                disabled={switchingBack}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#15803D] bg-[#F0FDF4] hover:bg-emerald-100 border border-emerald-200 rounded-lg cursor-pointer transition disabled:opacity-60"
              >
                {switchingBack ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <ArrowLeft className="w-3.5 h-3.5" />
                )}
                <span>Back to Super Admin</span>
              </button>
            )}
            <span className="text-xs font-semibold text-slate-600">
              {user?.name} ({user?.role})
            </span>
            <button
              onClick={handleLogout}
              className="md:hidden p-2 text-slate-600 hover:text-rose-600 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>
        <main className="flex-1 p-6 max-w-6xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};

export default VendorLayout;
