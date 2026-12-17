import { useState, useEffect, useCallback } from 'react';
import { useToast } from '../../../../components/ui/ToastContext';
import {
  getAllProductsApi,
  createProductApi,
  updateProductApi,
  deleteProductApi,
} from '../api/productApi';

export const useProducts = () => {
  const { showToast } = useToast();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getAllProductsApi({ page: 1, limit: 50, search });
      if (data?.success) {
        setProducts(data.data || []);
      } else {
        setError(data?.message || 'Failed to fetch products');
      }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const createProduct = async (payload) => {
    if (saving) return false;
    setSaving(true);
    try {
      const data = await createProductApi(payload);
      if (data?.success) {
        showToast('Product added successfully');
        fetchProducts();
        return true;
      }
      showToast(data?.message || 'Failed to add product', 'error');
      return false;
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to add product', 'error');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const updateProduct = async (id, payload) => {
    if (saving) return false;
    setSaving(true);
    try {
      const data = await updateProductApi(id, payload);
      if (data?.success) {
        showToast('Product updated successfully');
        fetchProducts();
        return true;
      }
      showToast(data?.message || 'Failed to update product', 'error');
      return false;
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to update product', 'error');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const deleteProduct = async (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    try {
      const data = await deleteProductApi(product.id);
      if (data?.success) {
        showToast(`"${product.name}" deleted`);
        fetchProducts();
      }
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to delete product', 'error');
    }
  };

  const toggleAvailability = async (product) => {
    const nextStatus = !product.is_available;
    try {
      const data = await updateProductApi(product.id, { is_available: nextStatus });
      if (data?.success) {
        setProducts((prev) =>
          prev.map((p) => (p.id === product.id ? { ...p, is_available: nextStatus } : p))
        );
        showToast(`Marked as ${nextStatus ? 'In Stock' : 'Out of Stock'}`);
      }
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to update status', 'error');
    }
  };

  return {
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
  };
};
