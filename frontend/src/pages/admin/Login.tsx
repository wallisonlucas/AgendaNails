import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authService } from "../../services/authService";
import { loginSchema, type LoginValores } from "../../schemas/loginSchema";
import Campo, { classeInput } from "../../components/ui/Campo";
import Botao from "../../components/ui/Botao";
import Aviso from "../../components/ui/Aviso";
import { mensagemDoErro, statusDoErro } from "../../utils/erros";

export default function Login() {
    const navigate = useNavigate();
    const [erro, setErro] = useState<string | null>(null);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginValores>({ resolver: zodResolver(loginSchema) });

    if (authService.estaLogado()) return <Navigate to="/admin" replace />;

    async function entrar(valores: LoginValores) {
        setErro(null);
        try {
            await authService.login(valores.email, valores.senha);
            navigate("/admin");
        } catch (e) {
            setErro(statusDoErro(e) === 401 ? "E-mail ou senha inválidos." : mensagemDoErro(e));
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center px-4">
            <form
                onSubmit={handleSubmit(entrar)}
                noValidate
                className="w-full max-w-sm space-y-4 rounded-2xl border border-cobre-100 bg-white p-6"
            >
                <h1 className="font-titulo text-2xl font-bold text-cobre-900">Área da manicure</h1>
                {erro && <Aviso>{erro}</Aviso>}
                <Campo rotulo="E-mail" erro={errors.email?.message}>
                    <input className={classeInput} type="email" autoComplete="username" {...register("email")} />
                </Campo>
                <Campo rotulo="Senha" erro={errors.senha?.message}>
                    <input
                        className={classeInput}
                        type="password"
                        autoComplete="current-password"
                        {...register("senha")}
                    />
                </Campo>
                <Botao type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Entrando..." : "Entrar"}
                </Botao>
            </form>
        </div>
    );
}
