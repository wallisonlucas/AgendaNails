import { api } from "./api";
import type { LoginResponse } from "../types";

const CHAVE = "token";

export const authService = {
    async login(email: string, senha: string) {
        const { data } = await api.post<LoginResponse>("/auth/login", { email, senha });
        localStorage.setItem(CHAVE, data.token);
    },
    logout() {
        localStorage.removeItem(CHAVE);
    },
    estaLogado() {
        return localStorage.getItem(CHAVE) !== null;
    },
};
