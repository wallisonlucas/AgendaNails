import { Marca } from "../ui/Marca";
import { useNavegacaoSite } from "../../hooks/useNavegacaoSite";

export function Rodape() {
  const { irParaSecao, irParaAgendar } = useNavegacaoSite();

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="logo">
            <Marca />
            <span>
              Agenda<span>Nails</span>
            </span>
          </div>
          <p>
            Cuidado para suas mãos.
            <br />
            Tempo para você.
          </p>
        </div>
        <div>
          <h3>Navegue</h3>
          <button onClick={() => irParaSecao("servicos")}>Serviços</button>
          <button onClick={() => irParaSecao("sobre")}>O studio</button>
          <button onClick={() => irParaSecao("equipe")}>Equipe</button>
          <button onClick={irParaAgendar}>Agendamento</button>
        </div>
        <div>
          <h3>Visite</h3>
          <p>
            Rua das Flores, 128
            <br />
            Jardins · São Paulo
          </p>
          <p>
            Ter–Sex · 9h às 19h
            <br />
            Sáb · 9h às 17h
          </p>
        </div>
        <div>
          <h3>Fale com a gente</h3>
          <a href="tel:+551199998880">(11) 99999-8880</a>
          <a href="mailto:oi@agendanails.com">oi@agendanails.com</a>
          <p className="socials">
            <a href="#instagram">Instagram</a>
            <a href="#pinterest">Pinterest</a>
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} AgendaNails Studio</span>
        <span>Feito com cuidado em São Paulo</span>
      </div>
    </footer>
  );
}
