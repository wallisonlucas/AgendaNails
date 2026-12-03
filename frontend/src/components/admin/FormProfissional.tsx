import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { profissionalSchema, type DadosProfissional } from "../../schemas/profissionalSchema";
import { atualizarProfissional, criarProfissional } from "../../services/profissionalService";
import { camposDoErro, mensagemDeErro } from "../../utils/erros";
import type { Profissional, Servico } from "../../types";
import { useToast } from "./Toast";

interface Props {
  profissional?: Profissional;
  servicos: Servico[];
  aoConcluir: () => void;
}

export function FormProfissional({ profissional, servicos, aoConcluir }: Props) {
  const toast = useToast();
  const [servicoIds, setServicoIds] = useState<number[]>(profissional?.servicoIds ?? []);

  const { register, handleSubmit, setError, formState } = useForm<DadosProfissional>({
    resolver: zodResolver(profissionalSchema),
    defaultValues: {
      nome: profissional?.nome ?? "",
      especialidade: profissional?.especialidade ?? "",
      fotoUrl: profissional?.fotoUrl ?? "",
      ativo: profissional?.ativo ?? true,
    },
  });

  const alternar = (id: number) =>
    setServicoIds((atuais) => (atuais.includes(id) ? atuais.filter((x) => x !== id) : [...atuais, id]));

  const mutacao = useMutation({
    mutationFn: (dados: DadosProfissional) => {
      const corpo = {
        nome: dados.nome,
        especialidade: dados.especialidade || undefined,
        fotoUrl: dados.fotoUrl || undefined,
        ativo: dados.ativo,
        servicoIds,
      };
      return profissional ? atualizarProfissional(profissional.id, corpo) : criarProfissional(corpo);
    },
    onSuccess: () => {
      toast(profissional ? "Profissional atualizada" : "Profissional cadastrada");
      aoConcluir();
    },
    onError: (erro) => {
      for (const [campo, mensagem] of Object.entries(camposDoErro(erro))) {
        const nome = campo as keyof DadosProfissional;
        if (nome in profissionalSchema.shape) setError(nome, { message: mensagem });
      }
      toast(mensagemDeErro(erro));
    },
  });

  const erros = formState.errors;

  return (
    <form className="painel" onSubmit={handleSubmit((d) => mutacao.mutate(d))} noValidate>
      <div className="g3">
        <div>
          <label htmlFor="pn">Nome</label>
          <input id="pn" {...register("nome")} />
          {erros.nome && <span className="campo-erro">{erros.nome.message}</span>}
        </div>
        <div>
          <label htmlFor="pe">Especialidade</label>
          <input id="pe" placeholder="Nail designer" {...register("especialidade")} />
          {erros.especialidade && <span className="campo-erro">{erros.especialidade.message}</span>}
        </div>
        <div>
          <label htmlFor="pf">Foto (endereço da imagem, opcional)</label>
          <input id="pf" {...register("fotoUrl")} />
          {erros.fotoUrl && <span className="campo-erro">{erros.fotoUrl.message}</span>}
        </div>
      </div>

      <h3 style={{ marginBottom: ".6rem" }}>Serviços que realiza</h3>
      <div className="checks">
        {servicos.map((s) => (
          <label key={s.id}>
            <input type="checkbox" checked={servicoIds.includes(s.id)} onChange={() => alternar(s.id)} />
            {s.nome}
          </label>
        ))}
      </div>
      {servicos.length === 0 && <p className="mut">Cadastre serviços primeiro.</p>}

      <div className="checks" style={{ marginTop: "1rem" }}>
        <label>
          <input type="checkbox" {...register("ativo")} /> Profissional ativa (aparece no site)
        </label>
      </div>
      <div className="act" style={{ justifyContent: "flex-start", marginTop: "1rem" }}>
        <button className="btn" disabled={mutacao.isPending}>
          {mutacao.isPending ? "Salvando..." : "Salvar"}
        </button>
        <button type="button" className="sm" onClick={aoConcluir}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
