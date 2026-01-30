var objetos = [
    {
        "titulo": "A menina que roubava livros",
        "autor": "Markus Zusak",
        "numero de paginas": 480,
    },
    {
        "titulo": "Dom Casmurro",
        "autor": "Machado de Assis",
        "numero de paginas": 208,
    }
];

objetos.forEach( (objetos, i) => {
    if(objetos.titulo === "A menina que roubava livros"){
        console.log(objetos);
    }
} );

objetos.forEach( (objeto, i) => {
    if(objeto.titulo === "Dom Casmurro") {
        objetos.splice(i, 1);
    }
 } );

 console.log(objetos);

 var novo = {
    "titulo": "Olhos de Agua",
    "autor": "Conceicao Evaristo",
    "numero de paginas": 200
 };

 objetos.push(novo);

 objetos.forEach( (objeto, index) => {
    if(objeto.titulo === "A menina que roubava livros"){
        objeto.autor = "Mirella Brolezi";

    }
 } );





    
