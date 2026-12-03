import type { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { Marca } from "../../components/ui/Marca";
import { Carregando } from "../../components/ui/Carregando";
import { Aviso } from "../../components/ui/Aviso";
import { CardServico } from "../../components/publico/CardServico";
import { CardProfissional, fotoDaProfissional } from "../../components/publico/CardProfissional";
import { useNavegacaoSite } from "../../hooks/useNavegacaoSite";
import { listarServicosAtivos } from "../../services/servicoService";
import { listarProfissionaisAtivas } from "../../services/profissionalService";
import { mensagemDeErro } from "../../utils/erros";

function TituloDeSecao({ eyebrow, titulo, texto }: { eyebrow: string; titulo: ReactNode; texto: string }) {
    return (
        <div className="section-heading">
            <div>
                <p className="eyebrow">{eyebrow}</p>
                <h2>{titulo}</h2>
            </div>
            <p>{texto}</p>
        </div>
    );
}

export default function Home() {
    const { irParaSecao, irParaAgendar } = useNavegacaoSite();

    const servicos = useQuery({ queryKey: ["servicos"], queryFn: listarServicosAtivos });
    const equipe = useQuery({
        queryKey: ["profissionais", "todas"],
        queryFn: () => listarProfissionaisAtivas(),
    }); //

    const profissionais = equipe.data ?? [];
    const avatares =
        profissionais.length > 0
            ? profissionais.slice(0, 3).map((p, i) => fotoDaProfissional(p, i))
            : ["/assets/team-1.jpg", "/assets/team-2.jpg", "/assets/team-3.jpg"];

    return (
        <>
            <section className="hero" id="inicio">
                <div className="hero-copy">
                    <p className="eyebrow">NAIL STUDIO · SÃO PAULO</p>
                    <h1>
                        Suas mãos,
                        <br />
                        <em>sua melhor versão.</em>
                    </h1>
                    <p className="hero-text">
                        Cuidado, arte e leveza em uma experiência pensada para você — do primeiro detalhe ao
                        brilho final.
                    </p>
                    <div className="hero-actions">
                        <button className="button button-primary" onClick={irParaAgendar}>
                            Agendar meu horário <span>↗</span>
                        </button>
                        <button className="text-link" onClick={() => irParaSecao("servicos")}>
                            Conhecer serviços <span>↓</span>
                        </button>
                    </div>
                    <div className="hero-proof">
                        <div className="avatars">
                            {avatares.map((foto) => (
                                <img key={foto} src={foto} alt="" />
                            ))}
                        </div>
                        <div>
                            <strong>4,9</strong> <span className="stars">★★★★★</span>
                            <small>mais de 500 clientes cuidadas</small>
                        </div>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="hero-frame">
                        <img
                            src="/assets/manicure-hero.jpg"
                            alt="Manicure sendo realizada em um ambiente elegante"
                        />
                    </div>
                    <div className="floating-note">
                        <span>Agenda aberta</span>
                        <strong>
                            Novos horários
                            <br />
                            esta semana
                        </strong>
                    </div>
                    <span className="vertical-note">BEAUTY IN EVERY DETAIL</span>
                </div>
            </section>

            <section className="services section" id="servicos">
                <TituloDeSecao
                    eyebrow="SERVIÇOS"
                    titulo={
                        <>
                            Tudo o que suas unhas <em>merecem.</em>
                        </>
                    }
                    texto="Técnicas atuais, produtos selecionados e um atendimento que respeita o seu tempo."
                />
                {servicos.isLoading && <Carregando />}
                {servicos.isError && <Aviso>{mensagemDeErro(servicos.error)}</Aviso>}
                <div className="service-grid">
                    {(servicos.data ?? []).slice(0, 4).map((servico, indice) => (
                        <CardServico key={servico.id} servico={servico} numero={indice + 1} />
                    ))}
                </div>
                <button className="text-link centered-link" onClick={irParaAgendar}>
                    Ver todos e agendar <span>↗</span>
                </button>
            </section>

            <section className="about section" id="sobre">
                <div className="about-visual">
                    <div className="about-block" />
                    <img src="/assets/manicure-detail.jpg" alt="Detalhe de unhas com acabamento delicado" />
                    <p>“Cada atendimento é um ritual de cuidado.”</p>
                </div>
                <div className="about-copy">
                    <p className="eyebrow">NOSSO STUDIO</p>
                    <h2>
                        Beleza com calma.
                        <br />
                        <em>Cuidado com intenção.</em>
                    </h2>
                    <p>
                        O AgendaNails nasceu para transformar o momento de fazer as unhas em uma pausa de
                        verdade. Um espaço acolhedor, sem pressa, onde técnica e escuta caminham juntas.
                    </p>
                    <p>
                        Da escolha da cor ao acabamento final, cada detalhe é pensado para que você saia se
                        sentindo ainda mais você.
                    </p>
                    <div className="about-stats">
                        <div>
                            <strong>5+</strong>
                            <span>anos de experiência</span>
                        </div>
                        <div>
                            <strong>2k</strong>
                            <span>atendimentos realizados</span>
                        </div>
                        <div>
                            <strong>100%</strong>
                            <span>materiais esterilizados</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="feature">
                <div>
                    <p className="eyebrow light">DESTAQUE DO MÊS</p>
                    <h2>
                        Francesinha
                        <br />
                        <em>contemporânea.</em>
                    </h2>
                    <p>
                        O clássico ganhou linhas finas, novas cores e um toque sutil de brilho. Delicada,
                        elegante e feita para combinar com tudo.
                    </p>
                    <button className="button button-light" onClick={irParaAgendar}>
                        Quero esse estilo <span>↗</span>
                    </button>
                </div>
                <img src="/assets/manicure-hero.jpg" alt="Unhas em tom nude com acabamento sofisticado" />
                <span className="feature-outline">Nº 01</span>
            </section>

            <section className="team section" id="equipe">
                <TituloDeSecao
                    eyebrow="NOSSO TIME"
                    titulo={
                        <>
                            Talento, técnica
                            <br />e <em>muito carinho.</em>
                        </>
                    }
                    texto="Profissionais apaixonadas pelo que fazem e atentas ao que faz você se sentir bem."
                />
                {equipe.isLoading && <Carregando />}
                {equipe.isError && <Aviso>{mensagemDeErro(equipe.error)}</Aviso>}
                <div className="team-grid">
                    {profissionais.map((p, indice) => (
                        <CardProfissional key={p.id} profissional={p} indice={indice} />
                    ))}
                </div>
            </section>

            <section className="cta">
                <Marca />
                <p className="eyebrow">SEU MOMENTO COMEÇA AQUI</p>
                <h2>Pronta para cuidar de você?</h2>
                <button className="button button-primary" onClick={irParaAgendar}>
                    Escolher meu horário <span>↗</span>
                </button>
            </section>
        </>
    );
}
