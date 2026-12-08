const pessoas = ["Jamilton", "Ana", "Marcela", "Pedro"]

/*let funcao = function(item, indice, arr){
    return {nome: item}
}

const novoArray = pessoas.map(funcao)
console.log(novoArray)*/

const produtosDolar = [
    {produto: "Notebook", preco: 1200, moeda: "$"},
    {produto: "Celular", preco: 800, moeda: "$"}
]

let newPro = produtosDolar.map(mudarReal)

function mudarReal(item){
    let preco = item.preco * 3
    return {produto: item.produto, preco: preco, moeda: "R$"}
}

console.log(newPro)