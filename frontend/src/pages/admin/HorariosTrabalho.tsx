import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profissionalService } from "../../services/profissionalService";
import type { DiaSemana } from "../../types";
import { horarioSchema, type HorarioValores } from "../../schemas/profissionalSchema";
import Campo, { classeInput } from "../../components/ui/Campo";
import Botao from "../../components/ui/Botao";
import Aviso from "../../components/ui/Aviso";
import Card from "../../components/ui/Card";
import Carregando from "../../components/ui/Carregando";
import { DIAS_SEMANA, horaCurta, nomeDoDia, ordemDoDia } from "../../utils/formatar";
import { mensagemDoErro } from "../../utils/erros";

export default function HorariosTrabalho() {
    const id = Number(useParams().id);
    const queryClient = useQueryClient();

    const profissional = useQuery({
        queryKey: ["profissional", id],
        queryFn: () => profissionalService.buscar(id),
    });
    const horarios = useQuery({
        queryKey: ["horarios", id],
        queryFn: () => profissionalService.listarHorarios(id),
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<HorarioValores>({
        resolver: zodResolver(horarioSchema),
        defaultValues: { diaSemana: "MONDAY", horaInicio: "09:00", horaFim: "18:00" },
    });

    const atualizar = () => queryClient.invalidateQueries({ queryKey: ["horarios", id] });

    const adicionar = useMutation({
        mutationFn: (v: HorarioValores) =>
            profissionalService.adicionarHorario(id, {
                diaSemana: v.diaSemana as DiaSemana,
                horaInicio: v.horaInicio,
                horaFim: v.horaFim,
            }),
        onSuccess: () => {
            atualizar();
            reset();
        },
    });

    const remover = useMutation({
        mutationFn: (horarioId: number) => profissionalService.removerHorario(horarioId),
        onSuccess: atualizar,
    });

    const ordenados = [...(horarios.data ?? [])].sort(
        (a, b) =>
            ordemDoDia(a.diaSemana) - ordemDoDia(b.diaSemana) || a.horaInicio.localeCompare(b.horaInicio)
    );

    return (
        <div className="space-y-6">
            <div>
                <Link to="/admin/profissionais" className="text-sm text-cobre-700 hover:underline">
                    ← Voltar para profissionais
                </Link>
                <h1 className="mt-1 font-titulo text-3xl font-bold text-cobre-900">
                    Horários de {profissional.data?.nome ?? "trabalho"}
                </h1>
            </div>

            <Card>
                <form
                    onSubmit={handleSubmit((v) => adicionar.mutate(v))}
                    noValidate
                    className="grid gap-4 sm:grid-cols-4 sm:items-start"
                >
                    <Campo rotulo="Dia da semana" erro={errors.diaSemana?.message}>
                        <select className={classeInput} {...register("diaSemana")}>
                            {DIAS_SEMANA.map((d) => (
                                <option key={d.valor} value={d.valor}>
                                    {d.nome}
                                </option>
                            ))}
                        </select>
                    </Campo>
                    <Campo rotulo="Início" erro={errors.horaInicio?.message}>
                        <input type="time" className={classeInput} {...register("horaInicio")} />
                    </Campo>
                    <Campo rotulo="Fim" erro={errors.horaFim?.message}>
                        <input type="time" className={classeInput} {...register("horaFim")} />
                    </Campo>
                    <div className="sm:pt-6">
                        <Botao type="submit" className="w-full" disabled={adicionar.isPending}>
                            Adicionar turno
                        </Botao>
                    </div>
                </form>
                {adicionar.isError && (
                    <div className="mt-4">
                        <Aviso>{mensagemDoErro(adicionar.error)}</Aviso>
                    </div>
                )}
            </Card>

            {remover.isError && <Aviso>{mensagemDoErro(remover.error)}</Aviso>}
            {horarios.isLoading && <Carregando />}
            {horarios.error && <Aviso>{mensagemDoErro(horarios.error)}</Aviso>}
            {horarios.data?.length === 0 && (
                <p className="text-cobre-700">
                    Nenhum turno cadastrado. Sem turnos, não aparecem horários livres no site.
                </p>
            )}

            <ul className="space-y-2">
                {ordenados.map((h) => (
                    <li
                        key={h.id}
                        className="flex items-center justify-between rounded-xl border border-cobre-100 bg-white p-4"
                    >
                        <p className="text-cobre-900">
                            <span className="font-medium">{nomeDoDia(h.diaSemana)}</span> ·{" "}
                            {horaCurta(h.horaInicio)} às {horaCurta(h.horaFim)}
                        </p>
                        <Botao variante="perigo" disabled={remover.isPending} onClick={() => remover.mutate(h.id)}>
                            Remover
                        </Botao>
                    </li>
                ))}
            </ul>
        </div>
    );
}
