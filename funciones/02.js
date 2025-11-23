// diferencia entre funtion declaration y funtion express

//con la funtion declaration podemos mandar a llamar la 
//funcion antes
sumar();
function sumar () {
    console.log(2 + 2);
}


// Espresion de Funcion (Funtion Expression)
/*No podemos mandar a llamar antes esta funtion */
restar();
const restar = function (){
    console.log(8 - 5);
}

/*javascript se ejecuta en dos vuelta la primera es la etapa de creacion y a
segunda es la de ejecucion*/ 
