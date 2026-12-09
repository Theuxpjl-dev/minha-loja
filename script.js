const produtos = {
    gin: { nome: "Gin Beefeater", preco: 39.90 },
    brahma: { nome: "Brahma (Fardo)", preco: 59.99 },
    vinho: { nome: "Vinho", preco: 79.69 },
    whisky: { nome: "Whisky", preco: 160.00 }
};

const carrinho = {};
const formatoMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

function mostrarAbaLoja(aba) {
    const mostrarCarrinho = aba === "carrinho";
    document.getElementById("painel-estoque").hidden = mostrarCarrinho;
    document.getElementById("painel-carrinho").hidden = !mostrarCarrinho;
    document.getElementById("aba-estoque").classList.toggle("ativa", !mostrarCarrinho);
    document.getElementById("aba-carrinho").classList.toggle("ativa", mostrarCarrinho);
    document.getElementById("aba-estoque").setAttribute("aria-selected", String(!mostrarCarrinho));
    document.getElementById("aba-carrinho").setAttribute("aria-selected", String(mostrarCarrinho));
}

function adicionarAoCarrinho(idProduto) {
    if (!produtos[idProduto]) {
        return;
    }

    carrinho[idProduto] = (carrinho[idProduto] || 0) + 1;
    atualizarCarrinho();
}

function alterarQuantidade(idProduto, alteracao) {
    if (!carrinho[idProduto] || !Number.isInteger(alteracao)) {
        return;
    }

    carrinho[idProduto] += alteracao;
    if (carrinho[idProduto] <= 0) {
        delete carrinho[idProduto];
    }
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const itens = Object.keys(carrinho);
    const quantidadeTotal = itens.reduce(function (total, idProduto) {
        return total + carrinho[idProduto];
    }, 0);
    const total = itens.reduce(function (soma, idProduto) {
        return soma + produtos[idProduto].preco * carrinho[idProduto];
    }, 0);

    document.getElementById("contador-carrinho").textContent = quantidadeTotal;
    document.getElementById("contador-carrinho-header").textContent = quantidadeTotal;
    document.getElementById("total-carrinho").textContent = formatoMoeda.format(total);

    const lista = document.getElementById("itens-carrinho");
    if (itens.length === 0) {
        lista.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio.</p>';
        return;
    }

    lista.innerHTML = itens.map(function (idProduto) {
        const produto = produtos[idProduto];
        const quantidade = carrinho[idProduto];
        return `
            <article class="item-carrinho">
              <div>
                <h3>${produto.nome}</h3>
                <p>${formatoMoeda.format(produto.preco)} cada</p>
              </div>
              <div class="controle-quantidade" aria-label="Quantidade de ${produto.nome}">
                <button class="botao-quantidade" type="button" aria-label="Diminuir ${produto.nome}" onclick="alterarQuantidade('${idProduto}', -1)">−</button>
                <span>${quantidade}</span>
                <button class="botao-quantidade" type="button" aria-label="Aumentar ${produto.nome}" onclick="alterarQuantidade('${idProduto}', 1)">+</button>
              </div>
              <strong class="subtotal">${formatoMoeda.format(produto.preco * quantidade)}</strong>
            </article>
        `;
    }).join("");
}