// laços de repetição for

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const tabuada = 0

rl.question("Digite numero de tabuada: ", (input1) => {

    let tabuada = parseFloat(input1);

    for (let i=1; i <= 10; i++){
        
    console.log(tabuada * i)

}
rl.close();

})