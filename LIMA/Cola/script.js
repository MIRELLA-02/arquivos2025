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
        imagem: "https://i.pinimg.com/1200x/31/d2/b7/31d2b7729f7aac9ae2606d8ff8b2d84f.jpg",
        nome: "Matemática"
    },
    {
        imagem:"https://i.pinimg.com/1200x/b1/23/40/b123406dc17603d8df19885a36b91fa9.jpg",
        nome: "Química"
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