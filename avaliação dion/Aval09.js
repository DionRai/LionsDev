/// contador de caracteres
/// criar um programa que solicite uma frase e retorne ao  usuario o  numero  de caracteres
/// manipulação  de strings e propiedade lenth
const readline = require('readline');

// Criação da interface de leitura
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(" digite uma frase: ",(input) => {
    console.log(`A frase é "${input}" tem ${input.length} letras.`);
    rl.close();

})
