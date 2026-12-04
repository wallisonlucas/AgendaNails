import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addDays } from "date-fns";
import { ROTULO_STATUS, CLASSE_STATUS } from "../../components/ui/StatusBadge";
import { simboloDoServico } from "../../components/ui/Icone";
import { useToast } from "../../components/admin/Toast";
import { agendaDoDia, alterarStatus, reagendar } from "../../services/agendamentoService";
import { listarServicos } from "../../services/servicoService";
import { brl, diaLongo, horaDoAgendamento, isoDia, paraData } from "../../utils/formatar";
import { mensagemDeErro } from "../../utils/erros";
import type { StatusAgendamento } from "../../types";

const PROXIMOS: Record<StatusAgendamento, StatusAgendamento[]> = {
    PENDENTE: ["CONFIRMADO", "CANCELADO"],
    CONFIRMADO: ["CONCLUIDO", "CANCELADO"],
    CONCLUIDO: [],
    CANCELADO: [],
};

export default function AgendaDia() {
    const toast = useToast();
    const queryClient = useQueryClient();
    const [params, setParams] = useSearchParams();
    const dia = params.get("data") ?? isoDia(new Date());

    const [filtro, setFiltro] = useState("Todos");
    const [reagendando, setReagendando] = useState<number | null>(null);
    const [novaData, setNovaData] = useState("");
    const [novoHorario, setNovoHorario] = useState("");

    const servicos = useQuery({ queryKey: ["admin", "servicos"], queryFn: listarServicos });
    const agenda = useQuery({ queryKey: ["admin", "agenda", dia], queryFn: () => agendaDoDia(dia) });

    const atualizarAgenda = () => queryClient.invalidateQueries({ queryKey: ["admin", "agenda"] });

    const status = useMutation({
        mutationFn: ({ id, novo }: { id: number; novo: StatusAgendamento }) => alterarStatus(id, novo),
        onSuccess: (a) => {
            toast(a.status === "CANCELADO" ? "Agendamento cancelado" : `Status: ${ROTULO_STATUS[a.status]}`);
            atualizarAgenda();
        },
        onError: (e) => toast(mensagemDeErro(e)),
    });

    const remarcar = useMutation({
        mutationFn: ({ id, data, horario }: { id: number; data: string; horario: string }) =>
            reagendar(id, data, horario),
        onSuccess: () => {
            toast("Agendamento reagendado");
            setReagendando(null);
            atualizarAgenda();
        },
        onError: (e) => toast(mensagemDeErro(e)),
    });

    const irParaDia = (passo: number) => setParams({ data: isoDia(addDays(paraData(dia), passo)) });

    const porNome = new Map((servicos.data ?? []).map((s) => [s.nome, s]));
    const filtros = (servicos.data ?? []).filter((s) => s.ativo);
    const linhas = (agenda.data ?? []).filter((a) => filtro === "Todos" || a.servico === filtro);

    const abrirReagendar = (id: number, inicio: string) => {
        setReagendando(id);
        setNovaData(inicio.slice(0, 10));
        setNovoHorario(horaDoAgendamento(inicio));
    };

    return (
        <div className="wrap">
            <div className="head">
                <div>
                    <p className="eyebrow">Nails Express · Equipe</p>
                    <h1>
                        Agenda <span>do dia</span>
                    </h1>
                    <p className="mut">{diaLongo(dia)}</p>
                </div>
                <div className="act">
                    <button className="sm chip" onClick={() => irParaDia(-1)} aria-label="Dia anterior">
                        ‹
                    </button>
                    <button className="sm chip" onClick={() => irParaDia(1)} aria-label="Próximo dia">
                        ›
                    </button>
                    <Link className="lk" to="/">
                        Ver site →
                    </Link>
                </div>
            </div>

            <div className="chips">
                <button className="chip" onClick={() => setFiltro("Todos")} aria-pressed={filtro === "Todos"}>
                    Todos os serviços
                </button>
                {filtros.map((s) => (
                    <button key={s.id} className="chip" onClick={() => setFiltro(s.nome)} aria-pressed={filtro === s.nome}>
                        {simboloDoServico(s.nome)} {s.nome}
                    </button>
                ))}
            </div>

            <p className="mut" style={{ margin: "0 0 .8rem", fontSize: ".9rem" }}>
                Novos agendamentos entram como Pendente. Confirme ou cancele; depois de confirmado, dá para
                concluir ou cancelar.
            </p>

            {agenda.isLoading && <p className="empty">Carregando agenda...</p>}
            {agenda.isError && <div className="note">{mensagemDeErro(agenda.error)}</div>}

            <div>
                {linhas.map((a) => {
                    const detalhe = porNome.get(a.servico);
                    const opcoes = [a.status, ...PROXIMOS[a.status]];
                    return (
                        <div key={a.id}>
                            <div className="ap">
                                <span className="time">{horaDoAgendamento(a.inicio)}</span>
                                <span className="ic" aria-hidden="true">
                  {simboloDoServico(a.servico)}
                </span>
                                <div className="sv">
                                    <span className="t">{a.servico}</span>
                                    <br />
                                    <span className="s">
                    {detalhe ? `${detalhe.duracaoMinutos} min · ${brl(detalhe.preco)}` : ""}
                  </span>
                                </div>
                                <div className="cv">
                                    <span className="t">{a.cliente}</span>
                                    <br />
                                    <span className="s">com {a.profissional}</span>
                                </div>
                                <div className="act acts">
                                    <select
                                        className={`pill ${CLASSE_STATUS[a.status]}`}
                                        value={a.status}
                                        disabled={opcoes.length === 1 || status.isPending}
                                        aria-label={`Status de ${a.cliente}`}
                                        onChange={(e) => status.mutate({ id: a.id, novo: e.target.value as StatusAgendamento })}
                                    >
                                        {opcoes.map((o) => (
                                            <option key={o} value={o}>
                                                {ROTULO_STATUS[o]}
                                            </option>
                                        ))}
                                    </select>
                                    {(a.status === "PENDENTE" || a.status === "CONFIRMADO") && (
                                        <button className="sm" onClick={() => abrirReagendar(a.id, a.inicio)}>
                                            Reagendar
                                        </button>
                                    )}
                                </div>
                            </div>

                            {reagendando === a.id && (
                                <div className="painel">
                                    <div className="g2-form">
                                        <div>
                                            <label htmlFor={`rd-${a.id}`}>Nova data</label>
                                            <input id={`rd-${a.id}`} type="date" value={novaData} onChange={(e) => setNovaData(e.target.value)} />
                                        </div>
                                        <div>
                                            <label htmlFor={`rh-${a.id}`}>Novo horário</label>
                                            <input id={`rh-${a.id}`} type="time" step={900} value={novoHorario} onChange={(e) => setNovoHorario(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="act" style={{ justifyContent: "flex-start", marginTop: "1rem" }}>
                                        <button
                                            className="btn"
                                            disabled={remarcar.isPending || !novaData || !novoHorario}
                                            onClick={() => remarcar.mutate({ id: a.id, data: novaData, horario: novoHorario })}
                                        >
                                            Salvar novo horário
                                        </button>
                                        <button className="sm" onClick={() => setReagendando(null)}>
                                            Cancelar
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
                {!agenda.isLoading && linhas.length === 0 && (
                    <p className="empty">Nenhum horário neste dia. Use “Novo agendamento” para registrar um.</p>
                )}
            </div>
        </div>
    );
}
