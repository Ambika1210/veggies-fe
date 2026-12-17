import apiCall, { handleApiError } from '../../../../api/callApi';

export const getAllStoresApi = async ({ page = 1, limit = 10, search = '' }) => {
  try {
    const params = new URLSearchParams();
    params.append('page', page);
    params.append('limit', limit);
    if (search.trim()) params.append('search', search.trim());

    const res = await apiCall({
      endpoint: `stores/get-all-stores?${params.toString()}`,
      method: 'GET',
    });
    return res.data;
  } catch (error) {
    handleApiError(error, 'Failed to fetch stores');
  }
};

export const createStoreApi = async (payload) => {
  try {
    const res = await apiCall({
      endpoint: 'stores/create-store',
      method: 'POST',
      body: payload,
    });
    return res.data;
  } catch (error) {
    handleApiError(error, 'Failed to create store');
  }
};

export const updateStoreApi = async (id, payload) => {
  try {
    const res = await apiCall({
      endpoint: `stores/${id}/update-store`,
      method: 'PATCH',
      body: payload,
    });
    return res.data;
  } catch (error) {
    handleApiError(error, 'Failed to update store');
  }
};

export const deleteStoreApi = async (id) => {
  try {
    const res = await apiCall({
      endpoint: `stores/${id}/delete-store`,
      method: 'DELETE',
    });
    return res.data;
  } catch (error) {
    handleApiError(error, 'Failed to delete store');
  }
};

export const createStoreAdminApi = async (payload) => {
  try {
    const res = await apiCall({
      endpoint: 'users/create-admin',
      method: 'POST',
      body: payload,
    });
    return res.data;
  } catch (error) {
    handleApiError(error, 'Failed to create store admin');
  }
};
