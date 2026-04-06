
//Atividade 1: Desenvolva um programa que simule o lançamento de un dado. 
// O programa deve perguntar ao usuario qual é o número de lados do dado, 
// e enseguida, simular um lançamento com um resultado aleatorio, exibindo 
// o resultado. Cuidado: não se esqueça de incluir o 1. 


const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function lançarDado() {

rl.question("Qantos dados tem o dado? ", lados => {
    Numerolados =  parseInt(lados);

    if (isNaN(Numerolados) || Numerolados < 1) {
        console.log(" Digite numerro de lados")

    lançarDado();
    
    } else {
        const resultado = Math.floor(Math.random() * Numerolados) + 1;
        
        console.log(`O Resultado do lançamento é: ${resultado}`);
        rl.close();
    }

});
}

lançarDado();
