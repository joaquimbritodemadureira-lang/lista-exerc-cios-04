let base = Number(prompt("Digite o número base:"));
let quantidade = Number(prompt("Digite a quantidade de múltiplos:"));

let multiplos = [];

for (let i = 1; i <= quantidade; i++) {
    multiplos.push(base * i);
}

document.getElementById("resultado").innerHTML =
    multiplos.join(", ");