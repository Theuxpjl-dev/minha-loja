let contaBancaria = {
    titular: "Matheus",
    saldo: 1500,

    depositar: function(valor) {
        this.saldo += valor
    },

    consultarSaldo: function() {
        return "esse é seu saldo: " + this.saldo;
    },

    sacar : function(valor) {

        if (valor > this.saldo) {
            return "Saldo insuficiente";
        } 
        this.saldo -= valor;
        return "Saque realizado com sucesso, sobrou: " + this.saldo;
    }
};

console.log(contaBancaria.depositar(100));
console.log(contaBancaria.consultarSaldo());
console.log(contaBancaria.sacar(200));