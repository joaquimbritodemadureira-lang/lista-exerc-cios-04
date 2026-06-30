let vetor1 = [1, 2, 3];
let vetor2 = [4, 5, 6];

let vetor3 = vetor1.concat(vetor2);

document.getElementById("resultado").innerHTML =
    vetor3.join(", ");