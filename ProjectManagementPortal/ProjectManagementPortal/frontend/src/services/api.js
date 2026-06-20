import axios from 'axios';

// Axios instance matching the Vite proxy endpoint
const api = axios.create({ baseURL: '/api/tasks' });

export const taskService = {
  getTasks: (status) => api.get('/', { params: status && status !== 'All' ? { status } : {} }).then(r => r.data),
  createTask: (data) => api.post('/', data).then(r => r.data),
  updateTaskStatus: (id, status) => api.put(`/${id}`, { status }).then(r => r.data),
  deleteTask: (id) => api.delete(`/${id}`).then(r => r.data)
};

export default api;
