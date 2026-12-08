const lista = ["Jamilton", "Ana", "Marcela", "Pedro"]

/*const percorrer = function(item, i, arr){
    console.log(item)
}

lista.forEach(percorrer)*/

Array.prototype.percorrer = function (funcao){
    for(let i = 0; i < this.length; i++){
        funcao(this[i],i,this)
    }
}
const funcao = function(item){
    console.log(item)
}
lista.percorrer(funcao)