import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { LogoAdmin } from "../../components/admin/LogoAdmin";
import { loginSchema, type DadosLogin } from "../../schemas/loginSchema";
import { estaLogada, login } from "../../services/authService";
import { mensagemDeErro, statusDoErro } from "../../utils/erros";

export default function Login() {
    const navigate = useNavigate();
    const [erro, setErro] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<DadosLogin>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: "", senha: "" },
    });

    const mutacao = useMutation({
        mutationFn: login,
        onSuccess: () => navigate("/admin", { replace: true }),
        onError: (e) =>
            setErro(
                statusDoErro(e) === 401
                    ? "E-mail ou senha incorretos. Confira e tente de novo."
                    : mensagemDeErro(e),
            ),
    });

    if (estaLogada()) return <Navigate to="/admin" replace />;

    const enviar = handleSubmit((dados) => {
        setErro("");
        mutacao.mutate(dados);
    });

    return (
        <div className="adm">
            <div className="lg">
                <header className="bar">
                    <div className="wrap">
                        <LogoAdmin />
                        <Link className="lk" to="/">
                            ← Voltar ao site
                        </Link>
                    </div>
                </header>
                <div className="split">
                    <section className="lp">
                        <p className="eyebrow">Área da equipe</p>
                        <h2>
                            Bem-vinda de volta.
                            <br />
                            <span>Seu dia começa aqui.</span>
                        </h2>
                        <p>Veja os horários de hoje, confirme pedidos e cuide das suas clientes com calma.</p>
                        <div className="perk">
                            <span style={{ fontSize: "1.8rem" }}>✳</span>
                            <div>
                                <b>Tudo num só lugar</b>
                                <span>Agenda, novos horários e clientes.</span>
                            </div>
                        </div>
                    </section>
                    <section className="rp">
                        <form className="card" onSubmit={enviar} noValidate>
                            <div className="lock" aria-hidden="true">
                                🔒︎
                            </div>
                            <p className="eyebrow">Nails Express · Equipe</p>
                            <h1>Entrar na agenda</h1>
                            <p className="mut" style={{ margin: "0 0 1.8rem" }}>
                                Use seu acesso de profissional para continuar.
                            </p>
                            <div className="fld">
                                <label htmlFor="email">E-mail</label>
                                <input id="email" type="email" autoComplete="username" {...register("email")} />
                                {errors.email && <span className="campo-erro">{errors.email.message}</span>}
                            </div>
                            <div className="fld">
                                <label htmlFor="senha">Senha</label>
                                <div className="pw">
                                    <input
                                        id="senha"
                                        type={mostrarSenha ? "text" : "password"}
                                        autoComplete="current-password"
                                        {...register("senha")}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setMostrarSenha(!mostrarSenha)}
                                        aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                                    >
                                        👁︎
                                    </button>
                                </div>
                                {errors.senha && <span className="campo-erro">{errors.senha.message}</span>}
                            </div>
                            <button className="btn" disabled={mutacao.isPending}>
                                {mutacao.isPending ? "Entrando..." : "Entrar →"}
                            </button>
                            <div className="err" role="alert">
                                {erro}
                            </div>
                            <p className="mut" style={{ textAlign: "center", margin: "1.4rem 0 0" }}>
                                Acesso exclusivo da equipe do studio.
                            </p>
                        </form>
                    </section>
                </div>
                <footer className="foot">
                    <div className="wrap">
                        <span>© {new Date().getFullYear()} NailsExpress Studio · Área da equipe</span>
                        <span>Um tempo só seu ✳</span>
                    </div>
                </footer>
            </div>
        </div>
    );
}
