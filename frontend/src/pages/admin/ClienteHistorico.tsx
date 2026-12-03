import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { clienteService } from "../../services/clienteService";
import StatusBadge from "../../components/ui/StatusBadge";
import Aviso from "../../components/ui/Aviso";
import Carregando from "../../components/ui/Carregando";
import { dataHoraBR } from "../../utils/formatar";
import { mensagemDoErro } from "../../utils/erros";

export default function ClienteHistorico() {
    const id = Number(useParams().id);

    const historico = useQuery({
        queryKey: ["historico", id],
        queryFn: () => clienteService.historico(id),
    });

    return (
        <div className="space-y-6">
            <div>
                <Link to="/admin/clientes" className="text-sm text-cobre-700 hover:underline">
                    ← Voltar para clientes
                </Link>
                <h1 className="mt-1 font-titulo text-3xl font-bold text-cobre-900">Histórico do cliente</h1>
            </div>

            {historico.isLoading && <Carregando />}
            {historico.error && <Aviso>{mensagemDoErro(historico.error)}</Aviso>}
            {historico.data?.length === 0 && (
                <p className="text-cobre-700">Este cliente ainda não tem atendimentos.</p>
            )}

            <ul className="space-y-2">
                {historico.data?.map((a) => (
                    <li
                        key={a.id}
                        className="flex items-center justify-between rounded-xl border border-cobre-100 bg-white p-4"
                    >
                        <div>
                            <p className="font-medium text-cobre-900">{a.servico}</p>
                            <p className="text-sm text-cobre-700">
                                {dataHoraBR(a.inicio)} · {a.profissional}
                            </p>
                        </div>
                        <StatusBadge status={a.status} />
                    </li>
                ))}
            </ul>
        </div>
    );
}
