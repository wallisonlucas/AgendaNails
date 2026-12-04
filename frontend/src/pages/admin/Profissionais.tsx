import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormProfissional } from "../../components/admin/FormProfissional";
import { useToast } from "../../components/admin/Toast";
import { excluirProfissional, listarProfissionais } from "../../services/profissionalService";
import { listarServicos } from "../../services/servicoService";
import { mensagemDeErro } from "../../utils/erros";
import type { Profissional } from "../../types";

export default function Profissionais() {
    const toast = useToast();
    const queryClient = useQueryClient();
    const [formAberto, setFormAberto] = useState<"novo" | number | null>(null);

    const profissionais = useQuery({ queryKey: ["admin", "profissionais"], queryFn: listarProfissionais });
    const servicos = useQuery({ queryKey: ["admin", "servicos"], queryFn: listarServicos });

    const atualizar = () => queryClient.invalidateQueries({ queryKey: ["admin", "profissionais"] });

    const excluir = useMutation({
        mutationFn: excluirProfissional,
        onSuccess: () => {
            toast("Profissional excluída");
            atualizar();
        },
        onError: (e) => toast(mensagemDeErro(e) + " Se ela já tem atendimentos, desative em vez de excluir."),
    });

    const concluirForm = () => {
        setFormAberto(null);
        atualizar();
    };

    const confirmarExclusao = (p: Profissional) => {
        if (window.confirm(`Excluir ${p.nome}?`)) excluir.mutate(p.id);
    };

    const nomesDosServicos = (p: Profissional) =>
        (servicos.data ?? [])
            .filter((s) => p.servicoIds.includes(s.id))
            .map((s) => s.nome)
            .join(", ");

    return (
        <div className="wrap">
            <div className="head">
                <div>
                    <p className="eyebrow">Nails Express · Equipe</p>
                    <h1>
                        Nossas <span>profissionais</span>
                    </h1>
                    <p className="mut">Quem atende e quais serviços cada uma realiza.</p>
                </div>
                <div className="act">
                    <button className="btn" onClick={() => setFormAberto(formAberto === "novo" ? null : "novo")}>
                        Nova profissional
                    </button>
                    <Link className="lk" to="/admin">
                        ← Voltar à agenda
                    </Link>
                </div>
            </div>

            {formAberto === "novo" && (
                <FormProfissional servicos={servicos.data ?? []} aoConcluir={concluirForm} />
            )}
            {profissionais.isLoading && <p className="empty">Carregando profissionais...</p>}
            {profissionais.isError && <div className="note">{mensagemDeErro(profissionais.error)}</div>}

            {(profissionais.data ?? []).map((p) => (
                <div key={p.id}>
                    <div className="linha">
                        <div>
                            <span className="t">{p.nome}</span>
                            <br />
                            <span className="mut">
                {p.especialidade ?? "Profissional"}
                                {nomesDosServicos(p) ? ` · ${nomesDosServicos(p)}` : ""}
                                {p.ativo ? "" : " · desativada"}
              </span>
                        </div>
                        <div className="act">
                            <Link className="sm lk" to="/admin/disponibilidade" state={{ profissionalId: p.id }}>
                                Horários
                            </Link>
                            <button className="sm" onClick={() => setFormAberto(formAberto === p.id ? null : p.id)}>
                                Editar
                            </button>
                            <button className="sm perigo" onClick={() => confirmarExclusao(p)} disabled={excluir.isPending}>
                                Excluir
                            </button>
                        </div>
                    </div>
                    {formAberto === p.id && (
                        <FormProfissional profissional={p} servicos={servicos.data ?? []} aoConcluir={concluirForm} />
                    )}
                </div>
            ))}
            {!profissionais.isLoading && (profissionais.data ?? []).length === 0 && (
                <p className="empty">Nenhuma profissional cadastrada ainda.</p>
            )}
        </div>
    );
}
