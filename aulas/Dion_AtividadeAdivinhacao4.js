const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function sortearNumero() {
  return Math.floor(Math.random() * 100) + 1;
}

const numeroSorteado = sortearNumero();
const maxRodadas = 10;
let tentativas = 0;

console.log("Bem-vindo ao jogo de adivinhação!");
console.log("Tente adivinhar o número entre 1 e 100.");
console.log(`Você tem no máximo ${maxRodadas} tentativas.`);

function solicitarPalpite() {
  if (tentativas >= maxRodadas) {
    console.log(`Limite de tentativas atingido! O número era ${numeroSorteado}.`);
    rl.close();
    return;
  }

  rl.question("Digite seu palpite: ", function(palpite) {
    palpite = parseInt(palpite);
    tentativas++;

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
      console.log("Palpite inválido! Digite um número entre 1 e 100.");
      solicitarPalpite();
      return;
    }

    switch (true) {
      case palpite < numeroSorteado:
        console.log("Muito Abaixo!");
        solicitarPalpite();
        break;
      case palpite > numeroSorteado:
        console.log("Muito Alto!");
        solicitarPalpite();
        break;
      case palpite === numeroSorteado:
        console.log(`Parabéns! Você acertou em ${tentativas} tentativas.`);
        rl.close();
        break;
    }
  });
}

solicitarPalpite();