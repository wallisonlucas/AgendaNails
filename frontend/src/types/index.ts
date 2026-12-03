export type StatusAgendamento =
    | "PENDENTE"
    | "CONFIRMADO"
    | "CONCLUIDO"
    | "CANCELADO";

export type DiaSemana =
    | "MONDAY"
    | "TUESDAY"
    | "WEDNESDAY"
    | "THURSDAY"
    | "FRIDAY"
    | "SATURDAY"
    | "SUNDAY";

export interface Servico {
  id: number;
  nome: string;
  descricao: string | null;
  preco: number;
  duracaoMinutos: number;
  ativo: boolean;
}

export interface Profissional {
  id: number;
  nome: string;
  especialidade: string | null;
  fotoUrl: string | null;
  ativo: boolean;
  servicoIds: number[];
}

export interface Cliente {
  id: number;
  nome: string;
  telefone: string;
  email: string | null;
}

export interface Agendamento {
  id: number;
  cliente: string;
  servico: string;
  profissional: string;
  inicio: string;
  fim: string;
  status: StatusAgendamento;
}

export interface HorarioTrabalho {
  id: number;
  diaSemana: DiaSemana;
  horaInicio: string;
  horaFim: string;
}

export interface ClienteRequest {
  nome: string;
  telefone: string;
  email?: string;
}

export interface AgendamentoRequest {
  servicoId: number;
  profissionalId: number;
  data: string;
  horario: string;
  cliente: ClienteRequest;
  observacoes?: string;
}

export interface ServicoRequest {
  nome: string;
  descricao?: string;
  preco: number;
  duracaoMinutos: number;
  ativo: boolean;
}

export interface ProfissionalRequest {
  nome: string;
  especialidade?: string;
  fotoUrl?: string;
  ativo: boolean;
  servicoIds: number[];
}

export interface HorarioTrabalhoRequest {
  diaSemana: DiaSemana;
  horaInicio: string;
  horaFim: string;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
}

export interface ApiErro {
  mensagem: string;
  campos?: Record<string, string>;
}
