import React, { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';

const StoreFormDrawer = ({ isOpen, onClose, editingStore, saving, onSave }) => {
  const [form, setForm] = useState({
    store_name: '',
    store_address: '',
    city: 'Delhi',
    pincode: '',
    contact_phone: '',
    commission_rate: '10',
    is_open: true,
  });

  useEffect(() => {
    if (isOpen) {
      if (editingStore) {
        setForm({
          store_name: editingStore.store_name || '',
          store_address: editingStore.store_address || '',
          city: editingStore.city || 'Delhi',
          pincode: editingStore.pincode || '',
          contact_phone: editingStore.contact_phone || '',
          commission_rate: editingStore.commission_rate ?? '10',
          is_open: editingStore.is_open ?? true,
        });
      } else {
        setForm({
          store_name: '',
          store_address: '',
          city: 'Delhi',
          pincode: '',
          contact_phone: '',
          commission_rate: '10',
          is_open: true,
        });
      }
    }
  }, [isOpen, editingStore]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSave(
      {
        store_name: form.store_name.trim(),
        store_address: form.store_address.trim(),
        city: form.city.trim() || 'Delhi',
        pincode: form.pincode.trim() || null,
        contact_phone: form.contact_phone.trim() || null,
        commission_rate: Number(form.commission_rate) || 10,
        is_open: form.is_open,
      },
      editingStore
    );
    if (ok) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col z-10">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0F172A]">
            {editingStore ? 'Edit Store' : 'Add New Store'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Store Name *</label>
            <input
              type="text"
              required
              value={form.store_name}
              onChange={(e) => setForm({ ...form, store_name: e.target.value })}
              placeholder="e.g. Kisan Fresh Mandi"
              className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Store Address *</label>
            <input
              type="text"
              required
              value={form.store_address}
              onChange={(e) => setForm({ ...form, store_address: e.target.value })}
              placeholder="Shop 12, Azadpur Mandi"
              className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Pincode</label>
              <input
                type="text"
                value={form.pincode}
                onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Phone</label>
            <input
              type="tel"
              value={form.contact_phone}
              onChange={(e) => setForm({ ...form, contact_phone: e.target.value })}
              placeholder="9876543210"
              className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D]"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{editingStore ? 'Save Changes' : 'Create Store'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StoreFormDrawer;
