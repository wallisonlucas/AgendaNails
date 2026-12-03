import { useState } from "react";
import type { Profissional, Servico } from "../types";
import type { DadosReserva } from "../schemas/clienteSchema";

export interface Reserva {
    servico: Servico | null;
    profissional: Profissional | null;
    data: string | null; // "2026-11-20"
    horario: string | null; // "09:00"
    cliente: DadosReserva | null;
}

const vazia: Reserva = {
    servico: null,
    profissional: null,
    data: null,
    horario: null,
    cliente: null,
};

export function useReserva() {
    const [reserva, setReserva] = useState<Reserva>(vazia);

    function escolherServico(servico: Servico) {
        setReserva((r) =>
            r.servico?.id === servico.id ? r : { ...vazia, servico, cliente: r.cliente }
        );
    }

    function escolherProfissional(profissional: Profissional) {
        setReserva((r) =>
            r.profissional?.id === profissional.id
                ? r
                : { ...r, profissional, data: null, horario: null }
        );
    }

    function escolherData(data: string) {
        setReserva((r) => ({ ...r, data, horario: null }));
    }

    function escolherHorario(horario: string | null) {
        setReserva((r) => ({ ...r, horario }));
    }

    function definirCliente(cliente: DadosReserva) {
        setReserva((r) => ({ ...r, cliente }));
    }

    return {
        reserva,
        escolherServico,
        escolherProfissional,
        escolherData,
        escolherHorario,
        definirCliente,
    };
}

export type UseReserva = ReturnType<typeof useReserva>;
