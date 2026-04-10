// 4. Calcular el promedio de edad de los usuarios activos
// Enunciado: Crear una función que calcule el promedio de edad de los usuarios que están activos.


import dato from './data.js'

function promedioEdad() {
    const Activos = dato.filter(usuario => usuario.activo);
    const totalEdad = Activos.reduce((suma, usuario) => suma + usuario.edad, 0);
    const promedioEdad = totalEdad / Activos.length;
    return promedioEdad;
}

console.log('Promedio de edad de los usuarios activos: ', promedioEdad());
















