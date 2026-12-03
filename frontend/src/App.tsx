import { Route, Routes } from "react-router-dom";
import { LayoutPublico } from "./components/layout/LayoutPublico";
import { RotaProtegida } from "./components/admin/RotaProtegida";
import Home from "./pages/publico/Home";
import Agendar from "./pages/publico/Agendar";
import NaoEncontrada from "./pages/publico/NaoEncontrada";
import Login from "./pages/admin/Login";
import AgendaDia from "./pages/admin/AgendaDia";
import NovoAgendamento from "./pages/admin/NovoAgendamento";
import Clientes from "./pages/admin/Clientes";
import Servicos from "./pages/admin/Servicos";
import Profissionais from "./pages/admin/Profissionais";
import Disponibilidade from "./pages/admin/Disponibilidade";

export default function App() {
  return (
    <Routes>
      {/* site público */}
      <Route element={<LayoutPublico />}>
        <Route index element={<Home />} />
        <Route path="agendar" element={<Agendar />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>

      {/* painel da equipe */}
      <Route path="admin/login" element={<Login />} />
      <Route path="admin" element={<RotaProtegida />}>
        <Route index element={<AgendaDia />} />
        <Route path="novo" element={<NovoAgendamento />} />
        <Route path="clientes" element={<Clientes />} />
        <Route path="servicos" element={<Servicos />} />
        <Route path="profissionais" element={<Profissionais />} />
        <Route path="disponibilidade" element={<Disponibilidade />} />
      </Route>
    </Routes>
  );
}
