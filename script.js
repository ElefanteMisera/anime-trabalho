const personagens = [
    {
        imagem: "goku.png",
        nome:"Goku",
        poder: "Mais de 9000!",
        velo: "Extrema"
    },
    {
        imagem: "naruto.jpg",
        nome:"Naruto",
        poder: "Modo Sábio + Kurama",
        velo: "Muito Rápida"
    },
    {
        imagem: "luffy.jpg",
        nome:"Luffy",
        poder: "Gear 5",
        velo: "Ágil"
    }
];

let atual = 0;

function trocarPersonagem()
{
    atual = (atual + 1) % personagens.length;
    const personagem = personagens[atual];

    document.getElementById("personagem").src = personagem.imagem;
    document.getElementById("nome").textContent = personagem.nome;
    document.getElementById("poder").textContent = personagem.poder;
    document.getElementById("velo").textContent = personagem.velo;
}

function mostrarInfo()
{
    const info = document.getElementById("info");
    info.classList.toggle("hidden");
}