import { useState } from "react";

const PRIORIDADES = {
    alta: { nome: "Alta", cor: "danger" },
    media: { nome: "Média", cor: "warning" },
    baixa: { nome: "Baixa", cor: "success" }
};

function Prioridade({ valor, aoMudar, className }){

    const [aberto, setAberto] = useState(false);
    const atual = PRIORIDADES[valor];

    return (
        <>
        <div className="dropdown" onBlur={()=> setAberto(false)}>
            <button type="button" title="Prioridade" onClick={()=> setAberto(!aberto)}
                className={`btn dropdown-toggle fw-semibold text-nowrap text-${atual.cor} ${className}`}>
                <i className="bi bi-flag-fill me-1"></i>{atual.nome}
            </button>
            <ul className={`dropdown-menu dropdown-menu-end shadow ${aberto ? "show" : ""}`}>
                {
                    Object.keys(PRIORIDADES).map((chave)=>{
                        return (
                            <li key={chave}>
                                <button type="button" className="dropdown-item d-flex align-items-center"
                                    onMouseDown={(e)=> e.preventDefault()}
                                    onClick={()=>{ aoMudar(chave); setAberto(false); }}>
                                    <i className={`bi bi-flag-fill text-${PRIORIDADES[chave].cor} me-2`}></i>{PRIORIDADES[chave].nome}
                                    {chave === valor && <i className="bi bi-check2 ms-auto ps-3"></i>}
                                </button>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
        </>
    );
}

export default Prioridade;
