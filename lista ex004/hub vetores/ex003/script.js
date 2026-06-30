let numeros = [];

for (let i = 0; i < 5; i++) {
    numeros.push(Number(prompt("Digite um número:")));
}

let maior = numeros[0];
let menor = numeros[0];

for (let i = 1; i < numeros.length; i++) {

    if (numeros[i] > maior) {
        maior = numeros[i];
    }

    if (numeros[i] < menor) {
        menor = numeros[i];
    }
}

document.getElementById("resultado").innerHTML =
    "Maior número: " + maior +
    "<br>Menor número: " + menor;