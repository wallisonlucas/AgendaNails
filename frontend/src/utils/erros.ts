import axios from "axios";
import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import type { ApiErro } from "../types";

export function dadosDoErro(erro: unknown): ApiErro {
    if (axios.isAxiosError(erro)) {
        const corpo = erro.response?.data;
        if (corpo && typeof corpo.mensagem === "string") return corpo as ApiErro;
        if (!erro.response) return { mensagem: "Não foi possível falar com o servidor." };
    }
    return { mensagem: "Algo deu errado. Tente novamente." };
}

export const mensagemDoErro = (erro: unknown) => dadosDoErro(erro).mensagem;

export const statusDoErro = (erro: unknown) =>
    axios.isAxiosError(erro) ? erro.response?.status : undefined;

export function aplicarErrosDeCampos<T extends FieldValues>(
    erro: unknown,
    setError: UseFormSetError<T>
) {
    const campos = dadosDoErro(erro).campos;
    if (!campos) return false;
    Object.entries(campos).forEach(([nome, mensagem]) => {
        setError(nome as Path<T>, { message: mensagem });
    });
    return true;
}
