import apiCall from '../../../../api/callApi';

export const getAllStoresApi = async ({ page = 1, limit = 10, search = '' }) => {
  const params = new URLSearchParams();
  params.append('page', page);
  params.append('limit', limit);
  if (search.trim()) params.append('search', search.trim());

  const res = await apiCall({
    endpoint: `vendors/get-all-vendors?${params.toString()}`,
    method: 'GET',
  });
  return res.data;
};

export const createStoreApi = async (payload) => {
  const res = await apiCall({
    endpoint: 'vendors/create-vendor',
    method: 'POST',
    body: payload,
  });
  return res.data;
};

export const updateStoreApi = async (id, payload) => {
  const res = await apiCall({
    endpoint: `vendors/${id}/update-vendor`,
    method: 'PATCH',
    body: payload,
  });
  return res.data;
};

export const deleteStoreApi = async (id) => {
  const res = await apiCall({
    endpoint: `vendors/${id}/delete-vendor`,
    method: 'DELETE',
  });
  return res.data;
};

export const createStoreAdminApi = async (payload) => {
  const res = await apiCall({
    endpoint: 'users/create-admin',
    method: 'POST',
    body: payload,
  });
  return res.data;
};
