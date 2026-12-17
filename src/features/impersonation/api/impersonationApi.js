import apiCall from '../../../api/callApi';

export const switchStoreApi = async (id) => {
  const res = await apiCall({
    endpoint: `impersonate/store/${id}`,
    method: 'POST',
    body: {},
  });
  return res.data;
};

export const switchBackApi = async () => {
  const res = await apiCall({
    endpoint: 'impersonate/switch-back',
    method: 'POST',
    body: {},
  });
  return res.data;
};
