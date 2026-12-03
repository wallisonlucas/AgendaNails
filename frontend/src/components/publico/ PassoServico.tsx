import type { Servico } from "../../types";
import { brl, duracao } from "../../utils/formatar";
import { caminhoDoServico, Icone } from "../ui/Icone";

interface Props {
  servicos: Servico[];
  escolhido: number | null;
  aoEscolher: (id: number) => void;
}

export function PassoServico({ servicos, escolhido, aoEscolher }: Props) {
  if (servicos.length === 0) return <p className="vazio">Nenhum serviço disponível no momento.</p>;

  return (
    <div className="booking-services">
      {servicos.map((s) => (
        <button
          type="button"
          key={s.id}
          className={escolhido === s.id ? "select-card selected" : "select-card"}
          onClick={() => aoEscolher(s.id)}
        >
          <Icone caminho={caminhoDoServico(s.nome)} />
          <span>
            <strong>{s.nome}</strong>
            <small>
              {duracao(s.duracaoMinutos)} · {brl(s.preco)}
            </small>
          </span>
          <i />
        </button>
      ))}
    </div>
  );
}
