// forEach

const carrito = [{
    nombre:"tablet",
    precio: 800,
    disponible: true

}];

carrito.forEach (function (producto){
    console.log(`Nombre: ${producto.nombre} precio: $${producto.precio}`)
})




const producto1 = [{
    equipo: "Hp victus",
    tipo: "Gamer gama alta",
    precio1: 1999,
    disponible1: true
}]


producto1.forEach(function(tech){
    console.log(`Nombre ${tech.equipo} Tipo: ${tech.tipo} Precio: $${tech.precio1} Disponibilidad: ${tech.disponible1}`)
});







