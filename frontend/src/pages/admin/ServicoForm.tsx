import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { servicoService } from "../../services/servicoService";
import type { Servico } from "../../types";
import { servicoSchema, type ServicoValores } from "../../schemas/servicoSchema";
import Campo, { classeInput } from "../../components/ui/Campo";
import Botao from "../../components/ui/Botao";
import Aviso from "../../components/ui/Aviso";
import Card from "../../components/ui/Card";
import { aplicarErrosDeCampos, mensagemDoErro } from "../../utils/erros";

interface Props {
    inicial?: Servico;
    onSalvo: () => void;
    onCancelar: () => void;
}

export default function ServicoForm({ inicial, onSalvo, onCancelar }: Props) {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<ServicoValores>({
        resolver: zodResolver(servicoSchema),
        defaultValues: {
            nome: inicial?.nome ?? "",
            descricao: inicial?.descricao ?? "",
            preco: inicial ? String(inicial.preco) : "",
            duracaoMinutos: inicial ? String(inicial.duracaoMinutos) : "",
            ativo: inicial?.ativo ?? true,
        },
    });

    const salvar = useMutation({
        mutationFn: (v: ServicoValores) => {
            const req = {
                nome: v.nome,
                descricao: v.descricao || undefined,
                preco: Number(v.preco.replace(",", ".")),
                duracaoMinutos: Number(v.duracaoMinutos),
                ativo: v.ativo,
            };
            return inicial ? servicoService.atualizar(inicial.id, req) : servicoService.criar(req);
        },
        onSuccess: onSalvo,
        onError: (e) => aplicarErrosDeCampos(e, setError),
    });

    return (
        <Card>
            <form onSubmit={handleSubmit((v) => salvar.mutate(v))} noValidate className="space-y-4">
                <h2 className="font-semibold text-cobre-900">{inicial ? "Editar serviço" : "Novo serviço"}</h2>
                <Campo rotulo="Nome" erro={errors.nome?.message}>
                    <input className={classeInput} {...register("nome")} />
                </Campo>
                <Campo rotulo="Descrição (opcional)" erro={errors.descricao?.message}>
                    <input className={classeInput} {...register("descricao")} />
                </Campo>
                <div className="grid grid-cols-2 gap-4">
                    <Campo rotulo="Preço (R$)" erro={errors.preco?.message}>
                        <input className={classeInput} inputMode="decimal" {...register("preco")} />
                    </Campo>
                    <Campo rotulo="Duração (minutos)" erro={errors.duracaoMinutos?.message}>
                        <input className={classeInput} inputMode="numeric" {...register("duracaoMinutos")} />
                    </Campo>
                </div>
                <label className="flex items-center gap-2 text-sm text-cobre-900">
                    <input type="checkbox" {...register("ativo")} /> Serviço ativo (aparece no site)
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
