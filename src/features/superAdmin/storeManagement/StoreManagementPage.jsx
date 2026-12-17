import React, { useState } from 'react';
import { Plus, Search, AlertCircle } from 'lucide-react';
import SuperAdminLayout from '../components/SuperAdminLayout';
import { useStores } from './hooks/useStores';
import { useImpersonation } from '../../impersonation/hooks/useImpersonation';
import StoreTable from './components/StoreTable';
import StoreFormDrawer from './components/StoreFormDrawer';
import CreateStoreAdminModal from './components/CreateStoreAdminModal';

const StoreManagementPage = () => {
  const {
    stores,
    loading,
    error,
    search,
    setSearch,
    setPage,
    saving,
    creatingAdmin,
    createStore,
    updateStore,
    deleteStore,
    createStoreAdmin,
  } = useStores();

  const { switchingId, switchToStore } = useImpersonation();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingStore, setEditingStore] = useState(null);
  const [adminModalStore, setAdminModalStore] = useState(null);

  return (
    <SuperAdminLayout
      title="Store Management"
      breadcrumbs={[{ label: 'Super Admin' }, { label: 'Store' }]}
    >
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A]">Store Management</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Create, manage, and switch into store dashboards.
            </p>
          </div>
          <button
            onClick={() => {
              setEditingStore(null);
              setDrawerOpen(true);
            }}
            className="inline-flex items-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white px-4 py-2.5 text-sm font-semibold rounded-xl shadow-xs transition cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Store</span>
          </button>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="relative max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by store name, city..."
              className="w-full pl-9 pr-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D]"
            />
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-rose-50 text-rose-700 border border-rose-200 px-4 py-3 rounded-xl text-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <StoreTable
          stores={stores}
          loading={loading}
          switchingId={switchingId}
          onSwitch={switchToStore}
          onCreateAdmin={(s) => setAdminModalStore(s)}
          onEdit={(s) => {
            setEditingStore(s);
            setDrawerOpen(true);
          }}
          onDelete={deleteStore}
        />
      </div>

      <StoreFormDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        editingStore={editingStore}
        saving={saving}
        onSave={(payload, store) => (store ? updateStore(store.id, payload) : createStore(payload))}
      />

      <CreateStoreAdminModal
        store={adminModalStore}
        onClose={() => setAdminModalStore(null)}
        creating={creatingAdmin}
        onCreate={createStoreAdmin}
      />
    </SuperAdminLayout>
  );
};

export default StoreManagementPage;
