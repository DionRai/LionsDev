const estaChovendo = false
const estaNublado =  true
const estasol = false

const levarGuardaChuva = estaChovendo == true || estaNublado == true
const levarProtetor = estasol == true

console.log(estaChovendo)
console.log(estaNublado);
console.log(levarGuardaChuva)
console.log(levarProtetor)


const resposta = levarGuardaChuva ? "sim" : "não";
const resposta2 = levarProtetor ? "sim" : "não"

console.log(resposta);
console.log(resposta2);

console.log('devo levar guarda chuva? = ' + resposta);
console.log('devo levar protetor solar? = ' + resposta2);