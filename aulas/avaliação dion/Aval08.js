const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite sua lista de Hobbies ", (input) => {
let listaDeHobbies =  [(input)]


for(let i = 0; i < listaDeHobbies.length; i++){
console.log("Lista: " + listaDeHobbies[i]),
rl.close()
}})