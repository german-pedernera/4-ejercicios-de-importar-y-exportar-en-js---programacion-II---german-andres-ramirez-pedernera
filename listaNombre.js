// 2. Listar nombres y ciudades
// Enunciado: Crear una función que devuelva un array con strings del tipo: "Nombre - Ciudad".

//solucion:
import dato from "./data.js" //

function listarNombres() {
    return dato.map(usuario => `${usuario.nombre} - ${usuario.domicilio.ciudad}`); // utilizamos map para crear un nuevo array con el formato "Nombre - Ciudad"
}

console.log('Lista de nombres y ciudades: ', listarNombres());

