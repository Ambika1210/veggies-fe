import React from 'react';
import { User, Mail, Shield, Store, LogOut } from 'lucide-react';

const VendorProfileModal = ({ isOpen, onClose, user, storeName, onLogout }) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute right-0 top-12 z-50 w-64 bg-white rounded-xl border border-slate-200 shadow-lg p-4 space-y-3">
        <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
          <div className="w-9 h-9 rounded-full bg-[#15803D]/10 text-[#15803D] flex items-center justify-center shrink-0">
            <User className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#0F172A] truncate">{user?.name || 'User'}</p>
            <p className="text-[11px] text-slate-500 truncate">{user?.role || 'ADMIN'}</p>
          </div>
        </div>

        <div className="space-y-2 text-xs">
          {user?.email && (
            <div className="flex items-center gap-2 text-slate-600">
              <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{user.email}</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-slate-600">
            <Shield className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>{user?.role || 'ADMIN'}</span>
          </div>
          {storeName && (
            <div className="flex items-center gap-2 text-slate-600">
              <Store className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{storeName}</span>
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-rose-600 hover:bg-rose-50 text-xs font-semibold transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default VendorProfileModal;
