import type { StatusAgendamento } from "../../types";

export const ROTULO_STATUS: Record<StatusAgendamento, string> = {
  PENDENTE: "Pendente",
  CONFIRMADO: "Confirmado",
  CONCLUIDO: "Concluído",
  CANCELADO: "Cancelado",
};

export const CLASSE_STATUS: Record<StatusAgendamento, string> = {
  PENDENTE: "st-Pendente",
  CONFIRMADO: "st-Confirmado",
  CONCLUIDO: "st-Concluído",
  CANCELADO: "st-Cancelado",
};

export function StatusBadge({ status }: { status: StatusAgendamento }) {
  return <span className={`pill ${CLASSE_STATUS[status]}`}>{ROTULO_STATUS[status]}</span>;
}
