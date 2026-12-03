import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LogoAdmin } from "../admin/LogoAdmin";
import { ToastProvider } from "../admin/Toast";
import { logout } from "../../services/authService";

const MENU = [
  { to: "/admin", rotulo: "Agenda", exato: true },
  { to: "/admin/novo", rotulo: "Novo agendamento", exato: false },
  { to: "/admin/clientes", rotulo: "Clientes", exato: false },
  { to: "/admin/servicos", rotulo: "Serviços", exato: false },
  { to: "/admin/profissionais", rotulo: "Profissionais", exato: false },
  { to: "/admin/disponibilidade", rotulo: "Disponibilidade", exato: false },
];

export function LayoutAdmin() {
  const navigate = useNavigate();

  const sair = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="adm">
      <ToastProvider>
        <header className="bar app">
          <div className="wrap">
            <LogoAdmin />
            <nav aria-label="Principal">
              {MENU.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.exato} className="nv">
                  {item.rotulo}
                </NavLink>
              ))}
            </nav>
            <button className="nv out" onClick={sair}>
              Sair
            </button>
          </div>
        </header>
        <main>
          <Outlet />
        </main>
      </ToastProvider>
    </div>
  );
}
