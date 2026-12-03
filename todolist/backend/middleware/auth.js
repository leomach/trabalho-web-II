const jwt = require("jsonwebtoken");

const SEGREDO = "segredo-do-jwt";

function autenticar(req, res, next) {
    try {
        let token = "";
        if (req.headers.authorization) {
            token = req.headers.authorization.replace("Bearer ", "");
        }
        req.usuarioId = jwt.verify(token, SEGREDO).id;
        next();
    } catch (error) {
        res.status(401).json({ msg: "Não autenticado" });
    }
}

module.exports = {
    autenticar,
    SEGREDO
}
