import type { LoginRequest, LoginResponse } from "../types";
import { api, TOKEN_KEY } from "./api";

export async function login(dados: LoginRequest): Promise<void> {
    const { data } = await api.post<LoginResponse>("/auth/login", dados);
    localStorage.setItem(TOKEN_KEY, data.token);
}

export function logout(): void {
    localStorage.removeItem(TOKEN_KEY);
}

export function estaLogada(): boolean {
    return Boolean(localStorage.getItem(TOKEN_KEY));
}
