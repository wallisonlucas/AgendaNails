import type { Servico } from "../../types";
import { brl, duracao } from "../../utils/formatar";
import { caminhoDoServico, Icone } from "../ui/Icone";

export function CardServico({ servico, numero }: { servico: Servico; numero: number }) {
  return (
    <article className="service-card">
      <span className="service-number">{String(numero).padStart(2, "0")}</span>
      <span className="service-icon">
        <Icone caminho={caminhoDoServico(servico.nome)} tamanho={34} />
      </span>
      <h3>{servico.nome}</h3>
      <p>{servico.descricao ?? ""}</p>
      <div>
        <strong>{brl(servico.preco)}</strong>
        <span>{duracao(servico.duracaoMinutos)}</span>
      </div>
    </article>
  );
}
