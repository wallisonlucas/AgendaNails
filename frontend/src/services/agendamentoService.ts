import type { Agendamento, AgendamentoRequest, StatusAgendamento } from "../types";
import { api } from "./api";

// público (site)
export const horariosDisponiveis = async (
    servicoId: number,
    profissionalId: number,
    data: string,
) =>
    (
        await api.get<string[]>("/public/disponibilidade", {
            params: { servicoId, profissionalId, data },
        })
    ).data;

export const agendar = async (dados: AgendamentoRequest) =>
    (await api.post<Agendamento>("/public/agendamentos", dados)).data;

// admin
export const agendaDoDia = async (data: string) =>
    (await api.get<Agendamento[]>("/admin/agendamentos", { params: { data } })).data;

export const alterarStatus = async (id: number, status: StatusAgendamento) =>
    (await api.patch<Agendamento>(`/admin/agendamentos/${id}/status`, { status })).data;

export const reagendar = async (id: number, data: string, horario: string) =>
    (await api.patch<Agendamento>(`/admin/agendamentos/${id}/reagendar`, { data, horario })).data;
