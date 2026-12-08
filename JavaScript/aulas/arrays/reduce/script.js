/*const numeros = [
    2,3,5
]

//primeira = acumulador + atual = 6 + 2
//segunda = 8 + 3
//terceira = 11 + 5
// se o acumulador não forpassado ele vai usar o primeiro índice do array
const funcao = function(acumulador, atual, i){
    return acumulador + atual
}
const resultado = numeros.reduce(funcao, 6)

const produtos = [
    { nome: "Notebook", promocao: true },
    { nome: "Celular", promocao: false },
    { nome: "Mouse", promocao: true },
    { nome: "Teclado", promocao: true }
]

const produtosPromo = produtos.map(produto => produto.promocao)

const funcao = function(acumulador, atual){
    return acumulador || atual
}

const novo = produtosPromo.reduce(funcao)

console.log(novo)*/

const lista = [
    "João", "Júlia", "Jesus"
]

const funcao = function(acumulado, atual){
   return acumulado += `<li>${atual}</li>`
}

let listaHtml = lista.reduce(funcao, "")
console.log(listaHtml)