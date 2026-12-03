import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type Mostrar = (mensagem: string) => void;

const ToastContext = createContext<Mostrar>(() => {});

export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [mensagem, setMensagem] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const mostrar = useCallback<Mostrar>((texto) => {
    window.clearTimeout(timer.current);
    setMensagem(texto);
    timer.current = window.setTimeout(() => setMensagem(null), 2600);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={mostrar}>
      {children}
      {mensagem && (
        <div className="toast" role="status">
          {mensagem}
        </div>
      )}
    </ToastContext.Provider>
  );
}
