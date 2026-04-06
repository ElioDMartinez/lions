
// Ex 6
// Crie um progama que verifique se uma pessoa pode votar,
// considerando que ela deve ter  16 anos ou mais e tiitulo de eleito

const pessoa = 20
const tituloEleitor = true

if (pessoa >= 18 && tituloEleitor == true) {
    console.log("pode votar") 
} else{
    console.log("nao pode votar")
}

const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.setPrompt('seu Nome: ');
rl.prompt()

let entradaUsuario = ''

rl.on('line', (input) => {
    entradaUsuario = input.toString()
    console.log("Seu nome é " + entradaUsuario)

})