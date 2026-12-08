const produtos = [
    {
        nome: "Whisky",
        raridade: "Lendário",
        classe: "lendario",
        preco: "R$ 160,00",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSO0KnPfxRfQ4Wge4RNjJU7t2c1E-JVpRz99UkC8TV9A&s=10",
        descricao: "Whisky é uma bebida alcoólica destilada feita a partir de grãos fermentados, como cevada, milho, centeio ou trigo. É envelhecido em barris de madeira, o que lhe confere sabor e aroma distintos. Existem diferentes tipos de whisky, incluindo Scotch, Bourbon e Irish, cada um com suas próprias características de produção e sabor.",
        ingredientes: "grãos, água e levedura",
        efeitos: "mesmo que outras bebidas alcoólicas, o consumo excessivo de whisky pode levar a problemas de saúde, como doenças hepáticas, pancreatite e aumento do risco de certos tipos de câncer. Além disso, o consumo excessivo de álcool pode afetar negativamente a saúde mental e aumentar o risco de acidentes e comportamentos de risco."
    },
    {
        nome: "Vinho",
        raridade: "Épico",
        classe: "epico",
        preco: "R$ 79,60",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS1T4SjKiHXA95m-ySvXwigrOJG7HGWbPMEr79i2hbkA&s=10",
        descricao: "vinho é uma bebida alcoólica feita a partir da fermentação do suco de uvas. É uma das bebidas mais antigas e apreciadas em todo o mundo, com uma rica história e tradição. O vinho pode ser produzido em diferentes estilos, incluindo tinto, branco, rosé e espumante, e cada tipo possui características distintas de sabor, aroma e corpo.",
        ingredientes: "uvas, levedura e água",
        efeitos: "O consumo excessivo de vinho pode afetar negativamente a saúde mental e aumentar o risco de acidentes e comportamentos de risco, mas em quantidades moderadas pode ter benefícios para a saúde."
    },
    {
        nome: "Brahma",
        raridade: "Incomum",
        classe: "incomum",
        preco: "R$ 67,00",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAZY1OUHOwInu0U6MhM-ZF4UNVr6VlRwBqG5tJBPZinQ&s=10",
        descricao: "brahma é uma cerveja de origem brasileira, produzida pela Ambev. É uma das marcas de cerveja mais populares do Brasil e é conhecida por seu sabor suave e refrescante. A Brahma oferece uma variedade de estilos de cerveja, incluindo a Brahma Chopp, Brahma Extra e Brahma Malzbier.",
        ingredientes: "cevada, lúpulo, água e levedura",
        efeitos: "O consumo moderado de cerveja, incluindo a Brahma, pode ter alguns efeitos positivos para a saúde, como a redução do risco de doenças cardíacas e o aumento do colesterol bom (HDL). No entanto, o consumo excessivo de álcool pode levar a problemas de saúde graves, como doenças hepáticas, pancreatite e aumento do risco de certos tipos de câncer. Além disso, o consumo excessivo de álcool pode afetar negativamente a saúde mental e aumentar o risco de acidentes e comportamentos de risco."
    },
    {
        nome: "Gin",
        raridade: "Comum",
        classe: "comum",
        preco: "R$ 39,90",
        imagem: "https://cdn.awsli.com.br/2500x2500/91/91186/produto/44987775/beefeater-anhlmdo7xq.jpg",
        descricao: "O gin é uma bebida alcoólica destilada a partir de grãos, frutas ou outras plantas. É conhecido por seu sabor distintivo e é amplamente utilizado em coquetéis.",
        ingredientes: "água, álcool etílico, essências naturais",
        efeitos: "O consumo moderado de gin pode ter alguns efeitos positivos para a saúde, como a redução do risco de doenças cardíacas e o aumento do colesterol bom (HDL). No entanto, o consumo excessivo de álcool pode levar a problemas de saúde graves, como doenças hepáticas, pancreatite e aumento do risco de certos tipos de câncer. Além disso, o consumo excessivo de álcool pode afetar negativamente a saúde mental e aumentar o risco de acidentes e comportamentos de risco."
    }
];

let atual = Number(new URLSearchParams(window.location.search).get("id") || 0);
if (!Number.isInteger(atual) || atual < 0 || atual >= produtos.length) {
    atual = 0;
}

function mostrarProduto() {
    const produtoAtual = produtos[atual];
    document.getElementById("produto-nome").textContent = produtoAtual.nome;
    document.getElementById("produto-preco").textContent = produtoAtual.preco;
    document.getElementById("produto-imagem").src = produtoAtual.imagem;
    document.getElementById("descricao").textContent = produtoAtual.descricao;
    document.getElementById("ingredientes").textContent = produtoAtual.ingredientes;
    document.getElementById("efeitos").textContent = produtoAtual.efeitos;

    const raridade = document.getElementById("produto-raridade");
    raridade.textContent = produtoAtual.raridade;
    raridade.className = "raridade " + produtoAtual.classe;
}

function trocarProduto(passo) {
    atual = atual + passo;

    if (atual < 0) {
        atual = produtos.length - 1;
    }
    if (atual >= produtos.length) {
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