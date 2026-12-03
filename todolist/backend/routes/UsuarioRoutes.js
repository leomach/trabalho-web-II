const router = require("express").Router();
const usuarioController = require("../controllers/UsuarioController");

router.route("/usuario/add").post(
    (req, res) => usuarioController.create(req, res));
router.route("/usuario/login").post(
    (req, res) => usuarioController.login(req, res));

module.exports = router;
