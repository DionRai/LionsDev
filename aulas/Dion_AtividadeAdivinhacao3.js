const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

function getRandomChar(str, regex) {
  let char;
  do {
    char = str.charAt(Math.floor(Math.random() * str.length));
  } while (!regex.test(char));
  return char;
}

function embaralhar(str) {
  return str.split('').sort(() => Math.random() - 0.5).join('');
}

rl.question("Qual o comprimento da senha desejada? ", function(comprimentoSenha) {
  comprimentoSenha = parseInt(comprimentoSenha);
  if (isNaN(comprimentoSenha) || comprimentoSenha < 3) {
    console.log("Comprimento inválido. Deve ser pelo menos 3.");
    rl.close();
    return;
  }

  let senha = '';
  senha += getRandomChar(caracteres, /[A-Z]/); // pelo menos uma maiúscula
  senha += getRandomChar(caracteres, /[a-z]/); // pelo menos uma minúscula
  senha += getRandomChar(caracteres, /[0-9]/); // pelo menos um número

  for (let i = 3; i < comprimentoSenha; i++) {
    senha += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
  }

  senha = embaralhar(senha);

  console.log("Senha gerada:", senha);
  rl.close();
});