/// Como utilizar rl.question

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const listaTarefas = []


rl.question("Digite a sua primeira tarefa: ", (input1) => {
 const tarefa1 = (input1);
 listaTarefas.push(tarefa1);

  rl.question("Digite a sua segunda tarefa: ", (input2) => {
 const tarefa2 = (input2);
 listaTarefas.push(tarefa2);

 rl.question("Digite a sua segunda tarefa: ", (input3) => {
    const tarefa3 = (input3);
    listaTarefas.push(tarefa3);



  console.log( "voce tem " + listaTarefas.length + ' tarefas para realizar');
  rl.question("voce deseja finalziar a ultima tarefa? ",(input4) => {
    const removertarefa = (input4);
    if (removertarefa =="sim"){
        listaTarefas.pop()
        console.log("voce tem " +listaTarefas.length +" tarefas para realizar ");
    } else{
        console.log("voce tem " +listaTarefas.length +" tarefas para realizar ");

    }    

  rl.close();

})
})
})
})