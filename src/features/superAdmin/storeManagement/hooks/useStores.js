import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../../../components/ui/ToastContext';
import {
  getAllStoresApi,
  createStoreApi,
  updateStoreApi,
  deleteStoreApi,
  createStoreAdminApi,
} from '../api/storeApi';

export const useStores = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });
  const [saving, setSaving] = useState(false);
  const [switchingId, setSwitchingId] = useState(null);
  const [creatingAdmin, setCreatingAdmin] = useState(false);

  const fetchStores = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getAllStoresApi({ page, limit: 10, search });
      if (data?.success) {
        setStores(data.data || []);
        if (data.pagination) setPagination(data.pagination);
      } else {
        setError(data?.message || 'Failed to fetch stores');
      }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to fetch stores');
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    fetchStores();
  }, [fetchStores]);

  const createStore = async (payload) => {
    if (saving) return false;
    setSaving(true);
    try {
      const data = await createStoreApi(payload);
      if (data?.success) {
        showToast('Store created successfully');
        fetchStores();
        return true;
      }
      showToast(data?.message || 'Failed to create store', 'error');
      return false;
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to create store', 'error');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const updateStore = async (id, payload) => {
    if (saving) return false;
    setSaving(true);
    try {
      const data = await updateStoreApi(id, payload);
      if (data?.success) {
        showToast('Store updated successfully');
        fetchStores();
        return true;
      }
      showToast(data?.message || 'Failed to update store', 'error');
      return false;
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to update store', 'error');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const deleteStore = async (store) => {
    if (!window.confirm(`Delete store "${store.store_name}"?`)) return;
    try {
      const data = await deleteStoreApi(store.id);
      if (data?.success) {
        showToast(`Store "${store.store_name}" deleted`);
        fetchStores();
      }
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to delete store', 'error');
    }
  };

  const switchToStore = async (store) => {
    setSwitchingId(store.id);
    try {
      const data = await switchStoreApi(store.id);
      if (data?.success && data?.data) {
        const { token, user } = data.data;
        localStorage.setItem('token', JSON.stringify(token));
        localStorage.setItem('role', JSON.stringify(user.role));
        localStorage.setItem('user', JSON.stringify(user));
        showToast(`Switched to ${store.store_name}`);
        navigate('/vendor-dashboard');
      } else {
        showToast(data?.message || 'Failed to switch store', 'error');
      }
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to switch store', 'error');
    } finally {
      setSwitchingId(null);
    }
  };

  const createStoreAdmin = async (storeId, storeName, adminForm) => {
    if (creatingAdmin) return false;
    setCreatingAdmin(true);
    try {
      const data = await createStoreAdminApi({
        name: adminForm.name.trim(),
        email: adminForm.email.trim(),
        phone: adminForm.phone.trim() || null,
        password: adminForm.password,
        role: 'ADMIN',
        vendor_id: storeId,
      });
      if (data?.success) {
        showToast(`Admin created for "${storeName}"`);
        return true;
      }
      showToast(data?.message || 'Failed to create admin', 'error');
      return false;
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to create admin', 'error');
      return false;
    } finally {
      setCreatingAdmin(false);
    }
  };

  return {
    stores,
    loading,
    error,
    search,
    setSearch,
    page,
    setPage,
    pagination,
    saving,
    switchingId,
    creatingAdmin,
    createStore,
    updateStore,
    deleteStore,
    switchToStore,
    createStoreAdmin,
  };
};
