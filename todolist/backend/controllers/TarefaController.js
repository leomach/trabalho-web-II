const { Tarefa: TarefaModel } = require("../model/Tarefa");

async function apagarComFilhas(id) {
    let filhas = await TarefaModel.find({ paiId: id });
    for (const filha of filhas) {
        await apagarComFilhas(filha._id);
    }
    await TarefaModel.deleteOne({ _id: id });
}

const tarefaController = {
    create: async (req, res) => {
        try {
            //Criando um objeto do tipo TarefaModel
            const tarefa = {
                titulo: req.body.titulo,
                prioridade: req.body.prioridade,
                paiId: req.body.paiId,
                usuarioId: req.usuarioId
            }

            //Enviar o dado para o banco de dados
            const response = await TarefaModel.create(tarefa);
            res.status(201).json({ response, msg: "Tarefa cadastrada" });
        } catch (error) {
            console.log(error);
            res.status(500).json({ msg: "Erro ao cadastrar tarefa" });
        }
    },

    readAll: async (req, res) => {
        try {
            let resultados = await TarefaModel.find({ usuarioId: req.usuarioId });
            res.status(200).send(resultados);
        } catch (error) {
            console.log(error);
            res.status(500).json({ msg: "Erro ao listar tarefas" });
        }
    },

    delete: async (req, res) => {
        try {
            let id = req.params.id;
            let tarefa = await TarefaModel.findOne({ _id: id, usuarioId: req.usuarioId });
            if (tarefa) {
                await apagarComFilhas(tarefa._id);
            }
            res.status(200).json({ msg: "Tarefa apagada" });
        } catch (error) {
            console.log(error);
            res.status(500).json({ msg: "Erro ao apagar tarefa" });
        }
    },

    readOne: async (req, res) => {
        try {
            let id = req.params.id;
            let resultado = await TarefaModel.findOne({ _id: id, usuarioId: req.usuarioId });
            res.status(200).send(resultado);
        } catch (error) {
            console.log(error);
            res.status(500).json({ msg: "Erro ao buscar tarefa" });
        }
    },

    update: async (req, res) => {
        try {
            let id = req.params.id;
            const tarefa = {
                titulo: req.body.titulo,
                prioridade: req.body.prioridade,
                concluida: req.body.concluida
            }
            let resultado = await TarefaModel.updateOne({ _id: id, usuarioId: req.usuarioId }, { $set: tarefa });
            res.status(200).send(resultado);
        } catch (error) {
            console.log(error);
            res.status(500).json({ msg: "Erro ao atualizar tarefa" });
        }
    }
}

module.exports = tarefaController;
