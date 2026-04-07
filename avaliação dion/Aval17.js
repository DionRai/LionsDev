const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const usuariocorreto = "admin";
const senhacorreta = "1234";

rl.question( " Usuario:", (usuario) => {
    rl.question( " Senha:", (senha) => {
        if (usuario === usuariocorreto && senha === senhacorreta) {
            console.log( " \nLoguin Realizado com Sucesso (✓) "); 
        } else {
            console.log(" \nUsuario ou Senha Incorretos (✗) ");
            }
            rl.close()
        })
    })

