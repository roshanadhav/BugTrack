import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });

// Normalize every failure to an Error with a readable message.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message = err.response?.data?.message || (err.request ? 'Cannot reach the server. Check that the API is running.' : err.message);
    return Promise.reject(new Error(message));
  }
);

export const fetchBugs = (params = {}) => {
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v));
  return api.get('/bugs', { params: clean }).then((r) => r.data);
};
export const fetchBug = (id) => api.get(`/bugs/${id}`).then((r) => r.data);
export const createBug = (payload) => api.post('/bugs', payload).then((r) => r.data);
export const updateBug = (id, payload) => api.put(`/bugs/${id}`, payload).then((r) => r.data);
export const deleteBug = (id) => api.delete(`/bugs/${id}`).then((r) => r.data);
