import axios from 'axios';

// Base URL for API requests
const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Retrieve token from localStorage
const getToken = () => localStorage.getItem('token');

// Create Axios instance with base URL
const instance = axios.create({
  baseURL: API_BASE
});

// Add Authorization header if token exists
instance.interceptors.request.use(config => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => {
  return Promise.reject(error);
});

// Export API methods
const api = {
  auth: {
    register: (data) => instance.post('/auth/register', data),
    login: (data) => instance.post('/auth/login', data)
  },
  customers: {
    list: (params) => instance.get('/customers', { params }),
    create: (data) => instance.post('/customers', data),
    get: (id) => instance.get(`/customers/${id}`),
    update: (id, data) => instance.put(`/customers/${id}`, data),
    delete: (id) => instance.delete(`/customers/${id}`)
  },
  leads: {
    list: (customerId) => instance.get(`/customers/${customerId}/leads`),
    create: (customerId, data) => instance.post(`/customers/${customerId}/leads`, data)
  }
};

export default api;
