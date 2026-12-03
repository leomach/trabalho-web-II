const mongoose = require("mongoose");

async function main() {

    try {
        mongoose.set("strictQuery", true);

        await mongoose.connect("mongodb://localhost:27017/todolist");

        console.log("conectado!");

    } catch (error) {
        console.log(error);
    }

}

module.exports = main;
