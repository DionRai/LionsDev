const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output : process.stdout
})

rl.question("Você gosta de café? ", (input) => {
const resposta = (input).trim()


if ( resposta == "sim"){
    console.log(" Vou fazer um café então ")
    rl.close()
}else{
    console.log (" vou fazer um chá entaão ")
    rl.close()
}})
