// forma declarativa que no modifica el arreglo
// spread operation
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

let resultado;

resultado = {...carrito,producto,};

resultado = {...resultado, producto1};

// esta linea va agregar al inicio el producto3
resultado = {producto3,...resultado};

console.table(resultado);