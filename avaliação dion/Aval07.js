
const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output : process.stdout
})

rl.question("Digite um número ", (input) => {
const resposta = parseInt(input)
let modulo = resposta % 2

if ( modulo == 1){
    console.log("Impar")
    rl.close()
}else{
    console.log ("Par")
    rl.close()
}})