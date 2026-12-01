// Carrosséis de imagens da página Minha História
// Cada item tem a pasta onde ficam as imagens e a lista de imagens.
// A primeira imagem da lista (posição 0) é a que aparece primeiro.
// Os itens 0 a 3 são os "Jogos que me marcaram" e o item 4 é o SAVE 02 (meu DS).

let pastaImagens = "images/";

let jogos = [
    {
        nome: "Mario Kart DS",
        pasta: "jogos que me marcaram/mario kart ds/",
        imagens: [
            "photoroom-20251117_220644_41-0chzyuifja.webp",
            "images (1).jpg",
            "images.jpg",
            "mario kart ds2.png"
        ]
    },
    {
        nome: "Pokémon Diamond",
        pasta: "jogos que me marcaram/Pokemon diamond/",
        imagens: [
            "71lvijDJomL._AC_SX679_.jpg",
            "775858131a8d1bdc5485a15fc8a06de6.jpg",
            "MV5BYTI0YTdmMTktMGI5Ny00MThjLWJiZDAtMDQzZTJjZTI2ZGIyXkEyXkFqcGc@._V1_.jpg",
            "pokemondp03.jpg"
        ]
    },
    {
        nome: "Castlevania: Order of Ecclesia",
        pasta: "jogos que me marcaram/Castlevania order of ecclesia/",
        imagens: [
            "cvecclesia-sq-1643761524486.webp",
            "5.webp",
            "castlevania-order-of-ecclesia-5.webp",
            "map.webp",
            "review.png"
        ]
    },
    {
        nome: "Pokémon Soul Silver",
        pasta: "jogos que me marcaram/Pokemon Soul silver/",
        imagens: [
            "Nintendo-Ds-Pok-mon-Soulsilver-Version_1735594931_gg.avif",
            "110ddc293ae763486b89a3cbcceb851d.gif",
            "2016-03-21-luta.webp",
            "pokémon-black-white-b2-w2-heartgold-soulsilver-and-platinum-v0-l2idpe0a6byh1.webp",
            "Print 5.png",
            "print3.webp"
        ]
    },
    {
        nome: "Meu Nintendo DS",
        pasta: "",
        imagens: [
            "minha-historia-natal-2012.jpg",
            "meuds_para_a_tela_inicial.jpg"
        ]
    }
];

// Guarda em qual imagem cada carrossel está (todos começam na primeira = 0)
let posicao = [0, 0, 0, 0, 0];

// Mostra na tela a imagem atual do jogo de número "i"
function mostrarImagem(i) {
    let jogo = jogos[i];
    let atual = posicao[i];

    let imagem = document.getElementById("img_jogo" + i);
    imagem.src = pastaImagens + jogo.pasta + jogo.imagens[atual];
    imagem.alt = jogo.nome + " - imagem " + (atual + 1);

    let contador = document.getElementById("contador_jogo" + i);
    contador.innerHTML = (atual + 1) + " / " + jogo.imagens.length;
}

// Seta da direita: vai para a próxima imagem
function avancarImagem(i) {
    posicao[i] = posicao[i] + 1;

    // Se passou da última imagem, volta para a capa
    if (posicao[i] == jogos[i].imagens.length) {
        posicao[i] = 0;
    }

    mostrarImagem(i);
}

// Seta da esquerda: volta para a imagem anterior
function voltarImagem(i) {
    posicao[i] = posicao[i] - 1;

    // Se estava na capa, vai para a última imagem
    if (posicao[i] < 0) {
        posicao[i] = jogos[i].imagens.length - 1;
    }

    mostrarImagem(i);
}

// Chamada quando a página carrega: mostra a primeira imagem de cada carrossel
function iniciarCarrossel() {
    for (let i = 0; i < jogos.length; i++) {
        posicao[i] = 0;
        mostrarImagem(i);
    }
}
