// Ampliar o script anterior para perguntar ao usuario se possui CNH 
// (Carteia Nacional de Habiilitação). Dependendo da esposta (sim ou não), 
// exibir uma mensagem correspondente.

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const provas = []

rl.question("Meu Nome:", (input1) => {
     const nome = parseFloat(input1);

  rl.question("Minha Idade:", (input2) => {
    rl.question("Você possui CNH?:", (input3) => {

   console.log((input1), "Você tem uma idade de", (input2), "anos, excelente para ter sucesso na vida", (input3)) =>;
   rl.close();
})
})

const numero = 18

if(numero >= 18){
    console.log("Pela Sua idade não pode te CNH") 
}else{
    console.log("Seu numero nao esta no intevalo")
}