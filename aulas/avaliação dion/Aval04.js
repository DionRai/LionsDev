const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output : process.stdout
})

rl.question("Digite o ano de nascimento: ", (input1) => {


let ano = parseInt(input1)
for (let i = 0; i <= 0; i++){
let resultado = 2026 - ano
console.log(i + ano + " = " +resultado + " anos")
;}
rl.close()
})
