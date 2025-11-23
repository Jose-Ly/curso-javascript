


let total = 0;


function agregarCarrito(precio){
    return total += precio;
}

function calcularImpuesto(total){
    return total * 1.15;

}

total = agregarCarrito(80);
total = agregarCarrito(100);
total = agregarCarrito(50);

const totalApagar = calcularImpuesto(total);


console.log(totalApagar);