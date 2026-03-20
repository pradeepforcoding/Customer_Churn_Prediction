import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getStats = () => api.get('/stats');
export const getContractChurn = () => api.get('/charts/contract-churn');
export const getMonthlyChargesDist = () => api.get('/charts/monthly-charges');
export const getRiskSegmentation = () => api.get('/charts/risk-segmentation');
export const predictChurn = (data) => api.post('/predict', data);

export default api;
