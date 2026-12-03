
const CAMINHOS = {
  manicure: "M12 3v18M8 6h8v12H8z",
  alongamento: "m5 19 14-14M7 5l12 12M5 17l2 2",
  spa: "M7 4c1 5 2 9 7 11 2 1 3 3 2 5H8c-3-2-4-5-1-8",
  nailart: "M4 16c5-9 11-11 16-10-1 6-4 13-12 14-2 0-4-2-4-4Zm9-7 2 2",
};

export function caminhoDoServico(nome: string): string {
  const n = nome.toLowerCase();
  if (n.includes("along")) return CAMINHOS.alongamento;
  if (n.includes("spa") || n.includes("pé") || n.includes("pe ")) return CAMINHOS.spa;
  if (n.includes("art") || n.includes("decor")) return CAMINHOS.nailart;
  return CAMINHOS.manicure;
}

export function Icone({ caminho, tamanho = 28 }: { caminho: string; tamanho?: number }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={caminho}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function simboloDoServico(nome: string): string {
  const n = nome.toLowerCase();
  if (n.includes("along")) return "✧";
  if (n.includes("spa") || n.includes("pé") || n.includes("pe ")) return "◡";
  if (n.includes("art") || n.includes("decor")) return "✿";
  return "✦";
}
