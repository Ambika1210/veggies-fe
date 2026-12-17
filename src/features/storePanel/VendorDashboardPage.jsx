import React, { useState, useEffect } from 'react';
import { Store, MapPin, Phone } from 'lucide-react';
import VendorLayout from './VendorLayout';

const VendorDashboardPage = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const vendor = user?.vendor;

  return (
    <VendorLayout>
      <div className="space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#F0FDF4] text-[#15803D] border border-emerald-200 flex items-center justify-center">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">
                {vendor?.store_name || 'Vendor Dashboard'}
              </h2>
              <p className="text-xs text-slate-500">
                Vendor ID: #{user?.vendor_id || vendor?.id || '—'}
              </p>
            </div>
          </div>

          {vendor && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#15803D] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Address</p>
                  <p className="font-semibold text-[#0F172A]">
                    {vendor.store_address}, {vendor.city} {vendor.pincode ? `- ${vendor.pincode}` : ''}
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#15803D] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Contact Phone</p>
                  <p className="font-semibold text-[#0F172A]">{vendor.contact_phone || '—'}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </VendorLayout>
  );
};

export default VendorDashboardPage;
