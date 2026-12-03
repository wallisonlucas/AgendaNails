import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Rodape } from "./Rodape";

export function LayoutPublico() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Rodape />
    </div>
  );
}
