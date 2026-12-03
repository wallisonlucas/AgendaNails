import { z } from "zod";

const emailOpcional = (v: string) => v === "" || /^\S+@\S+\.\S+$/.test(v);


export const dadosClienteSchema = z.object({
    nome: z.string().trim().min(2, "Informe seu nome completo").max(120, "Nome muito longo"),
    telefone: z
        .string()
        .trim()
        .refine((v) => {
            const digitos = v.replace(/\D/g, "");
            return digitos.length >= 10 && digitos.length <= 13;
        }, "Informe o telefone com DDD"),
    email: z.string().trim().refine(emailOpcional, "E-mail inválido"),
    observacoes: z.string().trim().max(500, "Máximo de 500 caracteres"),
});

export type DadosCliente = z.infer<typeof dadosClienteSchema>;
