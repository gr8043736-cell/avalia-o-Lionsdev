let numeros = [5,8,10,6,8,10,5,9]
let repetido  = numeros[1] || numeros[2]
let nrepetido = 0
for(let i = 0;i < numeros.length; i++){
    nrepetido = repetido
    if(numeros[i] === repetido){
        repetido = numeros[i]
    }
    
}
console.log(repetido)