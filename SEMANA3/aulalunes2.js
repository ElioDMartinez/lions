const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const tarefas = []

rl.question("Digite a sua primeira tarefa: ", (input1) => {
 tarefas.push(input1);

 rl.question("Digite a sua segunda tarefa: ", (input2) => {
 tarefas.push(input2);

 rl.question("Digite a sua tercera tarefa: ", (input3) => {
 tarefas.push(input3);

 console.log("você tem essas tarrefas a fazer: ${tarefas}`)

    tarefas.pop()
    console.log(Você realizou sua ultima tarefa agora restan: ${tarefas.length} a serer feitas`);
    
    rl.close();

 })
 })
 })