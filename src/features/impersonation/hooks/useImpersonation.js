import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../../components/ui/ToastContext';
import { switchStoreApi, switchBackApi } from '../api/impersonationApi';

export const useImpersonation = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [switchingId, setSwitchingId] = useState(null);
  const [switchingBack, setSwitchingBack] = useState(false);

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

  const switchBack = async () => {
    if (switchingBack) return;
    setSwitchingBack(true);
    try {
      const data = await switchBackApi();
      if (data?.success && data?.data) {
        const { token, user } = data.data;
        localStorage.setItem('token', JSON.stringify(token));
        localStorage.setItem('role', JSON.stringify(user.role));
        localStorage.setItem('user', JSON.stringify(user));
        showToast('Switched back to Super Admin');
        navigate('/admin/stores');
      }
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to switch back', 'error');
    } finally {
      setSwitchingBack(false);
    }
  };

  return {
    switchingId,
    switchingBack,
    switchToStore,
    switchBack,
  };
};
