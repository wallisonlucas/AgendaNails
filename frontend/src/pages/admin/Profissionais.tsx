import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { profissionalService } from "../../services/profissionalService";
import type { Profissional } from "../../types";
import ProfissionalForm from "./ProfissionalForm";
import Botao from "../../components/ui/Botao";
import Aviso from "../../components/ui/Aviso";
import Carregando from "../../components/ui/Carregando";
import { mensagemDoErro } from "../../utils/erros";

export default function Profissionais() {
    const queryClient = useQueryClient();
    const [formAberto, setFormAberto] = useState(false);
    const [editando, setEditando] = useState<Profissional | undefined>();

    const lista = useQuery({
        queryKey: ["profissionais", "admin"],
        queryFn: profissionalService.listar,
    });

    const atualizar = () => {
        queryClient.invalidateQueries({ queryKey: ["profissionais"] });
    };

    const excluir = useMutation({
        mutationFn: (id: number) => profissionalService.excluir(id),
        onSuccess: atualizar,
    });

    function fechar() {
        setFormAberto(false);
        setEditando(undefined);
    }

    function pedirExclusao(p: Profissional) {
        if (window.confirm(`Excluir ${p.nome}? Se ela já tiver agendamentos, desative em vez de excluir.`)) {
            excluir.mutate(p.id);
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="font-titulo text-3xl font-bold text-cobre-900">Profissionais</h1>
                {!formAberto && <Botao onClick={() => setFormAberto(true)}>Nova profissional</Botao>}
            </div>

            {formAberto && (
                <ProfissionalForm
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
            {lista.data?.length === 0 && <p className="text-cobre-700">Nenhuma profissional cadastrada.</p>}

            <ul className="space-y-2">
                {lista.data?.map((p) => (
                    <li
                        key={p.id}
                        className="flex flex-col gap-2 rounded-xl border border-cobre-100 bg-white p-4 md:flex-row md:items-center md:justify-between"
                    >
                        <div>
                            <p className="font-medium text-cobre-900">
                                {p.nome}
                                {!p.ativo && (
                                    <span className="ml-2 rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-700">
                    Inativa
                  </span>
                                )}
                            </p>
                            <p className="text-sm text-cobre-700">
                                {p.especialidade ?? "Sem especialidade"} · {p.servicoIds.length} serviço(s)
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Link
                                to={`/admin/profissionais/${p.id}/horarios`}
                                className="inline-flex min-h-10 items-center rounded-lg px-4 text-sm font-medium text-cobre-700 hover:bg-cobre-50"
                            >
                                Horários
                            </Link>
                            <Botao
                                variante="secundario"
                                onClick={() => {
                                    setEditando(p);
                                    setFormAberto(true);
                                }}
                            >
                                Editar
                            </Botao>
                            <Botao variante="perigo" onClick={() => pedirExclusao(p)}>
                                Excluir
                            </Botao>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
