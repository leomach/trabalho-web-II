const { DatabaseSync } = require("node:sqlite");

const sql = new DatabaseSync("usuarios.sqlite");

module.exports = sql;
