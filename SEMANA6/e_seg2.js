
// PRATICA CRUD

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let funcionarios =[]

function exibirMenu() {
    console.log(`
        Menu:
        1. Cadastrar funcionario
        2. Listar todos os funcionarios
        3. Exibir funcionarios com maior salario
        4. Sair
        `)
        rl.question('Escolha uma opção:', (opcao) => {
            switch(opcao){
                case '1':
                  //cadastrarFuncionario()
                  break
                case '2':
                  //listarFuncionario()
                  break
                case '3':
                  //exibirMaiorSalario()
                  break
                case '4':
                rl.close()
                  break
                default:
                  console.log('Opção invalida, tente novamente.')
                  exibirMenu()
                  break

              }
            })
        }
    function cadastrarFuncionario(){
        rl.question("Digite o nome do funcionario:", (nome) => {
            rl.question("Digite o carg do funcionario:", (cargo) => {
                rl.question("Digite o salario do funcionario:", (salario) => {
                    funcionarios.push({nome: nome,cargo: cargo, salario: salario})
                    console.log("Funcionario cadastrado com  suscesso!")
                    exibirMenu()
                })
            })
        })

    }    
    
    function listarFuncionarios() {
         function exibirMaiorSalario() {

    }
      
 }

