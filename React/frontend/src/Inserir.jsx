function Inserir(){
    return (
        <>
         <div class="card mx-auto">

            <div class="card-header">
                <h3>Cadastro de Usuário</h3>
                <p class="mb-0">Preencha os dados abaixo</p>
            </div>

            <div class="card-body p-4">

                <form id="formCadastro">

                    <div class="mb-3">
                        <label for="nome" class="form-label">
                            Nome:
                        </label>

                        <input
                            type="text"
                            class="form-control"
                            id="nome"
                            placeholder="Digite seu nome"
                            required
                        />
                    </div>

                    <div class="mb-3">
                        <label for="idade" class="form-label">
                            Idade:
                        </label>

                        <input
                            type="number"
                            class="form-control"
                            id="idade"
                            placeholder="Digite sua idade"
                            min="0"
                            max="120"
                            required
                        />
                    </div>

                    <button type="submit"
                            class="btn btn-primary btn-cadastrar">
                        Cadastrar Usuário
                    </button>

                </form>

                <div id="mensagem" class="mt-3"></div>

            </div>
        </div>
        </>
    );
}

export default Inserir;