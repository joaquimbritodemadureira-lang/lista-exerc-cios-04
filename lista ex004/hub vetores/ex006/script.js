let numeros = [];

for (let i = 0; i < 5; i++) {
    numeros.push(Number(prompt("Digite um número:")));
}

let resultado = "";

for (let i = numeros.length - 1; i >= 0; i--) {
    resultado += numeros[i] + "<br>";
}

document.getElementById("resultado").innerHTML = resultado;