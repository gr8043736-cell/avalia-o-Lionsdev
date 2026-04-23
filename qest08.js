let texto = "bananA"
let lestrasA = 0;
for(let i = 0; i < texto.length; i++){
    if(texto[i].toLowerCase !== "a"){
        lestrasA++
    }
}
console.log(lestrasA)