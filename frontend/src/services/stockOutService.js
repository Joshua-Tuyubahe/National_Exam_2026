/**
 * Stock Out API service
 */
import api from './api';

export const getStockOutRecords = (q = '') =>
  api.get('/stockout', { params: q ? { q } : {} });

export const getStockOutById = (id) => api.get(`/stockout/${id}`);

export const createStockOut = (data) => api.post('/stockout', data);

export const updateStockOut = (id, data) => api.put(`/stockout/${id}`, data);

export const deleteStockOut = (id) => api.delete(`/stockout/${id}`);

export const getItemNames = () => api.get('/stockout/items');
