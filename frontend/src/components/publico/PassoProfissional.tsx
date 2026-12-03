import type { Profissional } from "../../types";
import { fotoDaProfissional } from "./CardProfissional";

interface Props {
  servicoEscolhido: boolean;
  profissionais: Profissional[];
  carregando: boolean;
  escolhida: number | null;
  aoEscolher: (id: number) => void;
}

export function PassoProfissional({ servicoEscolhido, profissionais, carregando, escolhida, aoEscolher }: Props) {
  if (!servicoEscolhido) return <p className="vazio">Escolha um serviço para ver quem o realiza.</p>;
  if (carregando) return <p className="carregando">Carregando profissionais...</p>;
  if (profissionais.length === 0) {
    return <p className="vazio">Nenhuma profissional disponível para este serviço.</p>;
  }

  return (
    <div className="booking-team">
      {profissionais.map((p, indice) => (
        <button
          type="button"
          key={p.id}
          className={escolhida === p.id ? "person-option selected" : "person-option"}
          onClick={() => aoEscolher(p.id)}
        >
          <img src={fotoDaProfissional(p, indice)} alt="" />
          <span>
            <strong>{p.nome}</strong>
            <small>{p.especialidade ?? "Profissional"}</small>
          </span>
          <i />
        </button>
      ))}
    </div>
  );
}
