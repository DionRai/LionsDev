
const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output : process.stdout
})

rl.question("Digite sua idade: ", (input) => {
const ano = parseInt (input)
const maiorIdade = true

if ( ano >= 18 && maiorIdade == true){
    console.log("Maior de idade")
    rl.close()
}else{
    console.log ("Menor de idade")
    rl.close()
}})
