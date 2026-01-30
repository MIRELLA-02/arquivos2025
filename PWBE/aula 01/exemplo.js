/*
const - escopo global, valor não muda
var - escopo global 
let - escopo local, apenas em um lugar do código, como exemplo o for
*/
const numero = 100;
var nome = "Fulano";
var idade = 50;
var altura = 1.80;
var cnh = true;

console.log("Numero = " + numero);
console.log("Nome = " + nome);

nome = "Beltrano";

//typeof() - indica o tipo da variavel

console.log("Nome - " + nome + " (" + typeof(nome) + ")");
console.log("Idade - " + idade + " (" + typeof(idade) + ")");
console.log("Altura - " + altura + " (" + typeof(altura) + ")");
console.log("CNH - " + cnh + " (" + typeof(cnh) + ")");

/*
 soma +
 subtração -
 divisão /
 multiplicação *
 modulo %
*/

var a = "10";
var b = 10;

console.log(a * b);

/*
 == igual
 != diferente
 > maior 
 < menor
 >= maior igual
 <= menor igual
 === estritamente igual
 !== estritamente diferente
*/
for (let i = 0; i < 10; i++){
    //console.log(i);
}

if( a === b) {
 console.log("São iguais");
} else {
    console.log("São Diferentes");
}

switch(a) {
    case 1:
        break;
     case 2:
         break;
        default:
         break;
}
for (let i = 0; i <= 10; i++){
    console.log("I - " + i);
}

a = 11;
while(a < 10){
    console.log("Teste");
    break;
}
a = 11;
do{
 console.log("Teste");
 break;
}while (a < 10);