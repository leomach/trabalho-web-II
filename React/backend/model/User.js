const mongoose = require("mongoose");
const{Schema} = mongoose;

const schemaUser = new Schema({
    name: {
        type: String,
        require: true
    },
    idade:{
        type: Number,
        require: true
    }
},
{timestamps: true});


const User = mongoose.model("User",schemaUser);

module.exports = {
    User,
    schemaUser
}