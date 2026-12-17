import apiCall from '../../../../api/callApi';

export const getAllProductsApi = async ({ page = 1, limit = 50, search = '' }) => {
  const params = new URLSearchParams();
  params.append('page', page);
  params.append('limit', limit);
  if (search.trim()) params.append('search', search.trim());

  const res = await apiCall({
    endpoint: `products/get-all-products?${params.toString()}`,
    method: 'GET',
  });
  return res.data;
};

export const createProductApi = async (payload) => {
  const res = await apiCall({
    endpoint: 'products/create-product',
    method: 'POST',
    body: payload,
  });
  return res.data;
};

export const updateProductApi = async (id, payload) => {
  const res = await apiCall({
    endpoint: `products/${id}/update-product`,
    method: 'PATCH',
    body: payload,
  });
  return res.data;
};

export const deleteProductApi = async (id) => {
  const res = await apiCall({
    endpoint: `products/${id}/delete-product`,
    method: 'DELETE',
  });
  return res.data;
};
