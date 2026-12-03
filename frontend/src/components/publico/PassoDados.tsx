import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { DadosCliente } from "../../schemas/clienteSchema";

interface Props {
  register: UseFormRegister<DadosCliente>;
  erros: FieldErrors<DadosCliente>;
}

export function PassoDados({ register, erros }: Props) {
  return (
    <div className="form-grid">
      <label>
        Nome completo
        <input placeholder="Como podemos te chamar?" {...register("nome")} />
        {erros.nome && <span className="campo-erro">{erros.nome.message}</span>}
      </label>
      <label>
        WhatsApp
        <input type="tel" placeholder="(11) 99999-9999" {...register("telefone")} />
        {erros.telefone && <span className="campo-erro">{erros.telefone.message}</span>}
      </label>
      <label>
        E-mail <span>(opcional)</span>
        <input type="email" placeholder="voce@email.com" {...register("email")} />
        {erros.email && <span className="campo-erro">{erros.email.message}</span>}
      </label>
      <label>
        Observação <span>(opcional)</span>
        <input placeholder="Conte algo que precisamos saber" {...register("observacoes")} />
        {erros.observacoes && <span className="campo-erro">{erros.observacoes.message}</span>}
      </label>
    </div>
  );
}
