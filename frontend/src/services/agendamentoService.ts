import { api } from "./api";
import type { Agendamento, AgendamentoRequest, StatusAgendamento } from "../types";

export const agendamentoService = {
    disponibilidade: (servicoId: number, profissionalId: number, data: string) =>
        api
            .get<string[]>("/public/disponibilidade", {
                params: { servicoId, profissionalId, data },
            })
            .then((r) => r.data),
    agendar: (req: AgendamentoRequest) =>
        api.post<Agendamento>("/public/agendamentos", req).then((r) => r.data),

    listarPorDia: (data: string) =>
        api.get<Agendamento[]>("/admin/agendamentos", { params: { data } }).then((r) => r.data),
    alterarStatus: (id: number, status: StatusAgendamento) =>
        api
            .patch<Agendamento>(`/admin/agendamentos/${id}/status`, { status })
            .then((r) => r.data),
    reagendar: (id: number, data: string, horario: string) =>
        api
            .patch<Agendamento>(`/admin/agendamentos/${id}/reagendar`, { data, horario })
            .then((r) => r.data),
};
