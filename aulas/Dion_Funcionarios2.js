/* ATIVIDADE 2
Continuar a implementação do programa de cadastro de funcionários.
a. Adaptar o menu para ter novas opções: “Editar” e “Excluir”.
b. Implementar uma função para editar um funcionário.
c. Implementar a exclusão de um funcionário.
d. Testar o programa*/

// Cadastro de Funcionários

const prompt = require('prompt-sync')();
let funcionarios = [];

function cadastrarFuncionario() {
    const nome = prompt('Nome: ');
    const cargo = prompt('Cargo: ');
    const salario = parseFloat(prompt('Salário: '));
    funcionarios.push({ nome, cargo, salario });
    console.log('Funcionário cadastrado com sucesso!\n');
}

function listarFuncionarios() {
    if (funcionarios.length === 0) {
        console.log('Nenhum funcionário cadastrado.\n');
        return;
    }
    funcionarios.forEach((f, i) => {
        console.log(`${i}: Nome: ${f.nome}, Cargo: ${f.cargo}, Salário: ${f.salario}`);
    });
    console.log('');
}

function editarFuncionario() {
    listarFuncionarios();
    const idx = parseInt(prompt('Digite o índice do funcionário para editar: '));
    if (isNaN(idx) || idx < 0 || idx >= funcionarios.length) {
        console.log('Índice inválido.\n');
        return;
    }
    const nome = prompt(`Novo nome (${funcionarios[idx].nome}): `) || funcionarios[idx].nome;
    const cargo = prompt(`Novo cargo (${funcionarios[idx].cargo}): `) || funcionarios[idx].cargo;
    const salarioInput = prompt(`Novo salário (${funcionarios[idx].salario}): `);
    const salario = salarioInput ? parseFloat(salarioInput) : funcionarios[idx].salario;
    funcionarios[idx] = { nome, cargo, salario };
    console.log('Funcionário editado com sucesso!\n');
}

function excluirFuncionario() {
    listarFuncionarios();
    const idx = parseInt(prompt('Digite o índice do funcionário para excluir: '));
    if (isNaN(idx) || idx < 0 || idx >= funcionarios.length) {
        console.log('Índice inválido.\n');
        return;
    }
    funcionarios.splice(idx, 1);
    console.log('Funcionário excluído com sucesso!\n');
}

function menu() {
    while (true) {
        console.log('1 - Cadastrar');
        console.log('2 - Listar');
        console.log('3 - Editar');
        console.log('4 - Excluir');
        console.log('0 - Sair');
        const opcao = prompt('Escolha uma opção: ');
        switch (opcao) {
            case '1':
                cadastrarFuncionario();
                break;
            case '2':
                listarFuncionarios();
                break;
            case '3':
                editarFuncionario();
                break;
            case '4':
                excluirFuncionario();
                break;
            case '0':
                return;
            default:
                console.log('Opção inválida.\n');
        }
    }
}

menu();
