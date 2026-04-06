
// Desenvolver um jogo de adivinação em JavaScript com node.js
// Ojetivo: fortalecer os fundamentos de programação em NodeJS. 
// Expandindo conceitos que foram vistos no modulo anterior.


const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let numeroAleatorio = 0

numeroAleatorio = Math.floor(Math.random() * 10) + 1


let numeroUsuario = 0
adivinação()

let tentativas = 1
function adivinação(){

rl.question("Digite um Numero: ", input => { 
    numeroUsuario = parseFloat(input)
    
    if (numeroUsuario == numeroAleatorio) {
        console.log("Vocẽ Acertou")
        rl.close()
    } else{
        console.log(`Você errou, tente novamente, tentativa: ${tentativas}`)
        tentativas +=1
        adivinação()
    }

    
})
}
