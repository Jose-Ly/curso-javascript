// como se comunican las funciones

inicianApp();
function inicianApp(){
    console.log("Iniciando App...")

    segundaFuncion();

}

function segundaFuncion(){
    console.log("Cargando por favor espere...")
    usuarioAutenticado(" Jose Luis");
}

function usuarioAutenticado(nombre){
    console.log(`auntenticando usuario..`)
    console.log(`usuario autenticado exitosamenten ${nombre}`)
}