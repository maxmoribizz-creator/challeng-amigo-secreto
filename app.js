
let listaAmigos = [];
console.log(listaAmigos);

function agregarAmigo() {

    let amigoAgregado = document.getElementById("amigo").value;
    console.log(amigoAgregado);
    

    if (amigoAgregado == '') {
        alert('Por favor, ingrese un nombre.')
    } else {
        listaAmigos.push(amigoAgregado);
    }
    console.log(listaAmigos);

    // Limpiar el campo de entrada.
    limpiarCaja();

    return;
}

function limpiarCaja() {
    document.querySelector('#amigo').value = '';
    return;
}


function mostrarAmigos() {

    let listaHTML = document.getElementById("listaAmigos");


    listaHTML.innerHTML = "";

}  


function sortearAmigo() {

    if (listaAmigos.length === 0) {
        alert('No hay amigos para sortear. Por favor, agrega al menos un amigo.');
    } else {

        let resultadoHTML = document.getElementById("resultado");

        let indiceAleatorio = Math.floor(Math.random()*listaAmigos.length); 

        resultadoHTML.innerHTML = `Tu amigo secreto es: ${listaAmigos[indiceAleatorio]}`;

        return;
    }

}
