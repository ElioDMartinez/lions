// ativiidade 2: Crie um array chamado listaDeCompras contendo quatro itens: "Arroz, 
// "Feijão", Macarrão" e "Carne". Utilice um laço for que vá de 0 até o 
// tamanho do array (usando .length) e imprima cada um dos itens no console 
// no fomato: "item: [nome do item]"


let ListaDeCompras = ['Arroz', 'Feijão', 'Macarrão', 'Carne']
console.log(ListaDeCompras.length)

for(let i = 0; i< ListaDeCompras.length; i ++){
    console.log("Item: " + ListaDeCompras[i] + " " + i)
}