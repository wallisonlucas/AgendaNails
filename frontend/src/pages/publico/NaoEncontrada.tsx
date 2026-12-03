import { Marca } from "../../components/ui/Marca";
import { useNavegacaoSite } from "../../hooks/useNavegacaoSite";

export default function NaoEncontrada() {
    const { irParaInicio } = useNavegacaoSite();

    return (
        <section className="pagina-404">
            <Marca />
            <p className="eyebrow">PÁGINA NÃO ENCONTRADA</p>
            <h2>Não achamos o que você procura.</h2>
            <button className="button button-primary" onClick={irParaInicio}>
                Voltar ao início <span>↗</span>
            </button>
        </section>
    );
}
