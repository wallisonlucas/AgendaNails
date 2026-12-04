import { Marca } from "../ui/Marca";
import { useNavegacaoSite } from "../../hooks/useNavegacaoSite";
import { Link } from "react-router-dom";

export function Rodape() {
  const { irParaSecao, irParaAgendar } = useNavegacaoSite();

  return (
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="logo">
              <Marca />
              <span>
              Nails<span>Express</span>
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
              Sertânia - PE
            </p>
            <p>
              Seg–Sex · 9h às 18h
              <br />
              Sáb · 9h às 17h
            </p>
          </div>

          <div>
            <h3>Fale com a gente</h3>
            <a href="tel:+5587991017708">(87) 99101-7708</a>
            <p className="socials">
              <a
                  href="https://www.instagram.com/wilianecnails"
                  target="_blank"
                  rel="noreferrer"
              >
                Instagram
              </a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Nails Express</span>
          <span>Feito com cuidado em Sertânia - PE</span>
        </div>

        <Link className="link-equipe" to="/admin/login">
          Área da equipe
        </Link>
      </footer>
  );
}