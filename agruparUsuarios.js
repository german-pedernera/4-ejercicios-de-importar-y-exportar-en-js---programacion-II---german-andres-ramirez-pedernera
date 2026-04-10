// 3. Agrupar usuarios por ciudad
// Enunciado: Crear una función que agrupe los usuarios por ciudad. El resultado debe ser un objeto cuyas claves sean las ciudades y los valores arrays con los nombres de los usuarios que viven allí.

//solucion:
import dato from "./data.js" 

function agruparUsuarios() {
    const agrupados = {};

    dato.forEach(usuario => {

        // obtenemos la ciudad del usuario
        const ciudad = usuario.domicilio.ciudad; 
        if (!agrupados[ciudad]) { 
            agrupados[ciudad] = [];
        }
        agrupados[ciudad].push(usuario.nombre); 
    });

    return agrupados; 
}

console.log('Usuarios agrupados por ciudad: ', agruparUsuarios());