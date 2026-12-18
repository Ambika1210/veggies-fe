import React from 'react';
import { NavLink } from 'react-router-dom';
import { Store, LayoutDashboard, Package, LogOut, ListOrdered } from 'lucide-react';

const SIDEBAR_ITEMS = [
  {
    to: '/vendor-dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    to: '/vendor-products',
    label: 'Products',
    icon: Package,
  },
  {
    to: '/store-orders',
    label: 'Orders',
    icon: ListOrdered
  }
];

const VendorSidebar = ({ storeName, onLogout }) => {
  return (
    <aside className="hidden md:flex w-64 flex-col bg-[#123C2C] text-white shrink-0 rounded-2xl shadow-xs overflow-hidden">
      <div className="h-16 flex items-center gap-2.5 px-5">
        <Store className="w-5 h-5 text-emerald-300 shrink-0" />
        <span className="text-sm font-bold truncate">{storeName}</span>
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1">
        {SIDEBAR_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${isActive
                ? 'bg-[#15803D] text-white'
                : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-3">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-emerald-100/80 hover:bg-rose-500/20 hover:text-rose-200 transition cursor-pointer"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default VendorSidebar;
