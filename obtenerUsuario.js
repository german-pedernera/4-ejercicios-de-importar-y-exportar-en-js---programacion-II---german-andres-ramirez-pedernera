// 1. Obtener los usuarios activos
// Enunciado: Crear una función que devuelva todos los usuarios que estén activos (activo: true).

// Solución:
import dato from "./data.js" // 


dato.some(usuario => usuario.activo) ? 

console.log("Usuarios activos: ", dato.filter(usuario => usuario.activo).map(usuario => usuario.nombre)) : 

console.log("No hay usuarios activos en el vector de datos");

