import { useMemo } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { simboloDoServico } from "../../components/ui/Icone";
import { useToast } from "../../components/admin/Toast";
import { useReserva } from "../../hooks/useReserva";
import { dadosClienteSchema, type DadosCliente } from "../../schemas/clienteSchema";
import { agendar, horariosDisponiveis } from "../../services/agendamentoService";
import { listarProfissionaisAtivas } from "../../services/profissionalService";
import { listarServicos } from "../../services/servicoService";
import { brl, diaMesCurto, diaSemana3, duracao, hhmm, mes3, proximosDias } from "../../utils/formatar";
import { camposDoErro, mensagemDeErro, statusDoErro } from "../../utils/erros";

interface PreenchimentoDaCliente {
    cliente?: { nome: string; telefone: string; email: string | null };
}

export default function NovoAgendamento() {
    const navigate = useNavigate();
    const location = useLocation();
    const toast = useToast();
    const queryClient = useQueryClient();
    const preenchida = (location.state as PreenchimentoDaCliente | null)?.cliente;

    const { reserva, escolherServico, escolherProfissional, escolherData, escolherHorario } = useReserva();
    const dias = useMemo(() => proximosDias(7), []);

    const formulario = useForm<DadosCliente>({
        resolver: zodResolver(dadosClienteSchema),
        defaultValues: {
            nome: preenchida?.nome ?? "",
            telefone: preenchida?.telefone ?? "",
            email: preenchida?.email ?? "",
            observacoes: "",
        },
    });
    const { register, handleSubmit, setError, formState } = formulario;

    const servicos = useQuery({ queryKey: ["admin", "servicos"], queryFn: listarServicos });
    const ativos = (servicos.data ?? []).filter((s) => s.ativo);

    const profissionais = useQuery({
        queryKey: ["profissionais", reserva.servicoId],
        queryFn: () => listarProfissionaisAtivas(reserva.servicoId as number),
        enabled: reserva.servicoId !== null,
    });

    const pronto = reserva.servicoId !== null && reserva.profissionalId !== null;
    const horarios = useQuery({
        queryKey: ["disponibilidade", reserva.servicoId, reserva.profissionalId, reserva.data],
        queryFn: () =>
            horariosDisponiveis(reserva.servicoId as number, reserva.profissionalId as number, reserva.data),
        enabled: pronto,
    });

    const servico = ativos.find((s) => s.id === reserva.servicoId);
    const profissional = (profissionais.data ?? []).find((p) => p.id === reserva.profissionalId);

    const mutacao = useMutation({
        mutationFn: agendar,
        onSuccess: () => {
            toast(`Agendamento salvo para ${diaMesCurto(reserva.data)} às ${reserva.horario}`);
            queryClient.invalidateQueries({ queryKey: ["admin", "agenda"] });
            queryClient.invalidateQueries({ queryKey: ["disponibilidade"] });
            navigate(`/admin?data=${reserva.data}`);
        },
        onError: (erro) => {
            toast(mensagemDeErro(erro));
            if (statusDoErro(erro) === 409) {
                escolherHorario(null);
                queryClient.invalidateQueries({ queryKey: ["disponibilidade"] });
            }
            if (statusDoErro(erro) === 400) {
                for (const [campo, mensagem] of Object.entries(camposDoErro(erro))) {
                    const nome = campo.replace("cliente.", "") as keyof DadosCliente;
                    if (nome in dadosClienteSchema.shape) setError(nome, { message: mensagem });
                }
            }
        },
    });

    const salvar = handleSubmit((dados) => {
        if (reserva.servicoId === null || reserva.profissionalId === null) {
            toast("Escolha o serviço e a profissional.");
            return;
        }
        if (reserva.horario === null) {
            toast("Escolha um horário disponível.");
            return;
        }
        mutacao.mutate({
            servicoId: reserva.servicoId,
            profissionalId: reserva.profissionalId,
            data: reserva.data,
            horario: reserva.horario,
            cliente: { nome: dados.nome, telefone: dados.telefone, email: dados.email || undefined },
            observacoes: dados.observacoes || undefined,
        });
    });

    return (
        <div className="wrap">
            <div className="head">
                <div>
                    <p className="eyebrow">Nails Express · Equipe</p>
                    <h1>
                        Novo <span>agendamento</span>
                    </h1>
                    <p className="mut">Registre um horário manualmente.</p>
                </div>
                <Link className="lk" to="/admin">
                    ← Voltar à agenda
                </Link>
            </div>

            <form onSubmit={salvar} noValidate>
                <h2 style={{ marginTop: 0 }}>Qual serviço?</h2>
                {servicos.isLoading && <p className="empty">Carregando serviços...</p>}
                <div className="g2">
                    {ativos.map((s) => (
                        <button
                            type="button"
                            key={s.id}
                            className="opt"
                            aria-pressed={reserva.servicoId === s.id}
                            onClick={() => escolherServico(s.id)}
                        >
              <span className="ic" aria-hidden="true">
                {simboloDoServico(s.nome)}
              </span>
                            <div>
                                <b>{s.nome}</b>
                                <span className="mut">
                  {duracao(s.duracaoMinutos)} · {brl(s.preco)}
                </span>
                            </div>
                            <span className="dot" />
                        </button>
                    ))}
                </div>

                <h2>Com quem?</h2>
                {reserva.servicoId === null && <p className="mut">Escolha um serviço para ver quem o realiza.</p>}
                {reserva.servicoId !== null && !profissionais.isLoading && (profissionais.data ?? []).length === 0 && (
                    <p className="mut">Nenhuma profissional ativa realiza este serviço.</p>
                )}
                <div className="pros">
                    {(profissionais.data ?? []).map((p) => (
                        <button
                            type="button"
                            key={p.id}
                            className="pro"
                            aria-pressed={reserva.profissionalId === p.id}
                            onClick={() => escolherProfissional(p.id)}
                        >
                            <i>{p.nome[0]}</i>
                            {p.nome}
                        </button>
                    ))}
                </div>

                <h2>Dia e horário</h2>
                <div className="days">
                    {dias.map((d) => (
                        <button
                            type="button"
                            key={d}
                            className="day"
                            aria-pressed={reserva.data === d}
                            onClick={() => escolherData(d)}
                        >
                            {diaSemana3(d)}
                            <b>{d.slice(8, 10)}</b>
                            {mes3(d)}
                        </button>
                    ))}
                </div>
                {!pronto && <p className="mut">Escolha o serviço e a profissional para ver os horários.</p>}
                {pronto && horarios.isLoading && <p className="mut">Buscando horários...</p>}
                {pronto && !horarios.isLoading && (horarios.data ?? []).length === 0 && (
                    <p className="mut">Sem horários livres neste dia.</p>
                )}
                <div className="slots">
                    {(horarios.data ?? []).map((h) => {
                        const texto = hhmm(h);
                        return (
                            <button
                                type="button"
                                key={h}
                                className="slot"
                                aria-pressed={reserva.horario === texto}
                                onClick={() => escolherHorario(texto)}
                            >
                                {texto}
                            </button>
                        );
                    })}
                </div>

                <h2>Dados da cliente</h2>
                <div className="g3">
                    <div>
                        <label htmlFor="nm">Nome</label>
                        <input id="nm" placeholder="Nome completo" autoComplete="off" {...register("nome")} />
                        {formState.errors.nome && <span className="campo-erro">{formState.errors.nome.message}</span>}
                    </div>
                    <div>
                        <label htmlFor="tl">Telefone / WhatsApp</label>
                        <input id="tl" placeholder="(00) 00000-0000" inputMode="tel" {...register("telefone")} />
                        {formState.errors.telefone && <span className="campo-erro">{formState.errors.telefone.message}</span>}
                    </div>
                    <div>
                        <label htmlFor="ml">E-mail (opcional)</label>
                        <input id="ml" type="email" placeholder="voce@email.com" {...register("email")} />
                        {formState.errors.email && <span className="campo-erro">{formState.errors.email.message}</span>}
                    </div>
                </div>

                <div className="sum">
                    <div>
                        <b>{servico && profissional ? `${servico.nome} com ${profissional.nome}` : "Novo agendamento"}</b>
                        <span>
              {servico && reserva.horario
                  ? `${diaMesCurto(reserva.data)} às ${reserva.horario} · ${duracao(servico.duracaoMinutos)} · ${brl(servico.preco)}`
                  : "Escolha um horário disponível"}
            </span>
                    </div>
                    <button className="btn" type="submit" disabled={mutacao.isPending}>
                        {mutacao.isPending ? "Salvando..." : "Salvar agendamento ✓"}
                    </button>
                </div>
            </form>
        </div>
    );
}
