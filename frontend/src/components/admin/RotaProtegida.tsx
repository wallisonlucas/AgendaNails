import { Navigate } from "react-router-dom";
import { LayoutAdmin } from "../layout/LayoutAdmin";
import { estaLogada } from "../../services/authService";

export function RotaProtegida() {
  return estaLogada() ? <LayoutAdmin /> : <Navigate to="/admin/login" replace />;
}
