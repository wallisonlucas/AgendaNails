import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "../../components/admin/Toast";
import {
    adicionarHorario,
    listarHorarios,
    listarProfissionais,
    removerHorario,
} from "../../services/profissionalService";
import { DIAS_SEMANA, hhmm } from "../../utils/formatar";
import { mensagemDeErro } from "../../utils/erros";
import type { DiaSemana } from "../../types";

// horários de trabalho de cada profissional (é o que a API usa para calcular a disponibilidade)
export default function Disponibilidade() {
    const toast = useToast();
    const queryClient = useQueryClient();
    const location = useLocation();
    const vindaDaLista = (location.state as { profissionalId?: number } | null)?.profissionalId;

    const [escolhida, setEscolhida] = useState<number | null>(vindaDaLista ?? null);
    const [dia, setDia] = useState<DiaSemana>("MONDAY");
    const [inicio, setInicio] = useState("09:00");
    const [fim, setFim] = useState("18:00");

    const profissionais = useQuery({ queryKey: ["admin", "profissionais"], queryFn: listarProfissionais });
    const profissionalId = escolhida ?? profissionais.data?.[0]?.id ?? null;

    const horarios = useQuery({
        queryKey: ["admin", "horarios", profissionalId],
        queryFn: () => listarHorarios(profissionalId as number),
        enabled: profissionalId !== null,
    });

    const atualizar = () =>
        queryClient.invalidateQueries({ queryKey: ["admin", "horarios", profissionalId] });

    const adicionar = useMutation({
        mutationFn: () =>
            adicionarHorario(profissionalId as number, { diaSemana: dia, horaInicio: inicio, horaFim: fim }),
        onSuccess: () => {
            toast("Turno adicionado");
            atualizar();
        },
        onError: (e) => toast(mensagemDeErro(e)),
    });

    const remover = useMutation({
        mutationFn: removerHorario,
        onSuccess: () => {
            toast("Turno removido");
            atualizar();
        },
        onError: (e) => toast(mensagemDeErro(e)),
    });

    const ordem = (d: DiaSemana) => DIAS_SEMANA.findIndex((x) => x.valor === d);
    const turnos = [...(horarios.data ?? [])].sort(
        (a, b) => ordem(a.diaSemana) - ordem(b.diaSemana) || a.horaInicio.localeCompare(b.horaInicio),
    );

    return (
        <div className="wrap">
            <div className="head">
                <div>
                    <p className="eyebrow">Nails Express · Equipe</p>
                    <h1>
                        Horários de <span>trabalho</span>
                    </h1>
                    <p className="mut">Os turnos de cada profissional definem os horários que aparecem no site.</p>
                </div>
                <Link className="lk" to="/admin">
                    ← Voltar à agenda
                </Link>
            </div>

            <h2 style={{ marginTop: 0 }}>De quem são os horários?</h2>
            {profissionais.isLoading && <p className="empty">Carregando profissionais...</p>}
            {profissionais.isError && <div className="note">{mensagemDeErro(profissionais.error)}</div>}
            <div className="chips">
                {(profissionais.data ?? []).map((p) => (
                    <button
                        key={p.id}
                        className="chip"
                        aria-pressed={profissionalId === p.id}
                        onClick={() => setEscolhida(p.id)}
                    >
                        {p.nome}
                    </button>
                ))}
            </div>
            {!profissionais.isLoading && (profissionais.data ?? []).length === 0 && (
                <p className="empty">Cadastre uma profissional primeiro.</p>
            )}

            {profissionalId !== null && (
                <>
                    <h2>Adicionar turno</h2>
                    <div className="painel">
                        <div className="g3">
                            <div>
                                <label htmlFor="dd">Dia da semana</label>
                                <select id="dd" value={dia} onChange={(e) => setDia(e.target.value as DiaSemana)}>
                                    {DIAS_SEMANA.map((d) => (
                                        <option key={d.valor} value={d.valor}>
                                            {d.nome}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="di">Início</label>
                                <input id="di" type="time" value={inicio} onChange={(e) => setInicio(e.target.value)} />
                            </div>
                            <div>
                                <label htmlFor="df">Fim</label>
                                <input id="df" type="time" value={fim} onChange={(e) => setFim(e.target.value)} />
                            </div>
                        </div>
                        <div className="act" style={{ justifyContent: "flex-start", marginTop: "1rem" }}>
                            <button
                                className="btn"
                                disabled={adicionar.isPending || !inicio || !fim}
                                onClick={() => adicionar.mutate()}
                            >
                                {adicionar.isPending ? "Salvando..." : "Adicionar turno"}
                            </button>
                        </div>
                    </div>

                    <h2>Turnos cadastrados</h2>
                    {horarios.isLoading && <p className="empty">Carregando turnos...</p>}
                    {turnos.map((t) => (
                        <div className="off" key={t.id}>
                            <span>
                                {DIAS_SEMANA.find((d) => d.valor === t.diaSemana)?.nome} · {hhmm(t.horaInicio)} às{" "}
                                {hhmm(t.horaFim)}
                            </span>
                            <button
                                className="sm perigo"
                                disabled={remover.isPending}
                                onClick={() => remover.mutate(t.id)}
                            >
                                Remover
                            </button>
                        </div>
                    ))}
                    {!horarios.isLoading && turnos.length === 0 && (
                        <p className="empty">Nenhum turno cadastrado. Sem turnos, o site não oferece horários para ela.</p>
                    )}
                </>
            )}
        </div>
    );
}