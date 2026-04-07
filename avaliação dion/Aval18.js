const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const tarefas = []; // usar um único array para simplificar

rl.question("Digite a tarefa 1: ", (t1) => {
    rl.question("Digite a tarefa 2: ", (t2) => {
        rl.question("Digite a tarefa 3: ", (t3) => {
            rl.question("Digite a tarefa 4: ", (t4) => {

                // Adiciona todas as tarefas no array
                tarefas.push(t1, t2, t3, t4);

                // Exibe todas as tarefas
                console.log("\nSuas tarefas são:\n");
                console.log("1ª tarefa: " + t1);
                console.log("2ª tarefa: " + t2);
                console.log("3ª tarefa: " + t3);
                console.log("4ª tarefa: " + t4);

                rl.close();
            });
        });
    });
});
