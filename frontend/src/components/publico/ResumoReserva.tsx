import type { Profissional, Servico } from "../../types";
import { brl, diaCurto } from "../../utils/formatar";

interface Props {
  servico?: Servico;
  profissional?: Profissional;
  data: string;
  horario: string | null;
  enviando: boolean;
}

export function ResumoReserva({ servico, profissional, data, horario, enviando }: Props) {
  return (
    <aside className="summary">
      <p className="eyebrow">SEU AGENDAMENTO</p>
      <h2>Quase tudo pronto.</h2>
      <dl>
        <div>
          <dt>Serviço</dt>
          <dd>{servico?.nome ?? "—"}</dd>
        </div>
        <div>
          <dt>Profissional</dt>
          <dd>{profissional?.nome ?? "—"}</dd>
        </div>
        <div>
          <dt>Data</dt>
          <dd>{diaCurto(data)}</dd>
        </div>
        <div>
          <dt>Horário</dt>
          <dd>{horario ?? "—"}</dd>
        </div>
      </dl>
      <div className="summary-total">
        <span>Valor a partir de</span>
        <strong>{servico ? brl(servico.preco) : "—"}</strong>
      </div>
      <button className="button button-primary confirm-button" type="submit" disabled={enviando}>
        {enviando ? "Enviando..." : "Confirmar agendamento"} <span>↗</span>
      </button>
      <small>Você receberá a confirmação pelo WhatsApp.</small>
    </aside>
  );
}
