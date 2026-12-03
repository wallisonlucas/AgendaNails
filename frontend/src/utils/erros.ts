import axios from "axios";
import type { ApiErro } from "../types";

export function statusDoErro(erro: unknown): number | undefined {
    return axios.isAxiosError(erro) ? erro.response?.status : undefined;
}

export function mensagemDeErro(erro: unknown, padrao = "Algo deu errado. Tente novamente."): string {
    if (axios.isAxiosError(erro)) {
        if (!erro.response) {
            return "Não foi possível falar com o servidor. Confira se a API está ligada.";
        }
        const dados = erro.response.data as Partial<ApiErro> | undefined;
        if (dados?.mensagem) return dados.mensagem;
    }
    return padrao;
}

// erros de validação por campo (400): { "cliente.telefone": "Telefone inválido" }
export function camposDoErro(erro: unknown): Record<string, string> {
    if (axios.isAxiosError(erro)) {
        const dados = erro.response?.data as Partial<ApiErro> | undefined;
        return dados?.campos ?? {};
    }
    return {};
}
