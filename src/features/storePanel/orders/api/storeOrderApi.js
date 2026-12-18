import apiCall from '../../../../api/callApi';

export const getAllOrdersApi = async () => {
  try {
    const res = await apiCall({
      endpoint: 'orders/get-all-orders',
      method: 'GET',
    });
    return res.data?.data ?? [];
  } catch (error) {
    console.error('getAllOrdersApi error:', error);
    throw error;
  }
};

export const getOrderDetailApi = async (id) => {
  try {
    const res = await apiCall({
      endpoint: `orders/${id}/get-order-detail`,
      method: 'GET',
    });
    return res.data?.data ?? null;
  } catch (error) {
    console.error('getOrderDetailApi error:', error);
    throw error;
  }
};

export const updateOrderStatusApi = async (id, payload) => {
  try {
    const res = await apiCall({
      endpoint: `orders/${id}/update-order-status`,
      method: 'PATCH',
      body: payload,
    });
    return res.data?.data;
  } catch (error) {
    console.error('updateOrderStatusApi error:', error);
    throw error;
  }
};
