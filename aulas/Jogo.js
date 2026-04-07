/* GERA UM NÚMERO ALEATÓRIO ENTRE 1 E 100 */

const numeroAleatorio = Math.random();

console.log("numeroAleatorio: ", numeroAleatorio);

const numeroMaximo = 100;
console.log("numeroMaximo: ", numeroMaximo);

const numeroAleatorioInteiro = Math.floor(numeroAleatorio * numeroMaximo) + 1;
console.log("numeroAleatorioInteiro: ", numeroAleatorioInteiro);

/* FAÇA UMA PERGUNTA AO USUÁRIO E VERIFIQUE SE ELE ACERTOU O NÚMERO */

const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});


function perguntar() {
rl.question("Digite um número entre 1 e 100: ", function (NumeroUsuario) {
  const numeroUsuarioInt = parseInt(NumeroUsuario);

  /// Verifica se o número do usuário é igual ao número aleatório gerado

  if (numeroUsuarioInt === numeroAleatorioInteiro) {
    console.log("Parabéns! Você acertou o número!");
    rl.close();
  } else {
    console.log(`Que pena! O número correto era ${numeroAleatorioInteiro}.`);
    perguntar();
  }

})
};
perguntar();

