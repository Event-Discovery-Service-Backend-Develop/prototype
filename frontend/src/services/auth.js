import { api } from './api';

export const login = (payload) => api.post('/api/token/', payload);
export const register = (payload) => api.post('/api/register/', payload);
export const fetchProfile = () => api.get('/api/profile/');
export const getFavorites = () => api.get('/api/favorites/');
export const addFavorite = (id) => api.post(`/api/favorites/${id}/`);
export const removeFavorite = (id) => api.delete(`/api/favorites/${id}/`);
