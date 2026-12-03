import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import "./Grid.css"
import Inserir from "./Inserir";
import Update from "./Update";
import Prioridade from "./Prioridade";

const PESO = { alta: 0, media: 1, baixa: 2 };


function Grid(){

    const [tarefas, setTarefas] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [subtarefaDe, setSubtarefaDe] = useState(null);
    const [editando, setEditando] = useState(null);
    const [recolhidas, setRecolhidas] = useState([]);
    const navigate = useNavigate();
    const nome = localStorage.getItem("nome");
    const headers = {
        "Content-type": "application/json; charset=UTF-8",
        "Authorization": "Bearer " + localStorage.getItem("token")
    };

    useEffect(()=>{
        if(!localStorage.getItem("token")){
            navigate("/");
            return;
        }
        carregarTarefas();
    },[])

    function carregarTarefas(){
        fetch("http://localhost:3000/api/tarefa/all", { headers })
        .then((response)=>{
            if(response.status === 401){
                sair();
            }
            return response.json();
        })
        .then((data)=>{
            if(Array.isArray(data)){
                setTarefas(data);
            }
        })
        .catch((error)=>{
            console.log(error.message);
        })
        .finally(()=> setCarregando(false));
    }

    function sair(){
        localStorage.clear();
        navigate("/");
    }

    function criar(dados){
        fetch("http://localhost:3000/api/tarefa/add", {
            method:"POST",
            headers,
            body: JSON.stringify(dados)
        })
        .then((response)=> response.json())
        .then(()=> carregarTarefas())
        .catch((error)=>{
            console.log(error.message);
        });
    }

    function alterar(tarefa, mudancas){
        setTarefas((lista)=> lista.map((x)=> (x._id === tarefa._id ? { ...x, ...mudancas } : x)));
        fetch(`http://localhost:3000/api/tarefa/update/${tarefa._id}`, {
            method:"POST",
            headers,
            body: JSON.stringify({ ...tarefa, ...mudancas })
        })
        .then((response)=>{
            if(!response.ok) carregarTarefas();
        })
        .catch((error)=>{
            console.log(error.message);
            carregarTarefas();
        });
    }

    function apagar(tarefa){
        let qtd = filhasDe(tarefa._id).length;
        if(qtd > 0){
            if(!window.confirm(`"${tarefa.titulo}" tem ${qtd} subtarefa(s). Excluir tudo?`)){
                return;
            }
        }
        setTarefas((lista)=> lista.filter((x)=> x._id !== tarefa._id));
        fetch(`http://localhost:3000/api/tarefa/delete/${tarefa._id}`, {
            method:"POST",
            headers,
        })
        .then((response)=> response.json())
        .then(()=> carregarTarefas())
        .catch((error)=>{
            console.log(error.message);
        });
    }

    function alternarRecolhida(id){
        if(recolhidas.includes(id)){
            setRecolhidas(recolhidas.filter((r)=> r !== id));
        } else {
            setRecolhidas([...recolhidas, id]);
        }
    }

    function filhasDe(paiId){
        return tarefas
            .filter((t)=> t.paiId === paiId)
            .sort((a, b)=> a.concluida - b.concluida || PESO[a.prioridade] - PESO[b.prioridade]);
    }

    function linha(tarefa){
        let filhas = filhasDe(tarefa._id);
        let feitas = filhas.filter((f)=> f.concluida).length;
        let aberta = !recolhidas.includes(tarefa._id);

        return (
            <li key={tarefa._id} className="list-unstyled">
                <div className="tarefa d-flex align-items-center gap-2 p-2 mb-2 bg-white rounded shadow-sm">
                    <input className="form-check-input m-0 ms-1 fs-5 flex-shrink-0" type="checkbox" title="Concluir"
                        checked={tarefa.concluida} onChange={()=> alterar(tarefa, { concluida: !tarefa.concluida })}/>

                    {editando === tarefa._id ? (
                        <Update tarefa={tarefa}
                            aoSalvar={(titulo)=>{ alterar(tarefa, { titulo }); setEditando(null); }}
                            aoCancelar={()=> setEditando(null)}/>
                    ) : (
                        <span className={`flex-grow-1 text-break ${tarefa.concluida ? "feita" : ""}`}
                            title="Clique duas vezes para editar" onDoubleClick={()=> setEditando(tarefa._id)}>
                            {tarefa.titulo}
                        </span>
                    )}

                    <div className="controles d-flex align-items-center gap-2">
                        {filhas.length > 0 && (
                            <button className="btn btn-sm btn-light text-nowrap" onClick={()=> alternarRecolhida(tarefa._id)}
                                title={aberta ? "Recolher subtarefas" : "Mostrar subtarefas"}>
                                <i className={`bi bi-chevron-${aberta ? "up" : "down"} me-1`}></i>{feitas}/{filhas.length}
                            </button>
                        )}

                        <Prioridade valor={tarefa.prioridade} aoMudar={(nova)=> alterar(tarefa, { prioridade: nova })}
                            className="btn-sm btn-light"/>

                        <div className="acoes d-flex">
                            <button className="btn btn-sm btn-link text-secondary" title="Adicionar subtarefa"
                                onClick={()=>{ setSubtarefaDe(tarefa._id); setRecolhidas(recolhidas.filter((r)=> r !== tarefa._id)); }}>
                                <i className="bi bi-diagram-2"></i>
                            </button>
                            <button className="btn btn-sm btn-link text-secondary" title="Editar" onClick={()=> setEditando(tarefa._id)}>
                                <i className="bi bi-pencil"></i>
                            </button>
                            <button className="btn btn-sm btn-link text-danger" title="Excluir" onClick={()=> apagar(tarefa)}>
                                <i className="bi bi-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>

                {((aberta && filhas.length > 0) || subtarefaDe === tarefa._id) && (
                    <ul className="ps-4 ms-2 mb-0 border-start">
                        {aberta && filhas.map(linha)}
                        {subtarefaDe === tarefa._id && (
                            <Inserir paiId={tarefa._id} aoCriar={criar} aoFechar={()=> setSubtarefaDe(null)}/>
                        )}
                    </ul>
                )}
            </li>
        )
    }

    if(!nome) return null;

    const principais = filhasDe(null);

    return (
        <>
        <nav className="navbar bg-white border-bottom sticky-top">
            <div className="container" style={{ maxWidth: 760 }}>
                <span className="navbar-brand fw-bold text-primary">
                    <i className="bi bi-check2-square me-2"></i>Tarefas
                </span>
                <div className="d-flex align-items-center gap-2">
                    <span className="avatar">{nome[0].toUpperCase()}</span>
                    <span className="d-none d-sm-inline">{nome}</span>
                    <button className="btn btn-sm btn-outline-secondary ms-2" onClick={sair}>
                        <i className="bi bi-box-arrow-right"></i> Sair
                    </button>
                </div>
            </div>
        </nav>

        <main className="container py-4" style={{ maxWidth: 760 }}>
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                    <h2 className="h5 fw-bold mb-3">Olá, {nome.split(" ")[0]}!</h2>
                    <Inserir paiId={null} aoCriar={criar}/>
                </div>
            </div>

            {carregando ? (
                <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
            ) : principais.length === 0 ? (
                <div className="text-center text-secondary py-5">
                    <i className="bi bi-clipboard-check display-3 opacity-50"></i>
                    <p className="mt-3">Nenhuma tarefa por aqui.</p>
                </div>
            ) : (
                <ul className="p-0">{principais.map(linha)}</ul>
            )}
        </main>
        </>
    )
}

export default Grid;
