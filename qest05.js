let palavra = "arara";
let invertida = palavra;

for(let i = palavra.length-1; i >= 0; i--){

if (palavra === invertida) {
    invertida = invertida+ palavra[i] 

}    
}
console.log(invertida)