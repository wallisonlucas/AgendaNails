import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { clienteService } from "../../services/clienteService";
import type { Cliente } from "../../types";
import { clienteSchema, type ClienteValores } from "../../schemas/clienteSchema";
import Campo, { classeInput } from "../../components/ui/Campo";
import Botao from "../../components/ui/Botao";
import Aviso from "../../components/ui/Aviso";
import Card from "../../components/ui/Card";
import { mascaraTelefone, telefone } from "../../utils/formatar";
import { aplicarErrosDeCampos, mensagemDoErro } from "../../utils/erros";

interface Props {
    inicial?: Cliente;
    onSalvo: () => void;
    onCancelar: () => void;
}

export default function ClienteForm({ inicial, onSalvo, onCancelar }: Props) {
    const {
        register,
        handleSubmit,
        setValue,
        setError,
        formState: { errors },
    } = useForm<ClienteValores>({
        resolver: zodResolver(clienteSchema),
        defaultValues: {
            nome: inicial?.nome ?? "",
            telefone: inicial ? telefone(inicial.telefone) : "",
            email: inicial?.email ?? "",
        },
    });

    const salvar = useMutation({
        mutationFn: (v: ClienteValores) => {
            const req = { nome: v.nome, telefone: v.telefone, email: v.email || undefined };
            return inicial ? clienteService.atualizar(inicial.id, req) : clienteService.criar(req);
        },
        onSuccess: onSalvo,
        onError: (e) => aplicarErrosDeCampos(e, setError),
    });

    return (
        <Card>
            <form onSubmit={handleSubmit((v) => salvar.mutate(v))} noValidate className="space-y-4">
                <h2 className="font-semibold text-cobre-900">{inicial ? "Editar cliente" : "Novo cliente"}</h2>
                <Campo rotulo="Nome" erro={errors.nome?.message}>
                    <input className={classeInput} {...register("nome")} />
                </Campo>
                <Campo rotulo="Telefone" erro={errors.telefone?.message}>
                    <input
                        className={classeInput}
                        inputMode="tel"
                        {...register("telefone", {
                            onChange: (e) => setValue("telefone", mascaraTelefone(e.target.value)),
                        })}
                    />
                </Campo>
                <Campo rotulo="E-mail (opcional)" erro={errors.email?.message}>
                    <input className={classeInput} type="email" {...register("email")} />
                </Campo>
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
