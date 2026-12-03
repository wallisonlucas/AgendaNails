import type { ReactNode } from "react";

export function Aviso({ children, tipo = "erro" }: { children: ReactNode; tipo?: "erro" | "ok" }) {
  return (
    <div className={tipo === "ok" ? "aviso aviso-ok" : "aviso"} role="alert">
      {children}
    </div>
  );
}
