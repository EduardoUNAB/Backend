// Es como realizar un import, aquí añadimos o incorporamos la dependencia
// de mongoose al archivo o modelo implementado.
const { Schema, model } = require("mongoose");

const ArticuloSchema = Schema({
    titulo: {
        type: String,
        required: true
    },
    contenido: {
        type: String,
        required: true
    },
    precio: {
        type: Number,
        required: true
    },
    imagen: {
        type: String,
        default: "default.png"
    },
    edad: {
        type: Number,
        required: true
    },
    categoria: {
        type: String,
        required: true
    }
});

module.exports = model("Articulo", ArticuloSchema, "articulos");
