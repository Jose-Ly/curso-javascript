

const carrito = [];

const producto={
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

const producto4 = {
    nombre: "ipad mini",
    precio: 799
}

   carrito.push(producto);
   carrito.push(producto1);
   carrito.push(producto3);
   carrito.push(producto4);


// eliminar el ultimo elemento
carrito.pop();

//elimina el primer elemento
carrito.shift();

//elimina elemento de la parte del centro
carrito.splice(1,1);

console.table(carrito);

