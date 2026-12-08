/*
const data = new Date()

data.toString()

let d = data.getDate()
let m = data.getMonth() + 1
let a = data.getFullYear()
console.log(`data: ${d}/${m}/${a}`)

let h = data.getHours()
let s = data.getSeconds()
let mi = data.getMinutes()

console.log(`Hora: ${h}:${mi}:${s}`)
*/

//Operações com datas
const data = new Date()
//data.setDate(data.getDate() + 50)
//data.setMonth(data.getMonth() + 50)
data.setFullYear(data.getFullYear() + 50)
let d = data.getDate()
let m = data.getMonth() + 1
let a = data.getFullYear()
console.log(`data: ${d}/${m}/${a}`)
