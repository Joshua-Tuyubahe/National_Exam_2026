/**
 * Authentication API service
 */
import api from './api';

export const login = (username, password) =>
  api.post('/auth/login', { username, password });

export const logout = () => api.post('/auth/logout');

export const checkSession = () => api.get('/auth/check-session');
