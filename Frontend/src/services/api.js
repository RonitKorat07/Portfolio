import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: baseURL + '/api',
});

// Admin-specific API instance with the secret key
// Admin-specific API instance with dynamic secret key
export const adminApi = axios.create({
  baseURL: baseURL + '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to add the key from sessionStorage to every admin request
adminApi.interceptors.request.use((config) => {
  const adminKey = sessionStorage.getItem('admin_key');
  if (adminKey) {
    config.headers['x-admin-key'] = adminKey;
  }
  return config;
});

export const getImageUrl = (imagePath) => {
  if (!imagePath) return '';
  if (imagePath.startsWith('http')) return imagePath;
  if (imagePath.startsWith('data:image')) return imagePath;
  return `${baseURL}/${imagePath.replace(/\\/g, '/')}`; // Ensure correct slashes
};

export default api;
