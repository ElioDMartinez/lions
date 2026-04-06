
// Ex 5
// um produto pode ser comprado se estiver disponivel em
// estoque e o cliente tive saldo suficiente


const estoque = 10
const SaldoCliente = 10
const PrecoProduto = 10

if (estoque && SaldoCliente >= PrecoProduto){
    console.log("compra realizada") 
}else{
    console.log("Nao pode realizar compra")
}