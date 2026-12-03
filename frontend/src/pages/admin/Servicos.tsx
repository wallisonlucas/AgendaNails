import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { servicoService } from "../../services/servicoService";
import type { Servico } from "../../types";
import ServicoForm from "./ServicoForm";
import Botao from "../../components/ui/Botao";
import Aviso from "../../components/ui/Aviso";
import Carregando from "../../components/ui/Carregando";
import { moeda } from "../../utils/formatar";
import { mensagemDoErro } from "../../utils/erros";

export default function Servicos() {
    const queryClient = useQueryClient();
    const [formAberto, setFormAberto] = useState(false);
    const [editando, setEditando] = useState<Servico | undefined>();

    const lista = useQuery({ queryKey: ["servicos", "admin"], queryFn: servicoService.listar });

    const atualizar = () => {
        queryClient.invalidateQueries({ queryKey: ["servicos"] });
    };

    const excluir = useMutation({
        mutationFn: (id: number) => servicoService.excluir(id),
        onSuccess: atualizar,
    });

    function fechar() {
        setFormAberto(false);
        setEditando(undefined);
    }

    function pedirExclusao(s: Servico) {
        if (window.confirm(`Excluir o serviço ${s.nome}? Se já tiver agendamentos, desative em vez de excluir.`)) {
            excluir.mutate(s.id);
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="font-titulo text-3xl font-bold text-cobre-900">Serviços</h1>
                {!formAberto && <Botao onClick={() => setFormAberto(true)}>Novo serviço</Botao>}
            </div>

            {formAberto && (
                <ServicoForm
                    key={editando?.id ?? "novo"}
                    inicial={editando}
                    onSalvo={() => {
                        atualizar();
                        fechar();
                    }}
                    onCancelar={fechar}
                />
            )}
            {excluir.isError && <Aviso>{mensagemDoErro(excluir.error)}</Aviso>}

            {lista.isLoading && <Carregando />}
            {lista.error && <Aviso>{mensagemDoErro(lista.error)}</Aviso>}
            {lista.data?.length === 0 && <p className="text-cobre-700">Nenhum serviço cadastrado.</p>}

            <ul className="space-y-2">
                {lista.data?.map((s) => (
                    <li
                        key={s.id}
                        className="flex flex-col gap-2 rounded-xl border border-cobre-100 bg-white p-4 md:flex-row md:items-center md:justify-between"
                    >
                        <div>
                            <p className="font-medium text-cobre-900">
                                {s.nome}
                                {!s.ativo && (
                                    <span className="ml-2 rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-700">
                    Inativo
                  </span>
                                )}
                            </p>
                            <p className="text-sm text-cobre-700">
                                {s.duracaoMinutos} min · {moeda(s.preco)}
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <Botao
                                variante="secundario"
                                onClick={() => {
                                    setEditando(s);
                                    setFormAberto(true);
                                }}
                            >
                                Editar
                            </Botao>
                            <Botao variante="perigo" onClick={() => pedirExclusao(s)}>
                                Excluir
                            </Botao>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
