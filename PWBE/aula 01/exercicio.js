//Exercicio 1:
 var nome = "Mirella";

 console.log("Olá, " + nome);
 
 console.log("----------------------");

 //Exercício 2:
 var a = 20;
 var b = 10;
 
 console.log(a + b);
 console.log(a - b);
 console.log(a * b);
 console.log(a / b);

 console.log("----------------------");


 //Exercício 3:
  var altura = 1.80;
  var largura = 50;

  console.log (altura * largura);
  console.log("A área do retângulo é: ", + altura + largura);

  console.log("-----------------------------");


  //Exercício 4:
   var nascimento = 2009;

   if(2025 - nascimento >= 18){
    console.log("Você é maior de idade");
   } else{
    console.log("Você é menor de idade");
   }
 
   console.log("------------------------------");

   //Exercício 5:
   const numero = 8;

   if(numero %2 == 0){
    console.log("Este número é par");
   } else {
    console.log("Este número é ímpar");
   }

   console.log("------------------------------");

 //Exercício 6:
 var n1 = 10;
 var n2 = 4;
 var n3 = 8;
  
// 10 e 9 = A
 if((n1 + n2 + n3) / 3 >= 10){
 console.log("A");
 }
 // 8 e 7 = B
 else if( (n1 + n2 + n3) / 3 >= 7){
    console.log("B");
 }
 // 5 e 6 = C
 else if ((n1 + n2 + n3) / 3 >= 5){
    console.log("C");
 }
 // De 5 para baixo = Reprovado
 else{
    console.log("Reprovado");
 }

 console.log("------------------------");

 //Exercício 7:
 for (let i = 30; i >= 0; i--){
    console.log("I - ", + i);
}

console.log("--------------------------");

//Exercício 8:
for(let i = 0; i<= 500; i+=3){
    console.log("I- ", + i);
}

console.log("--------------------------");


//Exercício 9:
for(let i = 0; i <= 300; i++){
    if(i %2 == 0){
        console.log("I- ", + i);
    }
}

console.log("--------------------------");

//Exercício 10:
a = 1;
 for(let i = 5; i > 1; i--){
    a = i * a;
 }
console.log(a);