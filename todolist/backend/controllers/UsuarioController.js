const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Usuario: UsuarioModel } = require("../model/Usuario");
const { SEGREDO } = require("../middleware/auth");

const usuarioController = {
    create: async (req, res) => {
        try {
            //Criando um objeto do tipo UsuarioModel
            const usuario = {
                nome: req.body.nome,
                email: req.body.email,
                senha: bcrypt.hashSync(req.body.senha, 10)
            }

            //Enviar o dado para o banco de dados
            UsuarioModel.create(usuario);
            res.status(201).json({ msg: "Usuário cadastrado" });
        } catch (error) {
            console.log(error);
            res.status(400).json({ msg: "E-mail já cadastrado" });
        }
    },

    login: async (req, res) => {
        try {
            let usuario = UsuarioModel.findByEmail(req.body.email);
            if (!usuario || !bcrypt.compareSync(req.body.senha, usuario.senha)) {
                return res.status(401).json({ msg: "E-mail ou senha inválidos" });
            }

            const token = jwt.sign({ id: usuario.id }, SEGREDO);
            res.status(200).json({ token, nome: usuario.nome });
        } catch (error) {
            console.log(error);
            res.status(500).json({ msg: "Erro ao fazer login" });
        }
    }
}

module.exports = usuarioController;
