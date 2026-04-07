const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let alunos = [
    {nome:'dion', idade: 30, curso: 'lions dev'}
    {nome:'darci', idade: 30, curso: 'lions dev'}
    {nome:'bruno', idade: 30, curso: 'lions dev'}
];

function mostrarMenu(){
    console.log(' ');
    console.log(' Matriculas de alunos');
    console.log('1 Cadastrar aluno');
    console.log('2 Exibir alunos');
    console.log('3 Procurar alunos');
    console.log('4 - Encerrar');
    console.log('');
}
rl.question(' Selecione uma opção: ', function(opcao) {
    if( opcao === '1') {
        adicionarAluno();
    } else if ( opcao === '2') {
        exibirTodosAlunos();  
    } else if (opcao === '3') {
        buscarAluno();
    } else if (opcao === '4') {
        console.log('Programa encerrado. Até logo!');
        rl.close();    
    }else {
    console.log('Opção inválida! Tente novamente.');
      mostrarMenu();    
    }
});

function adicionarAluno() {
    console.log('\n--- Adicionar  Aluno ---');

    rl.question('nome: '. function nome() {
        
    })