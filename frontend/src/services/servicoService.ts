import { api } from "./api";
import type { Servico, ServicoRequest } from "../types";

export const servicoService = {
    listarAtivos: () => api.get<Servico[]>("/public/servicos").then((r) => r.data),

    listar: () => api.get<Servico[]>("/admin/servicos").then((r) => r.data),
    criar: (req: ServicoRequest) =>
        api.post<Servico>("/admin/servicos", req).then((r) => r.data),
    atualizar: (id: number, req: ServicoRequest) =>
        api.put<Servico>(`/admin/servicos/${id}`, req).then((r) => r.data),
    excluir: (id: number) => api.delete(`/admin/servicos/${id}`),
};
