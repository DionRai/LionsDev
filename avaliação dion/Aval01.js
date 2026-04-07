const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const DadosDoUsuario = [];
rl.question(" Informe seu Nome " , (input) => {
    const nome = (input);
    DadosDoUsuario.push(nome);

rl.question(" Informe sua idade " , (input1) => {
    const idade = (input1);
    DadosDoUsuario.push(idade) ;

    console.log( ` Seu nome é: ${nome} , e sua idade é: ${idade}`);

    rl.close()
    
})
})
