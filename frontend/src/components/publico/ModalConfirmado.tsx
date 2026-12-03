import type { Agendamento } from "../../types";
import { diaCurto, horaDoAgendamento } from "../../utils/formatar";
import { Marca } from "../ui/Marca";

export function ModalConfirmado({ agendamento, aoFechar }: { agendamento: Agendamento; aoFechar: () => void }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Agendamento confirmado">
      <div className="success-modal">
        <button className="modal-close" onClick={aoFechar} aria-label="Fechar">
          ×
        </button>
        <Marca />
        <p className="eyebrow">HORÁRIO RESERVADO</p>
        <h2>Te esperamos!</h2>
        <p>
          Seu horário com <strong>{agendamento.profissional}</strong> foi solicitado para o dia{" "}
          <strong>
            {diaCurto(agendamento.inicio.slice(0, 10))}, às {horaDoAgendamento(agendamento.inicio)}
          </strong>
          .
        </p>
        <button className="button button-primary" onClick={aoFechar}>
          Concluir
        </button>
      </div>
    </div>
  );
}
