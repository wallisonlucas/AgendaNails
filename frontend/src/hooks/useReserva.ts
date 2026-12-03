import { useCallback, useState } from "react";
import { proximosDias } from "../utils/formatar";

export interface Reserva {
    servicoId: number | null;
    profissionalId: number | null;
    data: string; // 2026-11-20
    horario: string | null; // 09:00
}

const inicial = (): Reserva => ({
    servicoId: null,
    profissionalId: null,
    data: proximosDias(1)[0],
    horario: null,
});

export function useReserva() {
    const [reserva, setReserva] = useState<Reserva>(inicial);

    const escolherServico = useCallback(
        (id: number) => setReserva((r) => ({ ...r, servicoId: id, profissionalId: null, horario: null })),
        [],
    );
    const escolherProfissional = useCallback(
        (id: number) => setReserva((r) => ({ ...r, profissionalId: id, horario: null })),
        [],
    );
    const escolherData = useCallback(
        (data: string) => setReserva((r) => ({ ...r, data, horario: null })),
        [],
    );
    const escolherHorario = useCallback(
        (horario: string | null) => setReserva((r) => ({ ...r, horario })),
        [],
    );
    const limpar = useCallback(() => setReserva(inicial()), []);

    return { reserva, escolherServico, escolherProfissional, escolherData, escolherHorario, limpar };
}
