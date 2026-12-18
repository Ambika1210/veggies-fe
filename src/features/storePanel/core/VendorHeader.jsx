import React, { useState } from 'react';
import { LogOut, Loader2, User } from 'lucide-react';
import VendorProfileModal from './VendorProfileModal';

const VendorHeader = ({
  user,
  isImpersonating,
  switchingBack,
  onSwitchBack,
  onLogout,
}) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const storeName = user?.vendor?.store_name || 'Vendor Store';

  return (
    <>
      <header className="h-16 bg-white border border-slate-200 rounded-2xl shadow-xs px-6 flex items-center justify-end">
        <div className="flex items-center gap-3">
          {isImpersonating && (
            <button
              onClick={onSwitchBack}
              disabled={switchingBack}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer transition disabled:opacity-60"
            >
              {switchingBack && <Loader2 className="w-3 h-3 animate-spin" />}
              <span>Back to Super Admin</span>
            </button>
          )}

          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              title="Profile"
              className="w-9 h-9 rounded-full bg-[#15803D]/10 text-[#15803D] hover:bg-[#15803D]/20 border border-[#15803D]/20 flex items-center justify-center transition cursor-pointer"
            >
              <User className="w-4 h-4" />
            </button>

            <VendorProfileModal
              isOpen={profileOpen}
              onClose={() => setProfileOpen(false)}
              user={user}
              storeName={storeName}
              onLogout={onLogout}
            />
          </div>

          <button
            onClick={onLogout}
            className="md:hidden p-2 text-slate-600 hover:text-rose-600 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>
    </>
  );
};

export default VendorHeader;
