import React, { useState } from 'react';
import { Store, MoreVertical, ExternalLink, UserPlus, Edit2, Trash2, Loader2 } from 'lucide-react';

const StoreTable = ({ stores, loading, switchingId, onSwitch, onCreateAdmin, onEdit, onDelete }) => {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <>
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">ID</th>
                <th className="py-3.5 px-4">Store Name</th>
                <th className="py-3.5 px-4">Address / City</th>
                <th className="py-3.5 px-4">Phone</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-slate-500">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto text-[#15803D]" />
                  </td>
                </tr>
              ) : stores.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-500">
                    <Store className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-slate-700">No stores found</p>
                  </td>
                </tr>
              ) : (
                stores.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3.5 px-4 text-xs font-semibold text-slate-500">#{s.id}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#0F172A]">{s.store_name}</td>
                    <td className="py-3.5 px-4 text-xs text-slate-600">
                      {s.store_address}, {s.city} {s.pincode ? `- ${s.pincode}` : ''}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600">{s.contact_phone || '—'}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-md text-xs font-semibold ${
                          s.is_open ? 'bg-[#F0FDF4] text-[#15803D]' : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {s.is_open ? 'Open' : 'Closed'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          if (openMenu?.store?.id === s.id) {
                            setOpenMenu(null);
                          } else {
                            const rect = e.currentTarget.getBoundingClientRect();
                            setOpenMenu({
                              store: s,
                              top: rect.bottom + 6,
                              right: window.innerWidth - rect.right,
                            });
                          }
                        }}
                        className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
                        aria-label="Store actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {openMenu && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpenMenu(null)} />
          <div
            style={{ top: openMenu.top, right: openMenu.right }}
            className="fixed w-44 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 text-left"
          >
            <button
              onClick={() => {
                const s = openMenu.store;
                setOpenMenu(null);
                onSwitch(s);
              }}
              disabled={switchingId === openMenu.store.id}
              className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#15803D] hover:bg-[#F0FDF4] cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Panel</span>
            </button>
            <button
              onClick={() => {
                const s = openMenu.store;
                setOpenMenu(null);
                onCreateAdmin(s);
              }}
              className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5 text-slate-400" />
              <span>Create Admin</span>
            </button>
            <button
              onClick={() => {
                const s = openMenu.store;
                setOpenMenu(null);
                onEdit(s);
              }}
              className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5 text-slate-400" />
              <span>Edit Store</span>
            </button>
            <div className="my-1 border-t border-slate-100" />
            <button
              onClick={() => {
                const s = openMenu.store;
                setOpenMenu(null);
                onDelete(s);
              }}
              className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Store</span>
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default StoreTable;
