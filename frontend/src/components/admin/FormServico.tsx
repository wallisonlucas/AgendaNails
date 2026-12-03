import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { servicoSchema, type DadosServico } from "../../schemas/servicoSchema";
import { atualizarServico, criarServico } from "../../services/servicoService";
import { camposDoErro, mensagemDeErro } from "../../utils/erros";
import type { Servico } from "../../types";
import { useToast } from "./Toast";

interface Props {
  servico?: Servico;
  aoConcluir: () => void;
}

export function FormServico({ servico, aoConcluir }: Props) {
  const toast = useToast();
  const { register, handleSubmit, setError, formState } = useForm<DadosServico>({
    resolver: zodResolver(servicoSchema),
    defaultValues: {
      nome: servico?.nome ?? "",
      descricao: servico?.descricao ?? "",
      preco: servico ? String(servico.preco) : "",
      duracaoMinutos: servico ? String(servico.duracaoMinutos) : "",
      ativo: servico?.ativo ?? true,
    },
  });

  const mutacao = useMutation({
    mutationFn: (dados: DadosServico) => {
      const corpo = {
        nome: dados.nome,
        descricao: dados.descricao || undefined,
        preco: Number(dados.preco.replace(",", ".")),
        duracaoMinutos: Number(dados.duracaoMinutos),
        ativo: dados.ativo,
      };
      return servico ? atualizarServico(servico.id, corpo) : criarServico(corpo);
    },
    onSuccess: () => {
      toast(servico ? "Serviço atualizado" : "Serviço cadastrado");
      aoConcluir();
    },
    onError: (erro) => {
      for (const [campo, mensagem] of Object.entries(camposDoErro(erro))) {
        const nome = campo as keyof DadosServico;
        if (nome in servicoSchema.shape) setError(nome, { message: mensagem });
      }
      toast(mensagemDeErro(erro));
    },
  });

  const erros = formState.errors;

  return (
    <form className="painel" onSubmit={handleSubmit((d) => mutacao.mutate(d))} noValidate>
      <div className="g3">
        <div>
          <label htmlFor="sn">Nome</label>
          <input id="sn" {...register("nome")} />
          {erros.nome && <span className="campo-erro">{erros.nome.message}</span>}
        </div>
        <div>
          <label htmlFor="sp">Preço (R$)</label>
          <input id="sp" inputMode="decimal" placeholder="55,00" {...register("preco")} />
          {erros.preco && <span className="campo-erro">{erros.preco.message}</span>}
        </div>
        <div>
          <label htmlFor="sd">Duração (minutos)</label>
          <input id="sd" inputMode="numeric" placeholder="45" {...register("duracaoMinutos")} />
          {erros.duracaoMinutos && <span className="campo-erro">{erros.duracaoMinutos.message}</span>}
        </div>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <label htmlFor="sx">Descrição (opcional)</label>
        <input id="sx" {...register("descricao")} />
        {erros.descricao && <span className="campo-erro">{erros.descricao.message}</span>}
      </div>
      <div className="checks" style={{ marginTop: "1rem" }}>
        <label>
          <input type="checkbox" {...register("ativo")} /> Serviço ativo (aparece no site)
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
