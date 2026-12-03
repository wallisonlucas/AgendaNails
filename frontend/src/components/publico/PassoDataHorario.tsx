import { useMemo } from "react";
import { diaSemanaAbrev, hhmm, mesAno, proximosDias } from "../../utils/formatar";

interface Props {
  pronto: boolean;
  data: string;
  aoEscolherData: (data: string) => void;
  horario: string | null;
  aoEscolherHorario: (horario: string) => void;
  horarios: string[] | undefined;
  carregando: boolean;
  erro: boolean;
}

export function PassoDataHorario({
  pronto,
  data,
  aoEscolherData,
  horario,
  aoEscolherHorario,
  horarios,
  carregando,
  erro,
}: Props) {
  const dias = useMemo(() => proximosDias(10), []);

  return (
    <>
      <p className="month-label">{mesAno(data)}</p>
      <div className="date-row">
        {dias.map((dia) => (
          <button
            type="button"
            key={dia}
            className={data === dia ? "date-option selected" : "date-option"}
            onClick={() => aoEscolherData(dia)}
          >
            <small>{diaSemanaAbrev(dia)}</small>
            <strong>{dia.slice(8, 10)}</strong>
          </button>
        ))}
      </div>

      <p className="available-label">Horários disponíveis</p>
      {!pronto && <p className="vazio">Escolha o serviço e a profissional para ver os horários.</p>}
      {pronto && carregando && <p className="carregando">Buscando horários...</p>}
      {pronto && erro && <p className="vazio">Não foi possível carregar os horários.</p>}
      {pronto && !carregando && !erro && horarios && horarios.length === 0 && (
        <p className="vazio">Sem horários neste dia. Escolha outra data.</p>
      )}
      <div className="time-grid">
        {(horarios ?? []).map((h) => {
          const texto = hhmm(h);
          return (
            <button
              type="button"
              key={h}
              className={horario === texto ? "selected" : ""}
              onClick={() => aoEscolherHorario(texto)}
            >
              {texto}
            </button>
          );
        })}
      </div>
    </>
  );
}
