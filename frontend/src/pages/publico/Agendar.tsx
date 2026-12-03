import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Aviso } from "../../components/ui/Aviso";
import { PassoServico } from "../../components/publico/PassoServico";
import { PassoProfissional } from "../../components/publico/PassoProfissional";
import { PassoDataHorario } from "../../components/publico/PassoDataHorario";
import { PassoDados } from "../../components/publico/PassoDados";
import { ResumoReserva } from "../../components/publico/ResumoReserva";
import { ModalConfirmado } from "../../components/publico/ModalConfirmado";
import { useReserva } from "../../hooks/useReserva";
import { dadosClienteSchema, type DadosCliente } from "../../schemas/clienteSchema";
import { listarServicosAtivos } from "../../services/servicoService";
import { listarProfissionaisAtivas } from "../../services/profissionalService";
import { agendar, horariosDisponiveis } from "../../services/agendamentoService";
import { camposDoErro, mensagemDeErro, statusDoErro } from "../../utils/erros";
import type { Agendamento } from "../../types";

function EtapaDoAgendamento({ numero, titulo, children }: { numero: string; titulo: string; children: ReactNode }) {
    return (
        <section className="booking-step">
            <div className="step-heading">
                <span>{numero}</span>
                <h2>{titulo}</h2>
            </div>
            {children}
        </section>
    );
}

export default function Agendar() {
    const queryClient = useQueryClient();
    const { reserva, escolherServico, escolherProfissional, escolherData, escolherHorario, limpar } = useReserva();
    const [aviso, setAviso] = useState<string | null>(null);
    const [confirmado, setConfirmado] = useState<Agendamento | null>(null);

    const formulario = useForm<DadosCliente>({
        resolver: zodResolver(dadosClienteSchema),
        defaultValues: { nome: "", telefone: "", email: "", observacoes: "" },
    });

    const servicos = useQuery({ queryKey: ["servicos"], queryFn: listarServicosAtivos });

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

    const servico = (servicos.data ?? []).find((s) => s.id === reserva.servicoId);
    const profissional = (profissionais.data ?? []).find((p) => p.id === reserva.profissionalId);

    const mutacao = useMutation({
        mutationFn: agendar,
        onSuccess: (novo) => {
            setConfirmado(novo);
            formulario.reset();
            limpar();
            queryClient.invalidateQueries({ queryKey: ["disponibilidade"] });
            window.scrollTo({ top: 0, behavior: "smooth" });
        },
        onError: (erro) => {
            const status = statusDoErro(erro);
            if (status === 409) {
                // o horário foi ocupado por outra pessoa: atualiza a lista e pede nova escolha
                escolherHorario(null);
                queryClient.invalidateQueries({ queryKey: ["disponibilidade"] });
            }
            if (status === 400) {
                for (const [campo, mensagem] of Object.entries(camposDoErro(erro))) {
                    const nome = campo.replace("cliente.", "") as keyof DadosCliente;
                    if (nome in dadosClienteSchema.shape) formulario.setError(nome, { message: mensagem });
                }
            }
            setAviso(mensagemDeErro(erro));
        },
    });

    const enviar = formulario.handleSubmit((dados) => {
        setAviso(null);
        if (reserva.servicoId === null || reserva.profissionalId === null || reserva.horario === null) {
            setAviso("Escolha o serviço, a profissional, a data e o horário.");
            return;
        }
        mutacao.mutate({
            servicoId: reserva.servicoId,
            profissionalId: reserva.profissionalId,
            data: reserva.data,
            horario: reserva.horario,
            cliente: {
                nome: dados.nome,
                telefone: dados.telefone,
                email: dados.email || undefined,
            },
            observacoes: dados.observacoes || undefined,
        });
    });

    return (
        <div className="booking-page">
            <section className="booking-intro">
                <p className="eyebrow">AGENDE SEU MOMENTO</p>
                <h1>
                    Seu horário,
                    <br />
                    <em>do seu jeito.</em>
                </h1>
                <p>Escolha o serviço, a profissional e o melhor momento para você. É rápido e simples.</p>
            </section>

            <form className="booking-layout" onSubmit={enviar} noValidate>
                <div className="booking-main">
                    {aviso && <Aviso>{aviso}</Aviso>}
                    {servicos.isError && <Aviso>{mensagemDeErro(servicos.error)}</Aviso>}

                    <EtapaDoAgendamento numero="01" titulo="Escolha o serviço">
                        {servicos.isLoading ? (
                            <p className="carregando">Carregando serviços...</p>
                        ) : (
                            <PassoServico
                                servicos={servicos.data ?? []}
                                escolhido={reserva.servicoId}
                                aoEscolher={escolherServico}
                            />
                        )}
                    </EtapaDoAgendamento>

                    <EtapaDoAgendamento numero="02" titulo="Com quem você quer cuidar de você?">
                        <PassoProfissional
                            servicoEscolhido={reserva.servicoId !== null}
                            profissionais={profissionais.data ?? []}
                            carregando={profissionais.isLoading}
                            escolhida={reserva.profissionalId}
                            aoEscolher={escolherProfissional}
                        />
                    </EtapaDoAgendamento>

                    <EtapaDoAgendamento numero="03" titulo="Data e horário">
                        <PassoDataHorario
                            pronto={pronto}
                            data={reserva.data}
                            aoEscolherData={escolherData}
                            horario={reserva.horario}
                            aoEscolherHorario={escolherHorario}
                            horarios={horarios.data}
                            carregando={horarios.isLoading}
                            erro={horarios.isError}
                        />
                    </EtapaDoAgendamento>

                    <EtapaDoAgendamento numero="04" titulo="Seus dados">
                        <PassoDados register={formulario.register} erros={formulario.formState.errors} />
                    </EtapaDoAgendamento>
                </div>

                <ResumoReserva
                    servico={servico}
                    profissional={profissional}
                    data={reserva.data}
                    horario={reserva.horario}
                    enviando={mutacao.isPending}
                />
            </form>

            {confirmado && <ModalConfirmado agendamento={confirmado} aoFechar={() => setConfirmado(null)} />}
        </div>
    );
}
