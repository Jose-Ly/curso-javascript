//.map diferencia a forEach


const carrito = [{
    nombre: "Victus",
    marca: "Hp",
    precio: 999,
    disponible: true
}]

//La diferencia es que .map te crea una nueva variable
const nuevoArray = carrito.map(function(tech){
    return `El nombre es: ${tech.nombre} La marca es:${tech.marca} su estado es: ${tech.disponible}`
});

carrito.forEach(function(p){
    console.log(`El producto es: ${p.nombre}`)
});


console.log(nuevoArray);