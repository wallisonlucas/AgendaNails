import { z } from "zod";

const numero = (v: string) => Number(v.replace(",", "."));

export const servicoSchema = z.object({
    nome: z.string().trim().min(1, "Informe o nome").max(80, "Máximo de 80 caracteres"),
    descricao: z.string().max(255, "Máximo de 255 caracteres"),
    preco: z.string().refine((v) => numero(v) > 0, "Informe um preço maior que zero"),
    duracaoMinutos: z
        .string()
        .refine((v) => Number.isInteger(numero(v)) && numero(v) > 0, "Informe a duração em minutos"),
    ativo: z.boolean(),
});

export type ServicoValores = z.infer<typeof servicoSchema>;
