const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let saldo = 1000.00
console.log(" seu saldo é de: R$ " + saldo);


rl.question ("valor para saque:",(valor))
