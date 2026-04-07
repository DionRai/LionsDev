const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Quantos lados tem o dado? ", (entrada) => {
  const lados = parseInt(entrada);

  if (isNaN(lados) || lados <= 0) {
    console.log("Número de lados inválido. O dado deve ter pelo menos 6 lados.");
  } else {
  const resultado = Math.floor(Math.random() * lados) + 1;
  console.log(`O resultado do lançamento foi: ${resultado}`);
  rl.close();
}});