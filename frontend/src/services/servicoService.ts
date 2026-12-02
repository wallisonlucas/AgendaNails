import type { Servico, ServicoRequest } from "../types";
import { api } from "./api";

export const listarServicosAtivos = async () =>
    (await api.get<Servico[]>("/public/servicos")).data;

export const listarServicos = async () => (await api.get<Servico[]>("/admin/servicos")).data;

export const criarServico = async (dados: ServicoRequest) =>
    (await api.post<Servico>("/admin/servicos", dados)).data;

export const atualizarServico = async (id: number, dados: ServicoRequest) =>
    (await api.put<Servico>(`/admin/servicos/${id}`, dados)).data;

export const excluirServico = async (id: number) => {
    await api.delete(`/admin/servicos/${id}`);
};
