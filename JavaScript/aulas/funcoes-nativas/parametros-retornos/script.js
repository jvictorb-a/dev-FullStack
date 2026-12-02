//Parâmetros padrão

/*function somar(numero1, numero2){
    numero1 = isNaN(numero1)? 0 : numero1
    numero2 = isNaN(numero2)? 0 : numero2
    return numero1+numero2
}*/

//Valor padrão do es2015
function somar(numero1=0, numero2=0){
    return numero1+numero2
}

//somar(2, 10)


// Parâmetros e retornos opcionais
function calculatorSalario(salario, desconto){
    desconto = isNaN(desconto) ? 0 : desconto
    return salario - desconto 
}

let resultado = calculatorSalario(100)
console.log(resultado)