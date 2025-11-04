const validator = require("validator");

const validarArticulo = (parametros) => {
    // Asegurarnos de que parametros existe
    parametros = parametros || {};

    const titulo = (parametros.titulo || "").toString();
    const contenido = (parametros.contenido || "").toString();
    const precio = (parametros.precio !== undefined && parametros.precio !== null) ? parametros.precio.toString() : "";
    const edad = (parametros.edad !== undefined && parametros.edad !== null) ? parametros.edad.toString() : "";
    const categoria = (parametros.categoria || "").toString();

    let validar_titulo = !validator.isEmpty(titulo) && validator.isLength(titulo, { min: 5 });
    let validar_contenido = !validator.isEmpty(contenido);

    // Usar Number() para permitir números y floats, validator.isNumeric puede fallar con floats en algunos casos
    let validar_precio = !validator.isEmpty(precio) && !isNaN(Number(precio));
    let validar_edad = !validator.isEmpty(edad) && Number.isInteger(Number(edad));
    let validar_categoria = !validator.isEmpty(categoria);

    if (!validar_titulo || !validar_contenido || !validar_precio || !validar_edad || !validar_categoria) {
        throw new Error("No se ha validado la información !!");
    }

}

const validarIdArticulo = (id) => {
    let validar_id = !validator.isEmpty(id) &&
        validator.isLength(id, { min: 24, max: 24 });

    if (!validar_id) {
        throw new Error("No se ha validado el ID!!");
    }
}

const validarUsuario = (parametros) => {
    // Asegurarnos de que parametros existe y usar valores por defecto para evitar excepciones
    parametros = parametros || {};

    const email = (parametros.email || "").toString();
    const password = (parametros.password || "").toString();

    // Validar email y password correctamente
    let validar_email = !validator.isEmpty(email) && validator.isEmail(email);
    let validar_password = !validator.isEmpty(password) && validator.isLength(password, { min: 8, max: 120 });

    if (!validar_email || !validar_password) {
        throw new Error("No se ha validado la información del usuario!!");
    }
};

const validarIdUsuario = (id) => {
    let validar_id = !validator.isEmpty(id) &&
        validator.isLength(id, { min: 24, max: 24 });

    if (!validar_id) {
        throw new Error("No se ha validado el ID!!");
    }
}

module.exports = {
    validarArticulo,
    validarIdArticulo,
    validarUsuario,
    validarIdUsuario
}
