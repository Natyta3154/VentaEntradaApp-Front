//Esto servirá para no tener que escribir la URL de Django (http://localhost:8000) en cada archivo.


import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'https://ventaentradaapp-api.onrender.com/', 
    timeout: 5000, 
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    }
});

// INTERCEPTOR: Agrega el token a las cabeceras si existe en localStorage
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Token ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;