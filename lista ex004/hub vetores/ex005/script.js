let frutas = ["Maçã", "Banana", "Laranja", "Uva", "Manga"];

let busca = prompt("Digite uma fruta:");

let posicao = frutas.indexOf(busca);

if (posicao !== -1) {
    document.getElementById("resultado").innerHTML =
        "Fruta encontrada na posição " + posicao;
}
else {
    document.getElementById("resultado").innerHTML =
        "Fruta não encontrada";
}