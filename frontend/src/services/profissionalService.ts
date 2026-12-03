import type {
    HorarioTrabalho,
    HorarioTrabalhoRequest,
    Profissional,
    ProfissionalRequest,
} from "../types";
import { api } from "./api";

// público (site)
export const listarProfissionaisAtivas = async (servicoId?: number) =>
    (
        await api.get<Profissional[]>("/public/profissionais", {
            params: servicoId ? { servicoId } : undefined,
        })
    ).data;

// admin
export const listarProfissionais = async () =>
    (await api.get<Profissional[]>("/admin/profissionais")).data;

export const criarProfissional = async (dados: ProfissionalRequest) =>
    (await api.post<Profissional>("/admin/profissionais", dados)).data;

export const atualizarProfissional = async (id: number, dados: ProfissionalRequest) =>
    (await api.put<Profissional>(`/admin/profissionais/${id}`, dados)).data;

export const excluirProfissional = async (id: number) => {
    await api.delete(`/admin/profissionais/${id}`);
};

// horários de trabalho
export const listarHorarios = async (profissionalId: number) =>
    (await api.get<HorarioTrabalho[]>(`/admin/profissionais/${profissionalId}/horarios`)).data;

export const adicionarHorario = async (profissionalId: number, dados: HorarioTrabalhoRequest) =>
    (await api.post<HorarioTrabalho>(`/admin/profissionais/${profissionalId}/horarios`, dados)).data;

export const removerHorario = async (horarioId: number) => {
    await api.delete(`/admin/profissionais/horarios/${horarioId}`);
};
