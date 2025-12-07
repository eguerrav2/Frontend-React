import axios from 'axios';

const API_URL = 'http://localhost:8080/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar el token a todas las peticiones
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

// Servicios de autenticación
export const authService = {
  login: async (nombre, clave) => {
    const response = await api.post('/auth/login', { nombre, clave });
    return response.data;
  },
};

// Servicios de equipos
export const equipoService = {
  getAll: async () => {
    const response = await api.get('/equipos');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/equipos/${id}`);
    return response.data;
  },

  create: async (equipo) => {
    const response = await api.post('/equipos', equipo);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/equipos/${id}`);
    return response.data;
  },

  registrarPartido: async (id, partido) => {
    const response = await api.post(`/equipos/${id}/partidos`, partido);
    return response.data;
  },

  registrarCampeonato: async (id) => {
    const response = await api.post(`/equipos/${id}/campeonatos`);
    return response.data;
  },

  buscarPorPais: async (pais) => {
    const response = await api.get(`/equipos/pais/${pais}`);
    return response.data;
  },
};

export default api;
