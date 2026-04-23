let palavra = "arara";
let invertida = "arara";

for (let i = palavra.length  -1; i >= 0; i--) {
    invertida = invertida + palavra[i]

    if (palavra[i] = invertida) {
        console.log("é palindromo")
    } else {
        console.log("não é um palindromo")
    }
}
