/*const usuarios = [
    {nome: "Jamilton", idade:32},
    {nome: "João", idade: 20},
    {nome: "Júlia", idade:29}
]

const maiorIdade = usuarios.filter(funcao, filtro)

const funcao = function(item, i, arr){
    if(item.idade >= this.filtro){
        return true
    }else {
        return false
    }
    //true ou false
}

const filtro = {
    filtro: 18
}*/

const carros = [
    {nome: "Gol", marca: "volkswagem"},
    {nome: "iX35", marca: "hyundai"},
    {nome: "Santa Fé", marca: "hyundai"},
    {nome: "Polo", marca: "volkswagem"}
]

const funcao = function (item, i, arr){
    return item.marca == this.filtro
}

const filtro = {
    filtro: "hyundai"
}

const igual = carros.filter(funcao, filtro)
console.log(igual)