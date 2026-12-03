const mongoose = require("mongoose");
const { Schema } = mongoose;

const schemaTarefa = new Schema({
    titulo: {
        type: String,
        required: true
    },
    prioridade: {
        type: String,
        enum: ["baixa", "media", "alta"],
        default: "media"
    },
    concluida: {
        type: Boolean,
        default: false
    },
    usuarioId: {
        type: Number,
        required: true
    },
    paiId: {
        type: Schema.Types.ObjectId,
        default: null
    }
},
{ timestamps: true });


const Tarefa = mongoose.model("Tarefa", schemaTarefa);

module.exports = {
    Tarefa,
    schemaTarefa
}
