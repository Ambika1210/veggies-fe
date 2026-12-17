import React, { useState } from 'react';
import { Plus, Search, AlertCircle } from 'lucide-react';
import VendorLayout from '../VendorLayout';
import { useProducts } from './hooks/useProducts';
import ProductTable from './components/ProductTable';
import ProductFormDrawer from './components/ProductFormDrawer';

const StoreProductsPage = () => {
  const {
    products,
    loading,
    error,
    search,
    setSearch,
    saving,
    createProduct,
    updateProduct,
    deleteProduct,
    toggleAvailability,
  } = useProducts();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  return (
    <VendorLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A]">Products</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Add and manage your store products, prices, and stock.
            </p>
          </div>
          <button
            onClick={() => {
              setEditingProduct(null);
              setDrawerOpen(true);
            }}
            className="inline-flex items-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white px-4 py-2.5 text-sm font-semibold rounded-xl shadow-xs transition cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="relative max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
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

        <ProductTable
          products={products}
          loading={loading}
          onEdit={(p) => {
            setEditingProduct(p);
            setDrawerOpen(true);
          }}
          onDelete={deleteProduct}
          onToggle={toggleAvailability}
        />
      </div>

      <ProductFormDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        editingProduct={editingProduct}
        saving={saving}
        onCreate={createProduct}
        onUpdate={updateProduct}
      />
    </VendorLayout>
  );
};

export default StoreProductsPage;
