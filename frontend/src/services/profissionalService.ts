import { api } from "./api";
import type {
    HorarioTrabalho,
    HorarioTrabalhoRequest,
    Profissional,
    ProfissionalRequest,
} from "../types";

export const profissionalService = {
    listarAtivas: (servicoId?: number) =>
        api
            .get<Profissional[]>("/public/profissionais", { params: { servicoId } })
            .then((r) => r.data),

    listar: () => api.get<Profissional[]>("/admin/profissionais").then((r) => r.data),
    buscar: (id: number) =>
        api.get<Profissional>(`/admin/profissionais/${id}`).then((r) => r.data),
    criar: (req: ProfissionalRequest) =>
        api.post<Profissional>("/admin/profissionais", req).then((r) => r.data),
    atualizar: (id: number, req: ProfissionalRequest) =>
        api.put<Profissional>(`/admin/profissionais/${id}`, req).then((r) => r.data),
    excluir: (id: number) => api.delete(`/admin/profissionais/${id}`),

    listarHorarios: (id: number) =>
        api.get<HorarioTrabalho[]>(`/admin/profissionais/${id}/horarios`).then((r) => r.data),
    adicionarHorario: (id: number, req: HorarioTrabalhoRequest) =>
        api
            .post<HorarioTrabalho>(`/admin/profissionais/${id}/horarios`, req)
            .then((r) => r.data),
    removerHorario: (horarioId: number) =>
        api.delete(`/admin/profissionais/horarios/${horarioId}`),
};
