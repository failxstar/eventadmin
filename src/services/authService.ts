import api from './api';
export const loginAdmin = (email: string, password: string) => api.post('/auth/login', { email, password });
