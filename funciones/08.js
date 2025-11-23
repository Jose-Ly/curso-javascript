// funtion que retornan valores

function sumar(a, b){
    return (a+b);
}

const resultado = sumar(5,8);

console.log(resultado);


/*ejemplo mas avanzado */

let total = 0;

function agregarCarrito(precio){
    return total += precio;
}


function calcularImpuesto(total){
    return total * 1.15;
}

total = agregarCarrito(300);
total = agregarCarrito(700);
total = agregarCarrito(100);

const totalApagar = calcularImpuesto(total);

console.log(total);

console.log(`El total a paga es: ${totalApagar}`);

