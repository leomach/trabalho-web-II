const mongoose = require("mongoose");

async function main( ) {
    
    try {
        mongoose.set("strictQuery",true);

        await mongoose.connect('mongodb+srv://user_jg:9G4tXGduK3uLy6sE@cluster0.duoifbb.mongodb.net/');
    
        console.log("conectado!");

    } catch (error) {
        console.log(error);
    }
   
}


module.exports = main;