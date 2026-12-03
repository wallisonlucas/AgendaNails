export function Carregando({ texto = "Carregando..." }: { texto?: string }) {
  return <p className="carregando">{texto}</p>;
}
