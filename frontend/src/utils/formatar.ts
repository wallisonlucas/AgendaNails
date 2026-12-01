import { addDays, format } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { DiaSemana } from "../types";

export const brl = (valor: number) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// a API devolve "09:00:00"; a tela mostra "09:00"
export const hhmm = (hora: string) => hora.slice(0, 5);

// NUNCA use toISOString() para a data de hoje: depois das 21h no Brasil ele devolve o dia seguinte
export const isoDia = (data: Date) => format(data, "yyyy-MM-dd");

export const paraData = (iso: string) => {
  const [ano, mes, dia] = iso.slice(0, 10).split("-").map(Number);
  return new Date(ano, mes - 1, dia);
};

const capitalizar = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1);

export const diaLongo = (iso: string) =>
  capitalizar(format(paraData(iso), "EEEE, d 'de' MMMM", { locale: ptBR }));

export const diaCurto = (iso: string) => format(paraData(iso), "d 'de' MMMM", { locale: ptBR });

export const mesAno = (iso: string) =>
  format(paraData(iso), "MMMM yyyy", { locale: ptBR }).toUpperCase();

export const diaSemanaAbrev = (iso: string) =>
  format(paraData(iso), "EEE", { locale: ptBR }).replace(".", "").toUpperCase();

export const horaDoAgendamento = (inicio: string) => inicio.slice(11, 16);

export const duracao = (minutos: number) => {
  if (minutos < 60) return `${minutos} min`;
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
};

export const soDigitos = (texto: string) => texto.replace(/\D/g, "");

// próximos dias para escolher no agendamento (pula domingos)
export const proximosDias = (quantidade: number): string[] => {
  const dias: string[] = [];
  let atual = new Date();
  while (dias.length < quantidade) {
    if (atual.getDay() !== 0) dias.push(isoDia(atual));
    atual = addDays(atual, 1);
  }
  return dias;
};

export const DIAS_SEMANA: { valor: DiaSemana; nome: string }[] = [
  { valor: "MONDAY", nome: "Segunda-feira" },
  { valor: "TUESDAY", nome: "Terça-feira" },
  { valor: "WEDNESDAY", nome: "Quarta-feira" },
  { valor: "THURSDAY", nome: "Quinta-feira" },
  { valor: "FRIDAY", nome: "Sexta-feira" },
  { valor: "SATURDAY", nome: "Sábado" },
  { valor: "SUNDAY", nome: "Domingo" },
];

export const nomeDiaSemana = (valor: DiaSemana) =>
  DIAS_SEMANA.find((d) => d.valor === valor)?.nome ?? valor;

export const diaSemana3 = (iso: string) =>
  format(paraData(iso), "EEE", { locale: ptBR }).replace(".", "");

export const mes3 = (iso: string) => format(paraData(iso), "MMM", { locale: ptBR }).replace(".", "");

export const diaMesCurto = (iso: string) =>
  `${diaSemana3(iso)}, ${format(paraData(iso), "d 'de' MMMM", { locale: ptBR })}`;
