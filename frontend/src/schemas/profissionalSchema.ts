import { z } from "zod";

export const profissionalSchema = z.object({
    nome: z.string().trim().min(1, "Informe o nome").max(120, "Máximo de 120 caracteres"),
    especialidade: z.string().trim().max(80, "Máximo de 80 caracteres"),
    fotoUrl: z.string().trim().max(255, "Endereço muito longo"),
    ativo: z.boolean(),
});

export type DadosProfissional = z.infer<typeof profissionalSchema>;
