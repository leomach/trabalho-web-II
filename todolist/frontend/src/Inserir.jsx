import { useState } from "react";
import Prioridade from "./Prioridade";

function Inserir({ paiId, aoCriar, aoFechar }){

    const [titulo, setTitulo] = useState("");
    const [prioridade, setPrioridade] = useState("media");
    const sub = paiId !== null;

    const enviar = (e)=>{
        e.preventDefault();
        if(!titulo.trim()) return;
        aoCriar({ titulo: titulo.trim(), prioridade, paiId });
        setTitulo("");
    }

    const teclaApertada = (e)=>{
        if(e.key === "Escape" && sub){
            aoFechar();
        }
    }

    return (
        <>
        <form className={`input-group ${sub ? "input-group-sm mb-2" : ""}`} onSubmit={enviar}>
            <input
                className="form-control"
                value={titulo}
                onChange={(e)=> setTitulo(e.target.value)}
                placeholder={sub ? "Nova subtarefa..." : "O que você precisa fazer?"}
                autoFocus={sub}
                onKeyDown={teclaApertada}
            />
            <Prioridade valor={prioridade} aoMudar={setPrioridade}
                className={`h-100 rounded-0 border bg-white ${sub ? "btn-sm" : ""}`}/>
            <button className="btn btn-primary" title="Adicionar">
                <i className="bi bi-plus-lg"></i>{!sub && <span className="d-none d-sm-inline"> Adicionar</span>}
            </button>
            {sub && (
                <button type="button" className="btn btn-outline-secondary" onClick={aoFechar} title="Cancelar">
                    <i className="bi bi-x-lg"></i>
                </button>
            )}
        </form>
        </>
    );
}

export default Inserir;
