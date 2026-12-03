import { z } from "zod";

const telefoneValido = (v: string) => {
    const digitos = v.replace(/\D/g, "");
    return digitos.length >= 10 && digitos.length <= 13;
};

const emailOpcional = (v: string) => v === "" || /^\S+@\S+\.\S+$/.test(v);

export const clienteSchema = z.object({
    nome: z.string().trim().min(1, "Informe o nome").max(120, "Máximo de 120 caracteres"),
    telefone: z.string().refine(telefoneValido, "Informe o telefone com DDD"),
    email: z.string().refine(emailOpcional, "E-mail inválido"),
});

export const dadosReservaSchema = clienteSchema.extend({
    observacoes: z.string().max(500, "Máximo de 500 caracteres"),
});

export type ClienteValores = z.infer<typeof clienteSchema>;
export type DadosReserva = z.infer<typeof dadosReservaSchema>;
