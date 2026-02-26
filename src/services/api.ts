import axios from 'axios';
const api = axios.create({ baseURL: 'http://localhost:5000/api' });
api.interceptors.request.use((config) => {
    const stored = localStorage.getItem('admin');
    if (stored) { const u = JSON.parse(stored); if (u?.token) config.headers.Authorization = `Bearer ${u.token}`; }
    return config;
});
export default api;
