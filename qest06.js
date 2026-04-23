let numeros = [5,8,10,6,7,9]
let contador = 0
for(let i = 0;i < numeros.length; i++){
    if(numeros[i] % 2 === 0) {
        contador += numeros[i]
    }      
}
console.log(contador)
