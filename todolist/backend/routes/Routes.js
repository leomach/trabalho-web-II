const router = require("express").Router();
const usuarioRouters = require("./UsuarioRoutes");
const tarefaRouters = require("./TarefaRoutes");

router.use("/", usuarioRouters);
router.use("/", tarefaRouters);

module.exports = router;
