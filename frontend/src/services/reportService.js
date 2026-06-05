/**
 * Reports and dashboard API service
 */
import api from './api';

export const getDailyStockStatus = () => api.get('/reports/daily-stock-status');

export const getDashboardStats = () => api.get('/reports/dashboard-stats');

export const searchItems = (q) => api.get('/search/items', { params: { q } });
