let notas = [];
let soma = 0;

for (let i = 0; i < 5; i++) {
    notas.push(Number(prompt("Digite a nota:")));
}

for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
}

let media = soma / notas.length;

let acimaMedia = 0;

for (let i = 0; i < notas.length; i++) {

    if (notas[i] > media) {
        acimaMedia++;
    }

}

document.getElementById("resultado").innerHTML =
    "Média: " + media.toFixed(2) +
    "<br>Alunos acima da média: " + acimaMedia;