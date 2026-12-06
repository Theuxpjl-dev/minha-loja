let itensNaMochila = 0;

function adicionarAoCarrinho(nomeDoProduto) {
    itensNaMochila = itensNaMochila + 1;
    document.getElementById("contador-carrinho").textContent = itensNaMochila;
    alert(nomeDoProduto + " foi adicionado ao carrinho!");
}