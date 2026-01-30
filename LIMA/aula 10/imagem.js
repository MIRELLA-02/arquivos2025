const imagens = [
    "url('/imagens/salsicha1.jpg')",
    "url('/imagens/salsicha2.jpg')",
    "url('/imagens/salsicha3.jpg')",
    "url('/imagens/salsicha4.jpg')"
]

const btn = document.getElementById ("btn");
const color = document.querySelector(".imagem");


btn.addEventListener("click", function(){
    const randomImagem = getRandomImagem();
    document.body.style.backgroundImage = imagens[randomImagem];
    color.textContent = imagem[randomImagem];
});  

function getRandomImagem() {
    return Math.floor(Math.random() * imagens.length);
}