import api from './api';
export const getDashboardStats = () => api.get('/events/stats');
export const getEvents = () => api.get('/events');
export const getEventById = (id: string) => api.get(`/events/${id}`);
export const createEvent = (data: object) => api.post('/events', data);
export const updateEvent = (id: string, data: object) => api.put(`/events/${id}`, data);
export const deleteEvent = (id: string) => api.delete(`/events/${id}`);
export const getParticipants = (eventId: string) => api.get(`/events/${eventId}/participants`);
