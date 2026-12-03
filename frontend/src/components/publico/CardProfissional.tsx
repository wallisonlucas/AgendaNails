import type { Profissional } from "../../types";

export const fotoDaProfissional = (p: Profissional, indice: number) =>
  p.fotoUrl || `/assets/team-${(indice % 4) + 1}.jpg`;

export function CardProfissional({ profissional, indice }: { profissional: Profissional; indice: number }) {
  return (
    <article className="team-card">
      <div>
        <img src={fotoDaProfissional(profissional, indice)} alt={`Retrato de ${profissional.nome}`} />
      </div>
      <h3>{profissional.nome}</h3>
      <p>{profissional.especialidade ?? "Profissional"}</p>
    </article>
  );
}
