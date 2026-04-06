
// Crar um script que solicita ao usuario que digite seu nome e idade, 
// e então exibir uma mensagem personalzada no terminal.

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const provas = []

rl.question("Meu Nome:", (input1) => {
 const nome = parseFloat(input1);

  rl.question("Minha Idade:", (input2) => {

 
   console.log((input1), "Você tem uma idade de", (input2), "anos, excelente para ter sucesso na vda");
   rl.close();
})
})
