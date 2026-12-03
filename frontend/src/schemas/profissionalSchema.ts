import { z } from "zod";

export const profissionalSchema = z.object({
    nome: z.string().trim().min(1, "Informe o nome").max(120, "Máximo de 120 caracteres"),
    especialidade: z.string().max(80, "Máximo de 80 caracteres"),
    fotoUrl: z.string().max(255, "URL muito longa"),
    ativo: z.boolean(),
});

export const horarioSchema = z
    .object({
        diaSemana: z.string().min(1, "Escolha o dia"),
        horaInicio: z.string().min(1, "Informe o início"),
        horaFim: z.string().min(1, "Informe o fim"),
    })
    .refine((v) => v.horaFim > v.horaInicio, {
        message: "O fim deve ser depois do início",
        path: ["horaFim"],
    });

export type ProfissionalValores = z.infer<typeof profissionalSchema>;
export type HorarioValores = z.infer<typeof horarioSchema>;
