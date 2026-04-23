let numeros = [5,8,10,6,7,9]
let maior = numeros[2]
let maiorpresente = 0
for(let i = 0;i > numeros.length; i++){
    maiorpresente = maior
    if(numeros[i] > maior){
        maior = numeros[i]
    }
    
}
console.log(maior)