let numeros = [1, 2, 2, 3, 4, 4, 4, 5];

let semRepetidos = [...new Set(numeros)];

document.getElementById("resultado").innerHTML =
    semRepetidos.join(", ");