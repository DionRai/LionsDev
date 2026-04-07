const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


let lista = [ 0,1,2,3,4,5]

console.log("lista disponivel: ");
console.log(lista);
console.log(" ");


rl.question('digite um numero  para buscar na lista: ', function(input) {
let numerobuscado = parseInt(input);
let encontrado =false;

for (let i = 0; i < lista.length; i++) {
    if(lista[i] === numerobuscado) {
        encontrado = true; 
    }
} 

console.log("resultado");
console.log("numero buscado: "+ numerobuscado);
if(encontrado){
    console.log("o numero " + numerobuscado + " foi encontrado ");
} else{
    console.log("o numero " + numerobuscado + " não foi encontrado ");
} 
rl.close();
}
)









