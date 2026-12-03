function Update({ tarefa, aoSalvar, aoCancelar }){
    return (
        <input
            className="form-control form-control-sm"
            defaultValue={tarefa.titulo}
            autoFocus
            onBlur={(e)=> aoSalvar(e.target.value.trim() || tarefa.titulo)}
            onKeyDown={(e)=>{
                if(e.key === "Enter") e.target.blur();
                if(e.key === "Escape") aoCancelar();
            }}
        />
    );
}

export default Update;
