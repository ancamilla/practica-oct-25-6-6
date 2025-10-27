import axios from 'axios';

// 1) Lee la URL del API desde variables de build (Vite)
//    Si no existe, usa misma-origin + /api/v1 (evita CORS en despliegues monolíticos)
const envApiUrl = import.meta.env.VITE_API_URL && String(import.meta.env.VITE_API_URL).trim();

// 2) (Opcional) Permitir override temporal por querystring ?api=https://... (útil para probar)
const qsApi = new URLSearchParams(window.location.search).get('api');

// 3) Resuelve la baseURL final con prioridad: querystring > env > same-origin
let baseURL = qsApi || envApiUrl || `${window.location.origin}/api/v1`;

// 4) Normalizamos para evitar dobles “/”
baseURL = baseURL.replace(/\/+$/, '');

// 5) Creamos el cliente axios
const api = axios.create({
  baseURL, // <-- Queda algo como "https://creatimatch-app-1.onrender.com/api/v1"
  headers: {
    'Content-Type': 'application/json'
  },
  // timeout para evitar requests colgados
  timeout: 20000
});

// 6) Inyectamos token si existe
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
