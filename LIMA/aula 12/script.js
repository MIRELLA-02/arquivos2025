const btnMenu = document.querySelector("#btn-menu");
const menuLateral = document.querySelector("#menu-lateral");

btnMenu.addEventListener("click", () => {
    if(menuLateral.style.left === "" ||
        menuLateral.style.left === "-200px"
    ){
        menuLateral.style.left = "0";
    }else {
        menuLateral.style.left = "-200px";
    }
});

const produtos = [
    {
        imagem: "https://cdn.awsli.com.br/600x700/601/601454/produto/60316246/73e7566a2d.jpg",
        nome: "Flores Lírios"
    },
    {
        imagem:"https://static.giulianaflores.com.br/images/product/26109gg.jpg?ims=500x500",
        nome: "Flores Rosas"
    }
];

const card = document.querySelector(".box");
const main = document.querySelector("main");

produtos.forEach((produto) => {
   let novoCard = card.cloneNode(true);
   
   novoCard.querySelector("img").src = produto.imagem;
   novoCard.querySelector("p").innerHTML = produto.nome;

   main.appendChild(novoCard);
});

const busca = document.querySelector("#busca");

busca.addEventListener("keyup", (element) => {
    main.childNodes.forEach((box) => {
        if(box.innerHTML.contains(busca.value)) {
            box.style.display = "block";
        }else {
            box.style.display = "none";
        }
    });
});