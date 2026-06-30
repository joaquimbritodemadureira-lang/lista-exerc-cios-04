let amigos = ["Pedro", "João", "Maria", "Ana", "Carlos"];

let resultado = "";

for (let i = 0; i < amigos.length; i++) {
    resultado += amigos[i] + "<br>";
}

document.getElementById("resultado").innerHTML = resultado;