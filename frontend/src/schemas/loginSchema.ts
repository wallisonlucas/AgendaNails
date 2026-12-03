import { z } from "zod";

export const loginSchema = z.object({
    email: z.string().trim().min(1, "Informe o e-mail").refine((v) => /^\S+@\S+\.\S+$/.test(v), "E-mail inválido"),
    senha: z.string().min(1, "Informe a senha"),
});

export type DadosLogin = z.infer<typeof loginSchema>;
