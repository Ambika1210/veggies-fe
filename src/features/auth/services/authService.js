import apiCall, { handleApiError } from '../../../api/callApi';


export const login = async (credentials) => {
  try {
    const response = await apiCall({
      endpoint: 'auth/login',
      method: 'POST',
      body: credentials,
    });

    const payload = response.data?.data || response.data;
    localStorage.setItem("token", JSON.stringify(payload?.token))
    localStorage.setItem("role", JSON.stringify(payload?.user?.role));
    localStorage.setItem("user", JSON.stringify(payload.user))


    return payload;
  } catch (error) {
    handleApiError(error, 'Login failed. Please check your credentials.');
  }
};
