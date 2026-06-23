import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.gymv1.com/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor for outgoing requests (e.g. adding auth tokens)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('gym_v1_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor for incoming responses (handles errors globally)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Standardize error formats for easier consumption
    const message = error.response?.data?.message || 'An unexpected error occurred';
    console.error('[API Error]:', message);
    return Promise.reject(new Error(message));
  }
);

export default api;
