/**
 * Stock In API service
 */
import api from './api';

export const getStockInRecords = (q = '') =>
  api.get('/stockin', { params: q ? { q } : {} });

export const getStockInById = (id) => api.get(`/stockin/${id}`);

export const createStockIn = (data) => api.post('/stockin', data);

export const updateStockIn = (id, data) => api.put(`/stockin/${id}`, data);

export const deleteStockIn = (id) => api.delete(`/stockin/${id}`);
