import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { DiaSemana } from "../types";

export const moeda = (valor: number) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// nunca use toISOString para datas: depois das 21h no Brasil vira o dia seguinte
export const dataIso = (data: Date) => format(data, "yyyy-MM-dd");
export const hoje = () => dataIso(new Date());

// "09:00:00" -> "09:00"
export const horaCurta = (hora: string) => hora.slice(0, 5);

// "2026-11-20T09:00:00" -> "09:00"
export const horaDeInicio = (iso: string) => iso.slice(11, 16);

// "2026-11-20" -> "sexta-feira, 20 de novembro"
export const dataPorExtenso = (iso: string) =>
    format(parseISO(iso), "EEEE, d 'de' MMMM", { locale: ptBR });

// "2026-11-20T09:00:00" -> "20/11/2026 09:00"
export const dataHoraBR = (iso: string) => format(parseISO(iso), "dd/MM/yyyy HH:mm");

export function mascaraTelefone(valor: string) {
  const d = valor.replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

// telefone guardado só com dígitos -> mascarado
export const telefone = (valor: string) =>
    mascaraTelefone(valor.replace(/^55(?=\d{10,11}$)/, ""));

export const DIAS_SEMANA: { valor: DiaSemana; nome: string }[] = [
  { valor: "MONDAY", nome: "Segunda-feira" },
  { valor: "TUESDAY", nome: "Terça-feira" },
  { valor: "WEDNESDAY", nome: "Quarta-feira" },
  { valor: "THURSDAY", nome: "Quinta-feira" },
  { valor: "FRIDAY", nome: "Sexta-feira" },
  { valor: "SATURDAY", nome: "Sábado" },
  { valor: "SUNDAY", nome: "Domingo" },
];

export const nomeDoDia = (dia: DiaSemana) =>
    DIAS_SEMANA.find((d) => d.valor === dia)?.nome ?? dia;

export const ordemDoDia = (dia: DiaSemana) =>
    DIAS_SEMANA.findIndex((d) => d.valor === dia);
