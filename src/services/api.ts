import axios from "axios"

const URL = 'https://vocab-builder-backend.p.goit.global/api/words';

export const api = axios.create({
baseURL: URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});