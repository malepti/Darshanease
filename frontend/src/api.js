import axios from 'axios';

const apiOrigin = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const api = axios.create({ baseURL: apiOrigin ? `${apiOrigin}/api` : '/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const assetUrl = (path) => {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  return apiOrigin ? `${apiOrigin}${path.startsWith('/') ? '' : '/'}${path}` : path;
};

export const errMsg = (e) => e.response?.data?.message || e.message || 'Something went wrong';

export default api;
