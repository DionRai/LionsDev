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

rl.question(" Você possui CNH? " , (input2) => {
    const CNH = (input2) ;
    DadosDoUsuario.push(CNH);
    

    if(CNH == "sim"){
        console.log(`Seu nome é: ${nome} , e sua idade é ${idade} , e voce está apto a dirigir`);

    }else{
            console.log(`Seu nome é: ${nome} , e sua idade é ${idade} , e voce não pode dirigir`) ;
        }
    


    rl.close()
    
})
})
})

