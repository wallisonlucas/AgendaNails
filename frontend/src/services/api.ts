import axios from "axios";

export const TOKEN_KEY = "token";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (resposta) => resposta,
    (erro) => {
        const url: string = erro.config?.url ?? "";
        if (erro.response?.status === 401 && url.startsWith("/admin")) {
            localStorage.removeItem(TOKEN_KEY);
            window.location.href = "/admin/login";
        }
        return Promise.reject(erro);
    },
);
