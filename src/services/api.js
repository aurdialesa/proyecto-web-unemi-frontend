import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Crear instancia de axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para agregar el token a cada request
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

// Interceptor para manejar errores de respuesta
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token inválido o expirado
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Servicios de autenticación
export const authService = {
  register: (datos) => api.post('/api/auth/register', datos),
  login: (datos) => api.post('/api/auth/login', datos),
  getPerfil: () => api.get('/api/auth/perfil'),
  loginGoogle: () => {
    window.location.href = `${API_URL}/auth/google`;
  }
};

// Servicios de usuarios
export const usuarioService = {
  getAll: () => api.get('/api/usuarios'),
  getById: (id) => api.get(`/api/usuarios/${id}`),
  update: (id, datos) => api.put(`/api/usuarios/${id}`, datos),
  delete: (id) => api.delete(`/api/usuarios/${id}`)
};

export default api;