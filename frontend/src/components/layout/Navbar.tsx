import { useState } from "react";
import { Marca } from "../ui/Marca";
import { useNavegacaoSite } from "../../hooks/useNavegacaoSite";

export function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { pathname, irParaSecao, irParaInicio, irParaAgendar } = useNavegacaoSite();

  const secao = (id: string) => {
    irParaSecao(id);
    setMenuAberto(false);
  };

  return (
    <header className="header">
      <button
        className="logo"
        onClick={() => {
          irParaInicio();
          setMenuAberto(false);
        }}
        aria-label="Ir para o início"
      >
        <Marca />
        <span>
          Nails<span>Express</span>
        </span>
      </button>
      <button
        className="menu-toggle"
        onClick={() => setMenuAberto(!menuAberto)}
        aria-label="Abrir menu"
        aria-expanded={menuAberto}
      >
        <i />
        <i />
      </button>
      <nav className={menuAberto ? "nav nav-open" : "nav"} aria-label="Navegação principal">
        <button className={pathname === "/" ? "active" : ""} onClick={() => secao("inicio")}>
          Início
        </button>
        <button onClick={() => secao("servicos")}>Serviços</button>
        <button onClick={() => secao("sobre")}>O studio</button>
        <button onClick={() => secao("equipe")}>Sobre</button>
        <button
          className="nav-cta"
          onClick={() => {
            irParaAgendar();
            setMenuAberto(false);
          }}
        >
          Agendar horário
        </button>
      </nav>
    </header>
  );
}
