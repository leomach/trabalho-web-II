import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import "./Login.css"

function Login(){

    const [cadastrando, setCadastrando] = useState(false);
    const [form, setForm] = useState({ nome: "", email: "", senha: "" });
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);
    const navigate = useNavigate();

    useEffect(()=>{
        if(localStorage.getItem("token")){
            navigate("/Tarefas");
        }
    },[])

    const mudar = (e)=> setForm({ ...form, [e.target.name]: e.target.value });

    async function enviar(e) {
        e.preventDefault();
        setErro("");
        setEnviando(true);
        try {
            if(cadastrando){
                let response = await fetch("http://localhost:3000/api/usuario/add", {
                    method:"POST",
                    headers:{ "Content-type": "application/json; charset=UTF-8"},
                    body: JSON.stringify(form)
                });
                let data = await response.json();
                if(!response.ok) throw new Error(data.msg);
            }

            let response = await fetch("http://localhost:3000/api/usuario/login", {
                method:"POST",
                headers:{ "Content-type": "application/json; charset=UTF-8"},
                body: JSON.stringify(form)
            });
            let data = await response.json();
            if(!response.ok) throw new Error(data.msg);

            localStorage.setItem("token", data.token);
            localStorage.setItem("nome", data.nome);
            navigate("/Tarefas");
        } catch (error) {
            setErro(error.message);
            setEnviando(false);
        }
    }

    return (
        <>
        <div className="tela-login d-flex align-items-center justify-content-center p-3">
            <form className="card shadow-lg border-0 p-4 w-100" style={{ maxWidth: 400 }} onSubmit={enviar}>

                <div className="text-center mb-4">
                    <i className="bi bi-check2-square display-4 text-primary"></i>
                    <h1 className="h4 fw-bold mt-2">{cadastrando ? "Cadastro de Usuário" : "Login"}</h1>
                    <p className="text-secondary small mb-0">
                        {cadastrando ? "Preencha os dados abaixo" : "Entre para ver suas tarefas"}
                    </p>
                </div>

                {cadastrando && (
                    <div className="form-floating mb-3">
                        <input
                            name="nome"
                            className="form-control"
                            id="nome"
                            placeholder="Nome"
                            onChange={mudar}
                            required
                            autoFocus
                        />
                        <label htmlFor="nome">Nome</label>
                    </div>
                )}

                <div className="form-floating mb-3">
                    <input
                        name="email"
                        type="email"
                        className="form-control"
                        id="email"
                        placeholder="E-mail"
                        onChange={mudar}
                        required
                        autoFocus={!cadastrando}
                    />
                    <label htmlFor="email">E-mail</label>
                </div>

                <div className="form-floating mb-3">
                    <input
                        name="senha"
                        type="password"
                        className="form-control"
                        id="senha"
                        placeholder="Senha"
                        onChange={mudar}
                        required
                    />
                    <label htmlFor="senha">Senha</label>
                </div>

                {erro && (
                    <div className="alert alert-danger py-2 small">
                        <i className="bi bi-exclamation-circle me-2"></i>{erro}
                    </div>
                )}

                <button className="btn btn-primary btn-lg w-100" disabled={enviando}>
                    {enviando && <span className="spinner-border spinner-border-sm me-2"></span>}
                    {cadastrando ? "Cadastrar" : "Entrar"}
                </button>

                <p className="text-center small mt-3 mb-0">
                    {cadastrando ? "Já tem conta? " : "Ainda não tem conta? "}
                    <button type="button" className="btn btn-link btn-sm p-0 align-baseline"
                        onClick={()=>{ setCadastrando(!cadastrando); setErro(""); }}>
                        {cadastrando ? "Entrar" : "Cadastre-se"}
                    </button>
                </p>

            </form>
        </div>
        </>
    );
}

export default Login;
