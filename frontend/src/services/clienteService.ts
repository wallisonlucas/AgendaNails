import type { Agendamento, Cliente, ClienteRequest } from "../types";
import { api } from "./api";

export const listarClientes = async () => (await api.get<Cliente[]>("/admin/clientes")).data;

export const criarCliente = async (dados: ClienteRequest) =>
    (await api.post<Cliente>("/admin/clientes", dados)).data;

export const atualizarCliente = async (id: number, dados: ClienteRequest) =>
    (await api.put<Cliente>(`/admin/clientes/${id}`, dados)).data;

export const excluirCliente = async (id: number) => {
    await api.delete(`/admin/clientes/${id}`);
};

export const historicoDoCliente = async (id: number) =>
    (await api.get<Agendamento[]>(`/admin/clientes/${id}/historico`)).data;
