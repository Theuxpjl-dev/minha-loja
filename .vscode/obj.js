let produto = {
    nome: "camisa",
    preco: 50,
    quantidade: 5,
    disponivel: true,

    calcularEstoque: function(produto) {
        return produto.quantidade * produto.preco;
    }
};
produto.quantidade = 10;
let total =produto.calcularEstoque(produto);

console.log(produto.nome);
console.log(produto.preco);
console.log(produto.quantidade);
console.log(total)