const sql = require("../database/sqlite");

sql.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        senha TEXT NOT NULL
    )
`);

const Usuario = {
    create: (usuario) => {
        return sql.prepare("INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)")
            .run(usuario.nome, usuario.email, usuario.senha);
    },

    findByEmail: (email) => {
        return sql.prepare("SELECT * FROM usuarios WHERE email = ?").get(email);
    }
}

module.exports = {
    Usuario
}
