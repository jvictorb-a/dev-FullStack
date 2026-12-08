const estados = ["Paraíba", "Rio Grande do Norte", "Rio de Janeiro", "São Paulo", "Pernambuco"]

//Remove elementos do array
//estados.pop () // último elemento
//estados.shift()// primeiro elemento

//Adiciona novos elementos no Array
//estados.push()// adiciona ao final
//estados.unshift()// adiciona no início

//Retorna um novo Array
// const novo = estados.splice(0, 2, "teste1", "teste2", "teste3") //emendar(tira e adiciona novos itens)
//const novo = estados.slice(0,2) // cortar

//Converte Array/ String
const usuarios = ["João", "Júlia", "João Gabriel"]
let texto = usuarios.join()
let arrayTexto = texto.split(",")