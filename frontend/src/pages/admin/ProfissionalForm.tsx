import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profissionalService } from "../../services/profissionalService";
import { servicoService } from "../../services/servicoService";
import type { Profissional } from "../../types";
import { profissionalSchema, type ProfissionalValores } from "../../schemas/profissionalSchema";
import Campo, { classeInput } from "../../components/ui/Campo";
import Botao from "../../components/ui/Botao";
import Aviso from "../../components/ui/Aviso";
import Card from "../../components/ui/Card";
import { aplicarErrosDeCampos, mensagemDoErro } from "../../utils/erros";

interface Props {
    inicial?: Profissional;
    onSalvo: () => void;
    onCancelar: () => void;
}

export default function ProfissionalForm({ inicial, onSalvo, onCancelar }: Props) {
    const [servicoIds, setServicoIds] = useState<number[]>(inicial?.servicoIds ?? []);
    const [erroServicos, setErroServicos] = useState<string | null>(null);

    const servicos = useQuery({ queryKey: ["servicos", "admin"], queryFn: servicoService.listar });

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<ProfissionalValores>({
        resolver: zodResolver(profissionalSchema),
        defaultValues: {
            nome: inicial?.nome ?? "",
            especialidade: inicial?.especialidade ?? "",
            fotoUrl: inicial?.fotoUrl ?? "",
            ativo: inicial?.ativo ?? true,
        },
    });

    const salvar = useMutation({
        mutationFn: (v: ProfissionalValores) => {
            const req = {
                nome: v.nome,
                especialidade: v.especialidade || undefined,
                fotoUrl: v.fotoUrl || undefined,
                ativo: v.ativo,
                servicoIds,
            };
            return inicial
                ? profissionalService.atualizar(inicial.id, req)
                : profissionalService.criar(req);
        },
        onSuccess: onSalvo,
        onError: (e) => aplicarErrosDeCampos(e, setError),
    });

    function alternar(id: number) {
        setErroServicos(null);
        setServicoIds((atual) => (atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]));
    }

    function enviar(v: ProfissionalValores) {
        if (servicoIds.length === 0) {
            setErroServicos("Escolha ao menos um serviço.");
            return;
        }
        salvar.mutate(v);
    }

    return (
        <Card>
            <form onSubmit={handleSubmit(enviar)} noValidate className="space-y-4">
                <h2 className="font-semibold text-cobre-900">
                    {inicial ? "Editar profissional" : "Nova profissional"}
                </h2>
                <Campo rotulo="Nome" erro={errors.nome?.message}>
                    <input className={classeInput} {...register("nome")} />
                </Campo>
                <Campo rotulo="Especialidade (opcional)" erro={errors.especialidade?.message}>
                    <input className={classeInput} {...register("especialidade")} />
                </Campo>
                <Campo rotulo="Foto por URL (opcional)" erro={errors.fotoUrl?.message}>
                    <input className={classeInput} {...register("fotoUrl")} />
                </Campo>

                <fieldset>
                    <legend className="mb-1 text-sm font-medium text-cobre-900">Serviços que realiza</legend>
                    {servicos.isLoading && <p className="text-sm text-cobre-700">Carregando serviços...</p>}
                    <div className="grid gap-1 sm:grid-cols-2">
                        {servicos.data?.map((s) => (
                            <label key={s.id} className="flex items-center gap-2 text-sm text-cobre-900">
                                <input
                                    type="checkbox"
                                    checked={servicoIds.includes(s.id)}
                                    onChange={() => alternar(s.id)}
                                />
                                {s.nome}
                            </label>
                        ))}
                    </div>
                    {erroServicos && <p className="mt-1 text-sm text-red-600">{erroServicos}</p>}
                </fieldset>

                <label className="flex items-center gap-2 text-sm text-cobre-900">
                    <input type="checkbox" {...register("ativo")} /> Profissional ativa (aparece no site)
                </label>

                {salvar.isError && <Aviso>{mensagemDoErro(salvar.error)}</Aviso>}
                <div className="flex gap-2">
                    <Botao type="submit" disabled={salvar.isPending}>
                        Salvar
                    </Botao>
                    <Botao variante="secundario" onClick={onCancelar}>
                        Cancelar
                    </Botao>
                </div>
            </form>
        </Card>
    );
}
