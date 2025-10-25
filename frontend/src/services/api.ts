import axios from 'axios';

const API_URL = 'http://localhost:3002/api';

// Создаем экземпляр axios с базовой конфигурацией
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Интерцептор для добавления токена к запросам
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Интерцептор для обработки ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Токен истек или невалидный
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Сервис для работы с задачами
export const taskService = {
  // Получить все задачи
  getAll: () => api.get('/tasks'),
  
  // Получить задачу по ID
  getById: (id: string) => api.get(`/tasks/${id}`),
  
  // Создать задачу
  create: (data: any) => api.post('/tasks', data),
  
  // Обновить задачу
  update: (id: string, data: any) => api.put(`/tasks/${id}`, data),
  
  // Удалить задачу
  delete: (id: string) => api.delete(`/tasks/${id}`),
  
  // Обновить статус задачи
  updateStatus: (id: string, status: string) => 
    api.patch(`/tasks/${id}/status`, { status }),
};

// Сервис для работы с проектами
export const projectService = {
  getAll: () => api.get('/projects'),
  getById: (id: string) => api.get(`/projects/${id}`),
  create: (data: any) => api.post('/projects', data),
  update: (id: string, data: any) => api.put(`/projects/${id}`, data),
  delete: (id: string) => api.delete(`/projects/${id}`),
};

// Сервис для работы с клиентами
export const clientService = {
  getAll: () => api.get('/clients'),
  getById: (id: string) => api.get(`/clients/${id}`),
  create: (data: any) => api.post('/clients', data),
  update: (id: string, data: any) => api.put(`/clients/${id}`, data),
  delete: (id: string) => api.delete(`/clients/${id}`),
};

// Сервис для работы со временем
export const timeLogService = {
  create: (data: any) => api.post('/time-logs', data),
  getByTask: (taskId: string) => api.get(`/time-logs/task/${taskId}`),
  getByUser: (userId: string) => api.get(`/time-logs/user/${userId}`),
};

// Сервис для аналитики
export const analyticsService = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getSales: (period?: string) => api.get(`/analytics/sales?period=${period}`),
};

export default api;