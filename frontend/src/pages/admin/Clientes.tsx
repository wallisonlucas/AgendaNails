import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { clienteService } from "../../services/clienteService";
import type { Cliente } from "../../types";
import ClienteForm from "./ClienteForm";
import Botao from "../../components/ui/Botao";
import Aviso from "../../components/ui/Aviso";
import Carregando from "../../components/ui/Carregando";
import { telefone } from "../../utils/formatar";
import { mensagemDoErro } from "../../utils/erros";

export default function Clientes() {
    const queryClient = useQueryClient();
    const [formAberto, setFormAberto] = useState(false);
    const [editando, setEditando] = useState<Cliente | undefined>();

    const lista = useQuery({ queryKey: ["clientes"], queryFn: clienteService.listar });

    const excluir = useMutation({
        mutationFn: (id: number) => clienteService.excluir(id),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["clientes"] }),
    });

    function fechar() {
        setFormAberto(false);
        setEditando(undefined);
    }

    function aoSalvar() {
        queryClient.invalidateQueries({ queryKey: ["clientes"] });
        fechar();
    }

    function pedirExclusao(c: Cliente) {
        if (window.confirm(`Excluir o cliente ${c.nome}?`)) excluir.mutate(c.id);
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="font-titulo text-3xl font-bold text-cobre-900">Clientes</h1>
                {!formAberto && <Botao onClick={() => setFormAberto(true)}>Novo cliente</Botao>}
            </div>

            {formAberto && <ClienteForm key={editando?.id ?? "novo"} inicial={editando} onSalvo={aoSalvar} onCancelar={fechar} />}
            {excluir.isError && <Aviso>{mensagemDoErro(excluir.error)}</Aviso>}

            {lista.isLoading && <Carregando />}
            {lista.error && <Aviso>{mensagemDoErro(lista.error)}</Aviso>}
            {lista.data?.length === 0 && <p className="text-cobre-700">Nenhum cliente cadastrado.</p>}

            <ul className="space-y-2">
                {lista.data?.map((c) => (
                    <li
                        key={c.id}
                        className="flex flex-col gap-2 rounded-xl border border-cobre-100 bg-white p-4 md:flex-row md:items-center md:justify-between"
                    >
                        <div>
                            <p className="font-medium text-cobre-900">{c.nome}</p>
                            <p className="text-sm text-cobre-700">
                                {telefone(c.telefone)}
                                {c.email && ` · ${c.email}`}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Link
                                to={`/admin/clientes/${c.id}/historico`}
                                className="inline-flex min-h-10 items-center rounded-lg px-4 text-sm font-medium text-cobre-700 hover:bg-cobre-50"
                            >
                                Histórico
                            </Link>
                            <Botao
                                variante="secundario"
                                onClick={() => {
                                    setEditando(c);
                                    setFormAberto(true);
                                }}
                            >
                                Editar
                            </Botao>
                            <Botao variante="perigo" onClick={() => pedirExclusao(c)}>
                                Excluir
                            </Botao>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
