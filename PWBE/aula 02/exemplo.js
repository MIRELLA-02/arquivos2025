function soma ( a,b){
    let res = a + b ;
    return res;
    console.log(res);
}

// console.log ("Soma = " + soma(2, 10));
// soma(5,5);
const subtrai = (a, b) => {
    console.log(a - b);
};

subtrai(5, 7);

var carros = ["Celta", "Gol","Kazin", "Uno Escada", "147"];

const imprime = (valor) => {
    console.log ("Modelo - ", + valor);
}

carros.forEach ((valor) => {
    if (valor === "Uno Escada") {
        console.log("Encontrei");
    }else {
        console.log("Não Encontrei");
    }
});

var usuarios = [
    {
     "nome": "Fulano",
     "sobrenome": "Silva"
        "matricula": 1234,
        "telefone": "(11) 9 1848-3265"
        "ano de nascimento": 1984,
    },
    {
        "nome": "Ciclano",
        "sobrenome": "Oliveira",
        "matricula":7894,
        "telefone": "(12) 9 7846-1345",
        "ano de nascimento": 2009,
    },
    {
        "nome": "Beltrano",
        "sobrenome": "Urbano",
        "matricula": 4567,
        "telefone": "(13) 94567-7563",
        "ano de nascimento": 2001,
    }
];
 usuarios.forEach( (usuarios) => {
    if(usuarios.matricula === 7894){
         let idade = 2025 - usuarios("ano de nascimento");
        console.log("Nome: " + usuarios.nome + usuarios.sobrenome);
        console.log("Idade: " + idade);

    }
       
  });

