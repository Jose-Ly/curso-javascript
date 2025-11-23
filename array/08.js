const producto = {
    nombre: "tablet",
    marca: "Huawei",
    precio: 999,
    disponible: true
}


const {nombre, marca, precio,} = producto;

console.log(`producto es: ${nombre} ${marca} & Su precio es:$${precio}`);


// destructurin de arreglo 

const numeros = [10,20,30,40,50];


// ... copia lo que esta dentro del arreglo
const [primero, ...tercero] = numeros;

console.log(primero);
console.log(tercero);