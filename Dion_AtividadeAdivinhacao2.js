const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const opcoes = [
  { nome: "Pedra", simbolo: "✊" },
  { nome: "Papel", simbolo: "✋" },
  { nome: "Tesoura", simbolo: "✌️" },
  { nome: "Lagarto", simbolo: "🦎" },
  { nome: "Spock", simbolo: "🖖" },
];

const regras = {
  Tesoura: ["Papel", "Lagarto"],
  Papel: ["Pedra", "Spock"],
  Pedra: ["Tesoura", "Lagarto"],
  Lagarto: ["Spock", "Papel"],
  Spock: ["Tesoura", "Pedra"],
};

const regrasFrases = {
  "Tesoura-Papel": "Tesoura corta papel.",
  "Papel-Pedra": "Papel cobre pedra.",
  "Pedra-Lagarto": "Pedra esmaga lagarto.",
  "Lagarto-Spock": "Lagarto envenena Spock.",
  "Spock-Tesoura": "Spock esmaga tesoura.",
  "Tesoura-Lagarto": "Tesoura decapita lagarto.",
  "Lagarto-Papel": "Lagarto come papel.",
  "Papel-Spock": "Papel refuta Spock.",
  "Spock-Pedra": "Spock vaporiza pedra.",
  "Pedra-Tesoura": "Pedra amassa tesoura.",
};

console.log("Opções:");
opcoes.forEach((op) => {
  console.log(`${op.nome} ${op.simbolo}`);
});

rl.question("Escolha: Pedra, Papel, Tesoura, Lagarto ou Spock? ", function (escolhaUsuario) {
  escolhaUsuario = escolhaUsuario.trim().charAt(0).toUpperCase() + escolhaUsuario.trim().slice(1).toLowerCase();

  const opcaoUsuario = opcoes.find(op => op.nome === escolhaUsuario);
  if (!opcaoUsuario) {
    console.log("Escolha inválida. Tente novamente.");
    rl.close();
    return;
  }

  const escolhaComputador = opcoes[Math.floor(Math.random() * opcoes.length)];
  let resultado = "";
  let frase = "";

  if (opcaoUsuario.nome === escolhaComputador.nome) {
    resultado = "Empate.";
  } else if (regras[opcaoUsuario.nome].includes(escolhaComputador.nome)) {
    resultado = "Você venceu!";
    frase = regrasFrases[`${opcaoUsuario.nome}-${escolhaComputador.nome}`];
  } else {
    resultado = "Você perdeu!";
    frase = regrasFrases[`${escolhaComputador.nome}-${opcaoUsuario.nome}`];
  }

  console.log(`Você escolheu: ${opcaoUsuario.nome} ${opcaoUsuario.simbolo}`);
  console.log(`Computador escolheu: ${escolhaComputador.nome} ${escolhaComputador.simbolo}`);
  console.log(resultado);
  if (frase) {
    console.log(frase);
  }
  rl.close();
});