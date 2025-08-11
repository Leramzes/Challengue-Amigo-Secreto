const inputAmigo = document.getElementById("amigo");
const resultado = document.getElementById("resultado");
const listaAmigos = document.getElementById("listaAmigos");
let amigos = [];

function agregarAmigo() {
    resultado.textContent = ""
    const nombre = inputAmigo.value.trim();

    if (nombre === "") {
        alert("Por favor, escribe un nombre.");
        return;
    }

    amigos.push(nombre);

    mostrarAmigos();

    inputAmigo.value = "";
    inputAmigo.focus();
}

function mostrarAmigos() {
    listaAmigos.innerHTML = "";

    amigos.forEach(amigo => {
        const li = document.createElement("li");
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    });
}

function sortearAmigo(){
    if(amigos.length === 0){
        alert("No hay amigos para sortear.");
        return;
    }

    if(amigos.length < 2){
        alert("Ingrese al menos 2 amigos para sortear.");
        return;
    }

    const aleatorio = Math.floor(Math.random() * amigos.length);
    resultado.textContent = "El amigo secreto sorteado es: "+amigos[aleatorio];
    amigos = [];
    listaAmigos.innerHTML = "";
    inputAmigo.focus();
}