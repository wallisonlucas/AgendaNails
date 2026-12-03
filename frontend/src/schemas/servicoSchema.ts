import { z } from "zod";

export const servicoSchema = z.object({
    nome: z.string().trim().min(1, "Informe o nome do serviço").max(80, "Máximo de 80 caracteres"),
    descricao: z.string().trim().max(255, "Máximo de 255 caracteres"),
    preco: z
        .string()
        .refine((v) => Number(v.replace(",", ".")) > 0, "O preço deve ser maior que zero"),
    duracaoMinutos: z
        .string()
        .refine((v) => Number.isInteger(Number(v)) && Number(v) > 0, "Informe a duração em minutos"),
    ativo: z.boolean(),
});

export type DadosServico = z.infer<typeof servicoSchema>;
