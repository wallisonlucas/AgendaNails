import { api } from "./api";
import type { Agendamento, Cliente, ClienteRequest } from "../types";

export const clienteService = {
    listar: () => api.get<Cliente[]>("/admin/clientes").then((r) => r.data),
    criar: (req: ClienteRequest) =>
        api.post<Cliente>("/admin/clientes", req).then((r) => r.data),
    atualizar: (id: number, req: ClienteRequest) =>
        api.put<Cliente>(`/admin/clientes/${id}`, req).then((r) => r.data),
    excluir: (id: number) => api.delete(`/admin/clientes/${id}`),
    historico: (id: number) =>
        api.get<Agendamento[]>(`/admin/clientes/${id}/historico`).then((r) => r.data),
};
