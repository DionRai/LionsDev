/*                          ATIVIDADE 1
Implementar um programa de cadastro de funcionários de uma empresa,
armazenando informações como nome, cargo e salário em objetos.
a. Criar uma função para exibir o menu para que o usuário decida qual opção
escolher.
b. Desenvolver uma função para cadastrar um funcionário.
c. Desenvolver uma função para listar todos os funcionários cadastrados.
d. Desenvolver uma função para mostrar o funcionário de maior salário.
e. Desenvolver uma função para mostrar o funcionário de menor salário.
f. Testar o programa*/
// ===================================================================================================
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let funcionarios = [];

function exibirMenu() {
  console.log("\n--- Menu ---");
  console.log("1. Cadastrar funcionário");
  console.log("2. Listar funcionários");
  console.log("3. Funcionário com maior salário");
  console.log("4. Funcionário com menor salário");
  console.log("5. Sair");
  rl.question("Escolha uma opção: ", function(opcao) {
    switch (opcao) {
      case "1":
        cadastrarFuncionario();
        break;
      case "2":
        listarFuncionarios();
        break;
      case "3":
        mostrarMaiorSalario();
        break;
      case "4":
        mostrarMenorSalario();
        break;
      case "5":
        rl.close();
        break;
      default:
        console.log("Opção inválida.");
        exibirMenu();
    }
  });
}

function cadastrarFuncionario() {
  rl.question("Nome: ", function(nome) {
    rl.question("Cargo: ", function(cargo) {
      rl.question("Salário: ", function(salario) {
        salario = parseFloat(salario);
        if (isNaN(salario) || salario <= 0) {
          console.log("Salário inválido.");
          exibirMenu();
          return;
        }
        funcionarios.push({ nome, cargo, salario });
        console.log("Funcionário cadastrado com sucesso!");
        exibirMenu();
      });
    });
  });
}

function listarFuncionarios() {
  if (funcionarios.length === 0) {
    console.log("Nenhum funcionário cadastrado.");
  } else {
    console.log("\n--- Funcionários ---");
    funcionarios.forEach((f, i) => {
      console.log(`${i + 1}. Nome: ${f.nome}, Cargo: ${f.cargo}, Salário: R$${f.salario.toFixed(2)}`);
    });
  }
  exibirMenu();
}

function mostrarMaiorSalario() {
  if (funcionarios.length === 0) {
    console.log("Nenhum funcionário cadastrado.");
  } else {
    let maior = funcionarios.reduce((a, b) => (a.salario > b.salario ? a : b));
    console.log(`Funcionário com maior salário: ${maior.nome}, Cargo: ${maior.cargo}, Salário: R$${maior.salario.toFixed(2)}`);
  }
  exibirMenu();
}

function mostrarMenorSalario() {
  if (funcionarios.length === 0) {
    console.log("Nenhum funcionário cadastrado.");
  } else {
    let menor = funcionarios.reduce((a, b) => (a.salario < b.salario ? a : b));
    console.log(`Funcionário com menor salário: ${menor.nome}, Cargo: ${menor.cargo}, Salário: R$${menor.salario.toFixed(2)}`);
  }
  exibirMenu();
}

console.log("Bem-vindo ao cadastro de funcionários!");
exibirMenu();


git config --global http.proxy http://ps:lions@192.168.10.1:3128