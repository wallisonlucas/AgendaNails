import { useLocation, useNavigate } from "react-router-dom";

export function useNavegacaoSite() {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const rolarPara = (id: string) =>
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

    const irParaSecao = (id: string) => {
        if (pathname !== "/") {
            navigate("/");
            setTimeout(() => rolarPara(id), 80);
        } else {
            rolarPara(id);
        }
    };

    const irParaInicio = () => {
        navigate("/");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const irParaAgendar = () => {
        navigate("/agendar");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return { pathname, irParaSecao, irParaInicio, irParaAgendar };
}
