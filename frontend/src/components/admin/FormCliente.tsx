import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { dadosClienteSchema, type DadosCliente } from "../../schemas/clienteSchema";
import { atualizarCliente, criarCliente } from "../../services/clienteService";
import { camposDoErro, mensagemDeErro } from "../../utils/erros";
import type { Cliente } from "../../types";
import { useToast } from "./Toast";

interface Props {
  cliente?: Cliente;
  aoConcluir: () => void;
}

export function FormCliente({ cliente, aoConcluir }: Props) {
  const toast = useToast();
  const { register, handleSubmit, setError, formState } = useForm<DadosCliente>({
    resolver: zodResolver(dadosClienteSchema),
    defaultValues: {
      nome: cliente?.nome ?? "",
      telefone: cliente?.telefone ?? "",
      email: cliente?.email ?? "",
      observacoes: "",
    },
  });

  const mutacao = useMutation({
    mutationFn: (dados: DadosCliente) => {
      const corpo = { nome: dados.nome, telefone: dados.telefone, email: dados.email || undefined };
      return cliente ? atualizarCliente(cliente.id, corpo) : criarCliente(corpo);
    },
    onSuccess: () => {
      toast(cliente ? "Cliente atualizada" : "Cliente cadastrada");
      aoConcluir();
    },
    onError: (erro) => {
      for (const [campo, mensagem] of Object.entries(camposDoErro(erro))) {
        const nome = campo as keyof DadosCliente;
        if (nome in dadosClienteSchema.shape) setError(nome, { message: mensagem });
      }
      toast(mensagemDeErro(erro));
    },
  });

  return (
    <form className="painel" onSubmit={handleSubmit((d) => mutacao.mutate(d))} noValidate>
      <div className="g3">
        <div>
          <label htmlFor="cn">Nome</label>
          <input id="cn" {...register("nome")} />
          {formState.errors.nome && <span className="campo-erro">{formState.errors.nome.message}</span>}
        </div>
        <div>
          <label htmlFor="ct">Telefone / WhatsApp</label>
          <input id="ct" inputMode="tel" {...register("telefone")} />
          {formState.errors.telefone && <span className="campo-erro">{formState.errors.telefone.message}</span>}
        </div>
        <div>
          <label htmlFor="ce">E-mail (opcional)</label>
          <input id="ce" type="email" {...register("email")} />
          {formState.errors.email && <span className="campo-erro">{formState.errors.email.message}</span>}
        </div>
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
