const produto = [
    {
        nome: "Whisky",
        raridade: "Lendário",
        classe: "lendario",
        preco: "150 conto",
        imagem: "",
        descricao: "Descrição do item",
        ingredientes: "Não informado",
        efeitos: "Não informado"
    },
    {
        nome: "Vinho",
        raridade: "Épico",
        classe: "epico",
        preco: "100 conto",
        imagem: "",
        descricao: "Descrição do item",
        ingredientes: "Não informado",
        efeitos: "Não informado"
    },
    {
        nome: "Brahma",
        raridade: "Incomum",
        classe: "incomum",
        preco: "20 conto",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAZY1OUHOwInu0U6MhM-ZF4UNVr6VlRwBqG5tJBPZinQ&s=10",
        descricao: "Descrição do item",
        ingredientes: "Não informado",
        efeitos: "Não informado"
    },
    {
        nome: "Gin",
        raridade: "Comum",
        classe: "comum",
        preco: "15 conto",
        imagem: "",
        descricao: "Descrição do item",
        ingredientes: "Não informado",
        efeitos: "Não informado"
    }
];

let atual=Number(new URLSearchParams(window.location.search).get("id") || 0);

function mostrarProduto() {

const produto = produto[atual];
document.getElementById("produto-nome").textContent = produto.nome;
document.getElementById("produto-raridade").textContent = produto.raridade;
document.getElementById("produto-classe").textContent = produto.classe;
document.getElementById("produto-preco").textContent = produto.preco;
document.getElementById("produto-imagem").src = produto.imagem;
document.getElementById("produto-descricao").textContent = produto.descricao;
document.getElementById("produto-ingredientes").textContent = produto.ingredientes;
document.getElementById("produto-efeitos").textContent = produto.efeitos;

const raridade = document.getElementById("produto-raridade");

raridade.textContent = produto.raridade;
raridade.className = "raridade " + produto.classe;
}

function trocarProduto(passo) {
    atual = atual + passo;

    if (atual < 0) {
        atual = produto.length - 1;
    }
    if (atual >= produto.length) {
        atual = 0;
    }
    mostrarProduto();
}

function mostrarAba(idDaAba, botaoClicado) {
    const conteudos = document.querySelectorAll(".conteudo-aba");
    conteudos.forEach(function (conteudo) {
        conteudo.classList.add("escondido");
    });

    const botoes = document.querySelectorAll(".aba");
    botoes.forEach(function (botao) {
        botao.classList.remove("ativa");
    });

    document.getElementById(idDaAba).classList.remove("escondido");
    botaoClicado.classList.add("ativa");
}

mostrarProduto();