/// crud -create read update delete
// nome cargo salario
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function exibirMenu() {
    console.log(`
    ========= Menu ==========
    1. Cadastrar Funcionário
    2. Listar Funcionários
    3. Exibir Funcionário com maior salário
    4. Sair
    `);
}

rl.question('escolha uma opção: ', (opcao) => {
    switch (opcao) {
    case'1':
        cadastrarFuncionario();
        break;
    case'2':
        listarFuncionarios();
        break;
    case'3':
        exibirFuncionarioMaiorSalario();
        break;
    case'4':
        rl.close
        break
        default:
        console.log('Opção inválida. Tente novamente.');
        exibirMenu();
        break
}
})

 
 /* function cadastrarFuncionario() {

    rl.question('Nome: ', function(nome) {
      rl.question('Preço: ', function(Preço) {
        rl.question('Estoque: ', function(Estoque) {

          let produtos = {
            nome: nome,
            Preço: parseFloat(Preço),
            Estoque: parseInt(Estoque),
          };

          listaProdutos.push(produtos);

          console.log('Produto cadastrado com sucesso! ✓');

          rl.question('Deseja cadastrar outro? (s/n): ', (resposta) => {
            if (resposta.toLowerCase() === 's') {
              cadastrarProduto(); // Reinicia o ciclo
            } else {
              exibirListaProdutos(); // Para o ciclo e mostra o resultado
            }
          });
        });
      });
    });
  };

  function exibirListaProdutos() {
    console.log('');
    console.log('=============================');
    console.log('=== Lista de Produtos Cadastrados ===');
    console.log('Total de Produtos: ' + listaProdutos.length);
    console.log('=============================');

    listaProdutos.forEach(function(Produto, indice) {
      console.log('\nProduto ' + (indice + 1) + ':');
      console.log('  Nome: ' + Produto.nome);     
      console.log('  Preço: R$ ' + Produto.Preço.toFixed(2));
      console.log('  estoque: ' + Produto.Estoque+ ' unidades');
    });

    rl.close();
  }

  cadastrarProduto();
