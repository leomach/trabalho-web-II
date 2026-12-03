const router = require("express").Router();
const tarefaController = require("../controllers/TarefaController");
const { autenticar } = require("../middleware/auth");

router.route("/tarefa/add").post(autenticar,
    (req, res) => tarefaController.create(req, res));
router.route("/tarefa/all").get(autenticar,
    (req, res) => tarefaController.readAll(req, res));
router.route("/tarefa/delete/:id").post(autenticar,
    (req, res) => tarefaController.delete(req, res));
router.route("/tarefa/:id").post(autenticar,
    (req, res) => tarefaController.readOne(req, res));
router.route("/tarefa/update/:id").post(autenticar,
    (req, res) => tarefaController.update(req, res));

module.exports = router;
