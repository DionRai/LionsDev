const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let alunos = [];

function mostrarMenu() {
  console.log('');
  console.log('=== Sistema de Alunos ===');
  console.log('1 - Adicionar novo Aluno');
  console.log('2 - Buscar Aluno por nome');
  console.log('3 - Listar todos os Alunos');
  console.log('4 - Encerrar');
  console.log('');

  rl.question('Escolha uma opção: ', function(opcao) {
    if (opcao === '1') {
      adicionarAluno();     
    } else if (opcao === '2') {
      buscarAluno();       
    } else if (opcao === '3') {
      exibirTodosAlunos(); 
    } else if (opcao === '4') {
      console.log('Programa encerrado. Até logo!');
      rl.close();         
    } else {
      console.log('Opção inválida! Tente novamente.');
      mostrarMenu();    
    }
  });
}

function adicionarAluno() {
  console.log('\n--- Adicionar Novo Aluno ---');

  rl.question('Nome: ', function(nome) {
    rl.question('Idade: ', function(idade) {
    rl.question('Curso: ', function(curso) {
    

        let novoAluno = {
          nome: nome.trim(),
          idade: parseInt(idade),
          curso: curso.trim(),
         
        };

        alunos.push(novoAluno);

        console.log('\n✓ Aluno "' + nome + '" adicionado com sucesso!');
        mostrarMenu(); 
      });
    });
  });
}

function buscarAluno() {
  console.log('\n--- Buscar Aluno ---');

  rl.question('Digite o Nome (ou parte dele): ', function(nomeBusca) {
    let buscaMinuscula = nomeBusca.toLowerCase();

    let alunosEncontrados = alunos.filter(aluno =>
      aluno.nome.toLowerCase().includes(buscaMinuscula)
    );

    console.log('');
    if (alunosEncontrados.length === 0) {
      console.log('Nenhum aluno encontrado com "' + nomeBusca + '".');
    } else {
      console.log('Alunos encontrados:');
      console.table(alunosEncontrados);
    }

    mostrarMenu(); 
  });
}

function exibirTodosAlunos() {
  console.log('\n--- Todos os Alunos ---');

  if (alunos.length === 0) {
    console.log('Nenhum aluno cadastrado!');
  } else {
    console.table(alunos);
  }


  mostrarMenu(); 
}

console.log('Bem-vindo ao Sistema de Alunos!');
mostrarMenu();
