import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormCliente } from "../../components/admin/FormCliente";
import { useToast } from "../../components/admin/Toast";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { excluirCliente, historicoDoCliente, listarClientes } from "../../services/clienteService";
import { diaMesCurto, horaDoAgendamento } from "../../utils/formatar";
import { mensagemDeErro } from "../../utils/erros";
import type { Cliente } from "../../types";

function Historico({ clienteId }: { clienteId: number }) {
    const historico = useQuery({
        queryKey: ["admin", "historico", clienteId],
        queryFn: () => historicoDoCliente(clienteId),
    });

    if (historico.isLoading) return <p className="mut">Carregando histórico...</p>;
    if (historico.isError) return <div className="note">{mensagemDeErro(historico.error)}</div>;
    if ((historico.data ?? []).length === 0) return <p className="mut">Ainda não há atendimentos.</p>;

    return (
        <div>
            {(historico.data ?? []).map((a) => (
                <div className="off" key={a.id}>
          <span>
            {diaMesCurto(a.inicio.slice(0, 10))} às {horaDoAgendamento(a.inicio)} · {a.servico} com {a.profissional}
          </span>
                    <StatusBadge status={a.status} />
                </div>
            ))}
        </div>
    );
}

export default function Clientes() {
    const navigate = useNavigate();
    const toast = useToast();
    const queryClient = useQueryClient();

    const [busca, setBusca] = useState("");
    const [formAberto, setFormAberto] = useState<"novo" | number | null>(null);
    const [historicoAberto, setHistoricoAberto] = useState<number | null>(null);

    const clientes = useQuery({ queryKey: ["admin", "clientes"], queryFn: listarClientes });

    const excluir = useMutation({
        mutationFn: excluirCliente,
        onSuccess: () => {
            toast("Cliente excluída");
            queryClient.invalidateQueries({ queryKey: ["admin", "clientes"] });
        },
        onError: (e) => toast(mensagemDeErro(e)),
    });

    const termo = busca.trim().toLowerCase();
    const digitos = termo.replace(/\D/g, "");
    const lista = (clientes.data ?? []).filter(
        (c) =>
            !termo ||
            c.nome.toLowerCase().includes(termo) ||
            (digitos.length > 0 && c.telefone.replace(/\D/g, "").includes(digitos)),
    );

    const concluirForm = () => {
        setFormAberto(null);
        queryClient.invalidateQueries({ queryKey: ["admin", "clientes"] });
    };

    const confirmarExclusao = (c: Cliente) => {
        if (window.confirm(`Excluir ${c.nome}? Só é possível se ela não tiver agendamentos.`)) {
            excluir.mutate(c.id);
        }
    };

    return (
        <>
            <div className="wrap">
                <div className="head" style={{ marginBottom: "2rem" }}>
                    <div>
                        <p className="eyebrow">Nails Express . EQUIPE</p>
                        <h1>
                            Nossas <span>clientes</span>
                        </h1>
                        <p className="mut">Quem já passou pelo studio.</p>
                    </div>
                    <Link className="lk" to="/admin">
                        ← Voltar à agenda
                    </Link>
                </div>
            </div>

            <div className="band">
                <div className="wrap stats">
                    <div className="stat">
                        <b>{clientes.data?.length ?? "—"}</b>Clientes cadastradas
                    </div>
                </div>
            </div>

            <div className="wrap">
                <div className="tools" style={{ gridTemplateColumns: "1fr auto" }}>
                    <input
                        type="search"
                        placeholder="Buscar por nome ou telefone"
                        aria-label="Buscar cliente"
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                    />
                    <button className="btn" onClick={() => setFormAberto(formAberto === "novo" ? null : "novo")}>
                        Nova cliente
                    </button>
                </div>

                {formAberto === "novo" && <FormCliente aoConcluir={concluirForm} />}
                {clientes.isLoading && <p className="empty">Carregando clientes...</p>}
                {clientes.isError && <div className="note">{mensagemDeErro(clientes.error)}</div>}

                {lista.map((c) => (
                    <div key={c.id}>
                        <div className="cl">
              <span className="av" aria-hidden="true">
                {c.nome[0]}
              </span>
                            <div>
                <span className="t serif" style={{ fontSize: "1.5rem" }}>
                  {c.nome}
                </span>
                                <br />
                                <span className="mut">
                  {c.telefone}
                                    {c.email ? ` · ${c.email}` : ""}
                </span>
                            </div>
                            <div className="tags">
                                <button
                                    className="sm"
                                    onClick={() => setHistoricoAberto(historicoAberto === c.id ? null : c.id)}
                                >
                                    Histórico
                                </button>
                                <button className="sm" onClick={() => setFormAberto(formAberto === c.id ? null : c.id)}>
                                    Editar
                                </button>
                            </div>
                            <div className="vis">
                                <button
                                    className="sm"
                                    onClick={() => navigate("/admin/novo", { state: { cliente: c } })}
                                >
                                    Agendar
                                </button>
                            </div>
                            <button className="sm perigo" onClick={() => confirmarExclusao(c)} disabled={excluir.isPending}>
                                Excluir
                            </button>
                        </div>
                        {formAberto === c.id && <FormCliente cliente={c} aoConcluir={concluirForm} />}
                        {historicoAberto === c.id && <Historico clienteId={c.id} />}
                    </div>
                ))}
                {!clientes.isLoading && lista.length === 0 && (
                    <p className="empty">Nenhuma cliente encontrada. Revise a busca ou cadastre uma nova.</p>
                )}
            </div>
        </>
    );
}
