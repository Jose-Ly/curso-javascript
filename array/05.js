//Metodo en los arreglo

const carrito = [];

const producto ={
    nombre: "monitor victus hp 24 pulgada",
    precio: 999
}

const producto1 = {
    nombre: "celular",
    precio: 1800
}


const producto3 ={
    nombre: 'toyota',
    precio: 19999,
}


carrito.push(producto);
carrito.push(producto1);
carrito.unshift(producto3); //Lo agrega al principio del arreglo

//agrega al final del arreglo
//meses.push("abrir");
//meses.push("mayo");

console.table(carrito);


