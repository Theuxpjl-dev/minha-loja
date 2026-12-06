let jogador = {
    nome: "cristianio",
    pontuação: 150,

    mostrarStatus: function() {
        return (`${this.nome} tem ${this.pontuação} pontos`);
    }
};

console.log(jogador.mostrarStatus());