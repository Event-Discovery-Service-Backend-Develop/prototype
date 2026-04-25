import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshResp = await api.post('/api/token/refresh/', {});
        localStorage.setItem('accessToken', refreshResp.data.access);
        api.defaults.headers.common.Authorization = `Bearer ${refreshResp.data.access}`;
        originalRequest.headers.Authorization = `Bearer ${refreshResp.data.access}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('accessToken');
        delete api.defaults.headers.common.Authorization;
      }
    }
    return Promise.reject(error);
  }
);
