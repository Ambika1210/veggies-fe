import { useCallback, useEffect, useState } from 'react';
import {
  getAllOrdersApi,
  getOrderDetailApi,
  updateOrderStatusApi,
} from '../api/storeOrderApi';

export const useStoreOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllOrdersApi();
      setOrders(data);
    } catch (err) {
      setError(err?.message || 'Unable to load orders');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const viewOrderDetail = async (id) => {
    setDetailLoading(true);
    try {
      const detail = await getOrderDetailApi(id);
      setSelectedOrder(detail);
    } catch (err) {
      setError(err?.message || 'Failed to load order detail');
    } finally {
      setDetailLoading(false);
    }
  };

  const closeOrderDetail = () => setSelectedOrder(null);

  const updateOrderStatus = async (id, payload) => {
    setUpdatingId(id);
    setError(null);
    try {
      const updated = await updateOrderStatusApi(id, payload);
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, ...updated } : o))
      );
      if (selectedOrder?.id === id) {
        setSelectedOrder((prev) => ({ ...prev, ...updated }));
      }
    } catch (err) {
      setError(err?.message || 'Failed to update order status');
    } finally {
      setUpdatingId(null);
    }
  };

  return {
    orders,
    loading,
    error,
    updatingId,
    selectedOrder,
    detailLoading,
    fetchOrders,
    viewOrderDetail,
    closeOrderDetail,
    updateOrderStatus,
  };
};
