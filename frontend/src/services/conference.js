import { api } from './api';

export const listConferences = (params) => api.get('/api/conferences/', { params });
export const getConference = (id) => api.get(`/api/conferences/${id}/`);
export const getConferencePredatory = (id) => api.get(`/api/conferences/${id}/predatory/`);
export const setConferencePredatory = (id, isPredatory) => api.post(`/api/conferences/${id}/predatory/`, null, { params: { is_predatory: isPredatory } });
export const triggerParser = () => api.post('/api/parser/trigger/');
export const getParserLogs = () => api.get('/api/parser/logs/');
export const getMetricsSummary = () => api.get('/api/metrics/summary/');
